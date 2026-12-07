import crypto from 'node:crypto';
import { Readable } from 'node:stream';
import {
  claimInitialAdminPassword,
  getAdminAuthMode,
  issueAdminSessionToken,
  verifyAdminBearerHeader,
  verifyAdminPasscode,
} from './adminAuth.ts';
import {
  buildMediaKeyAndValidation,
  buildMediaPublicUrl,
  createPresignedR2PutUrl,
  deleteR2Object,
  fetchR2ObjectStream,
  getPublicMediaBaseUrl,
  headR2Object,
  isR2Configured,
  isSafeMediaKey,
  isValidCategory,
  readMediaManifest,
  type UploadedMediaRecord,
  writeMediaManifest,
} from './r2Service.ts';

export interface MinimalApiReq {
  method?: string;
  headers: Record<string, string | string[] | undefined>;
  query?: Record<string, unknown>;
  url?: string;
  body?: unknown;
}

export interface MinimalApiRes {
  status: (code: number) => MinimalApiRes;
  json: (data: unknown) => void;
  setHeader: (name: string, value: string) => void;
  end: (chunk?: unknown) => void;
}

function headerValue(headers: MinimalApiReq['headers'], key: string): string | undefined {
  const val = headers[key] ?? headers[key.toLowerCase()];
  return Array.isArray(val) ? val[0] : val;
}

function queryValue(req: MinimalApiReq, key: string): string | undefined {
  if (req.query && req.query[key] !== undefined) {
    const val = req.query[key];
    if (typeof val === 'string') return val;
    if (Array.isArray(val) && typeof val[0] === 'string') return val[0];
  }
  if (req.url) {
    try {
      const parsed = new URL(req.url, 'http://localhost');
      return parsed.searchParams.get(key) ?? undefined;
    } catch {
      return undefined;
    }
  }
  return undefined;
}

async function parseJsonBody(req: MinimalApiReq): Promise<Record<string, unknown>> {
  if (req.body && typeof req.body === 'object' && !Buffer.isBuffer(req.body)) {
    return req.body as Record<string, unknown>;
  }
  if (typeof req.body === 'string') {
    try {
      return JSON.parse(req.body) as Record<string, unknown>;
    } catch {
      return {};
    }
  }

  // Fallback for Node IncomingMessage when framework didn't pre-parse JSON
  const streamLike = req as unknown as AsyncIterable<Buffer | string>;
  if (typeof streamLike?.[Symbol.asyncIterator] === 'function') {
    const chunks: Buffer[] = [];
    for await (const chunk of streamLike) {
      chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk);
    }
    const raw = Buffer.concat(chunks).toString('utf8').trim();
    if (!raw) return {};
    try {
      return JSON.parse(raw) as Record<string, unknown>;
    } catch {
      return {};
    }
  }
  return {};
}

export async function handleMediaAuth(req: MinimalApiReq, res: MinimalApiRes): Promise<void> {
  if (req.method === 'GET') {
    res.status(200).json({
      authMode: getAdminAuthMode(),
      r2Configured: isR2Configured(),
      publicBaseUrlConfigured: Boolean(getPublicMediaBaseUrl()),
      publicBaseUrl: getPublicMediaBaseUrl(),
    });
    return;
  }

  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed.' });
    return;
  }

  const body = await parseJsonBody(req);
  const action = typeof body.action === 'string' ? body.action : 'login';
  const password = typeof body.password === 'string' ? body.password : '';

  if (action === 'setup') {
    const claimResult = claimInitialAdminPassword(password);
    if (!claimResult.ok) {
      res.status(400).json({ error: claimResult.error });
      return;
    }
    const session = issueAdminSessionToken();
    res.status(201).json({
      token: session.token,
      expiresAt: session.expiresAt,
      authMode: getAdminAuthMode(),
    });
    return;
  }

  if (!verifyAdminPasscode(password)) {
    res.status(401).json({ error: 'Invalid admin passcode.' });
    return;
  }

  const session = issueAdminSessionToken();
  res.status(200).json({
    token: session.token,
    expiresAt: session.expiresAt,
    authMode: getAdminAuthMode(),
  });
}

export async function handleMediaPresign(req: MinimalApiReq, res: MinimalApiRes): Promise<void> {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed.' });
    return;
  }

  const authHeader = headerValue(req.headers, 'authorization');
  if (!verifyAdminBearerHeader(authHeader)) {
    res.status(401).json({ error: 'Unauthorized. Please sign in to the Admin Media Uploader.' });
    return;
  }

  if (!isR2Configured()) {
    res.status(503).json({
      error:
        'Cloudflare R2 server credentials (R2_ACCOUNT_ID, R2_BUCKET_NAME, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY) are not configured in server environment variables.',
    });
    return;
  }

  const body = await parseJsonBody(req);
  const filename = typeof body.filename === 'string' ? body.filename : '';
  const contentType = typeof body.contentType === 'string' ? body.contentType : '';
  const sizeBytes = typeof body.sizeBytes === 'number' ? body.sizeBytes : Number(body.sizeBytes);
  const category = body.category;

  if (!isValidCategory(category)) {
    res.status(400).json({ error: 'Please select a valid media category.' });
    return;
  }

  const validated = buildMediaKeyAndValidation({
    filename,
    contentType,
    sizeBytes,
    category,
  });

  if (!validated.ok) {
    res.status(400).json({ error: validated.error });
    return;
  }

  const presigned = createPresignedR2PutUrl({
    key: validated.key,
    contentType: validated.contentType,
    expiresSeconds: 300,
  });

  if (!presigned) {
    res.status(503).json({ error: 'Unable to generate R2 presigned upload URL.' });
    return;
  }

  res.status(200).json({
    uploadUrl: presigned.uploadUrl,
    key: validated.key,
    mediaType: validated.mediaType,
    contentType: validated.contentType,
    expiresInSeconds: presigned.expiresInSeconds,
    requiredHeaders: {
      'Content-Type': validated.contentType,
    },
  });
}

export async function handleMediaVerify(req: MinimalApiReq, res: MinimalApiRes): Promise<void> {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed.' });
    return;
  }

  const authHeader = headerValue(req.headers, 'authorization');
  if (!verifyAdminBearerHeader(authHeader)) {
    res.status(401).json({ error: 'Unauthorized. Please sign in again.' });
    return;
  }

  if (!isR2Configured()) {
    res.status(503).json({ error: 'Cloudflare R2 server credentials are not configured.' });
    return;
  }

  const body = await parseJsonBody(req);
  const key = typeof body.key === 'string' ? body.key.trim() : '';
  const category = body.category;
  const rawTitle = typeof body.title === 'string' ? body.title.trim() : '';
  const rawCaption = typeof body.caption === 'string' ? body.caption.trim() : '';

  if (!isSafeMediaKey(key)) {
    res.status(400).json({ error: 'Invalid media object key.' });
    return;
  }
  if (!isValidCategory(category)) {
    res.status(400).json({ error: 'Invalid media category.' });
    return;
  }

  const head = await headR2Object(key);
  if (!head.exists || head.sizeBytes <= 0) {
    res.status(404).json({
      error: 'Uploaded object could not be verified inside Cloudflare R2 bucket.',
    });
    return;
  }

  const mediaType: 'image' | 'video' = key.startsWith('videos/') ? 'video' : 'image';
  const publicUrl = buildMediaPublicUrl(key);
  const cleanTitle = rawTitle.slice(0, 120) || key.split('/').pop() || 'DoorsWorld Media';
  const cleanCaption = rawCaption.slice(0, 300) || 'Uploaded via DoorsWorld Media Studio.';

  const newRecord: UploadedMediaRecord = {
    id: `r2-${crypto.randomBytes(6).toString('hex')}`,
    key,
    url: publicUrl,
    mediaType,
    category,
    title: cleanTitle,
    caption: cleanCaption,
    contentType: head.contentType || (mediaType === 'video' ? 'video/mp4' : 'image/jpeg'),
    sizeBytes: head.sizeBytes,
    createdAt: new Date().toISOString(),
  };

  const existing = await readMediaManifest();
  const updated = [newRecord, ...existing.filter((item) => item.key !== key)].slice(0, 200);
  const saved = await writeMediaManifest(updated);

  res.status(200).json({
    verified: true,
    manifestSaved: saved,
    item: newRecord,
  });
}

export async function handleMediaLibrary(req: MinimalApiReq, res: MinimalApiRes): Promise<void> {
  if (req.method === 'GET') {
    const categoryFilter = queryValue(req, 'category');
    const items = await readMediaManifest();
    const filtered =
      categoryFilter && isValidCategory(categoryFilter)
        ? items.filter((i) => i.category === categoryFilter)
        : items;

    res.status(200).json({
      items: filtered,
      publicBaseUrl: getPublicMediaBaseUrl(),
      r2Configured: isR2Configured(),
    });
    return;
  }

  if (req.method === 'DELETE') {
    const authHeader = headerValue(req.headers, 'authorization');
    if (!verifyAdminBearerHeader(authHeader)) {
      res.status(401).json({ error: 'Unauthorized.' });
      return;
    }

    const body = await parseJsonBody(req);
    const key = typeof body.key === 'string' ? body.key.trim() : '';
    if (!isSafeMediaKey(key)) {
      res.status(400).json({ error: 'Invalid media key.' });
      return;
    }

    await deleteR2Object(key);
    const existing = await readMediaManifest();
    const updated = existing.filter((item) => item.key !== key);
    await writeMediaManifest(updated);

    res.status(200).json({ deleted: true, key });
    return;
  }

  res.status(405).json({ error: 'Method not allowed.' });
}

export async function handleMediaStream(req: MinimalApiReq, res: MinimalApiRes): Promise<void> {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.status(405).json({ error: 'Method not allowed.' });
    return;
  }

  const key = queryValue(req, 'key')?.trim() ?? '';
  if (!isSafeMediaKey(key)) {
    res.status(400).json({ error: 'Invalid media key.' });
    return;
  }

  const publicBase = getPublicMediaBaseUrl();
  if (publicBase) {
    res.setHeader('Location', `${publicBase}/${key}`);
    res.status(302).end();
    return;
  }

  if (!isR2Configured()) {
    res.status(404).json({ error: 'Media unavailable without R2 configuration.' });
    return;
  }

  const rangeHeader = headerValue(req.headers, 'range');
  const r2Res = await fetchR2ObjectStream(key, rangeHeader);
  if (!r2Res || (!r2Res.ok && r2Res.status !== 206)) {
    res.status(r2Res?.status ?? 404).json({ error: 'Media object not found in R2.' });
    return;
  }

  const passHeaders = ['content-type', 'content-length', 'content-range', 'accept-ranges', 'etag'];
  for (const h of passHeaders) {
    const val = r2Res.headers.get(h);
    if (val) res.setHeader(h, val);
  }
  res.setHeader('cache-control', 'public, max-age=3600');

  if (req.method === 'HEAD' || !r2Res.body) {
    res.status(r2Res.status).end();
    return;
  }

  res.status(r2Res.status);
  const nodeReadable = Readable.fromWeb(r2Res.body as unknown as import('node:stream/web').ReadableStream);
  const rawRes = res as unknown as NodeJS.WritableStream;
  nodeReadable.on('error', () => {
    try {
      res.end();
    } catch {
      // ignore already closed stream
    }
  });
  nodeReadable.pipe(rawRes);
}
