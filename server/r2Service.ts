import crypto from 'node:crypto';

export type MediaCategoryId =
  | 'showroom-gallery'
  | 'manufacturing-videos'
  | 'factory-setup'
  | 'factory-photographs'
  | 'completed-projects'
  | 'main-teakwood-doors'
  | 'pu-paint-doors'
  | 'veneer-doors'
  | 'laminate-doors'
  | 'modular-kitchens'
  | 'wardrobes';

export interface UploadedMediaRecord {
  id: string;
  key: string;
  url: string;
  mediaType: 'image' | 'video';
  category: MediaCategoryId;
  title: string;
  caption: string;
  contentType: string;
  sizeBytes: number;
  createdAt: string;
}

interface R2RuntimeConfig {
  accountId: string;
  bucketName: string;
  accessKeyId: string;
  secretAccessKey: string;
  endpointHost: string;
  publicBaseUrl: string;
}

const IMAGE_MIME_EXTENSIONS: Record<string, string> = {
  'image/jpeg': 'jpeg',
  'image/png': 'png',
  'image/webp': 'webp',
  'image/avif': 'avif',
};

const VIDEO_MIME_EXTENSIONS: Record<string, string> = {
  'video/mp4': 'mp4',
  'video/webm': 'webm',
  'video/quicktime': 'mov',
};

export const MAX_IMAGE_BYTES = 25 * 1024 * 1024; // 25 MB
export const MAX_VIDEO_BYTES = 500 * 1024 * 1024; // 500 MB

const CATEGORY_IMAGE_PREFIXES: Record<MediaCategoryId, string> = {
  'showroom-gallery': 'images/showroom',
  'manufacturing-videos': 'images/videos-posters',
  'factory-setup': 'images/factory',
  'factory-photographs': 'images/factory-photos',
  'completed-projects': 'images/projects',
  'main-teakwood-doors': 'images/doors',
  'pu-paint-doors': 'images/doors',
  'veneer-doors': 'images/doors',
  'laminate-doors': 'images/doors',
  'modular-kitchens': 'images/kitchens',
  wardrobes: 'images/wardrobes',
};

const MEDIA_LIBRARY_MANIFEST_KEY = 'manifests/media-library.json';

function normalizePublicBaseUrl(raw?: string): string {
  const val = raw?.trim().replace(/\/+$/, '') ?? '';
  if (!val) return '';
  try {
    const parsed = new URL(val);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return val;
    }
  } catch {
    return '';
  }
  return '';
}

export function getPublicMediaBaseUrl(): string {
  return (
    normalizePublicBaseUrl(process.env.R2_PUBLIC_URL) ||
    normalizePublicBaseUrl(process.env.VITE_R2_PUBLIC_URL)
  );
}

function getR2Config(): R2RuntimeConfig | null {
  const accountId = process.env.R2_ACCOUNT_ID?.trim() ?? '';
  const bucketName = process.env.R2_BUCKET_NAME?.trim() ?? '';
  const accessKeyId = process.env.R2_ACCESS_KEY_ID?.trim() ?? '';
  const secretAccessKey = process.env.R2_SECRET_ACCESS_KEY?.trim() ?? '';

  if (!accountId || !bucketName || !accessKeyId || !secretAccessKey) {
    return null;
  }

  let endpointHost = `${accountId}.r2.cloudflarestorage.com`;
  const rawEndpoint = process.env.R2_ENDPOINT?.trim();
  if (rawEndpoint) {
    try {
      const parsed = new URL(rawEndpoint);
      if (parsed.protocol === 'https:' && parsed.hostname.endsWith('.r2.cloudflarestorage.com')) {
        endpointHost = parsed.host;
      }
    } catch {
      // keep default Cloudflare R2 endpoint host
    }
  }

  return {
    accountId,
    bucketName,
    accessKeyId,
    secretAccessKey,
    endpointHost,
    publicBaseUrl: getPublicMediaBaseUrl(),
  };
}

export function isR2Configured(): boolean {
  return getR2Config() !== null;
}

function sha256Hex(data: Buffer | string): string {
  return crypto.createHash('sha256').update(data).digest('hex');
}

function hmacSha256(key: Buffer | string, data: string): Buffer {
  return crypto.createHmac('sha256', key).update(data).digest();
}

function rfc3986Encode(str: string): string {
  return encodeURIComponent(str).replace(/[!'()*]/g, (c) => `%${c.charCodeAt(0).toString(16).toUpperCase()}`);
}

function encodeCanonicalPath(bucket: string, key?: string): string {
  const bucketSeg = rfc3986Encode(bucket);
  if (!key) return `/${bucketSeg}`;
  const keySegs = key.split('/').map((s) => rfc3986Encode(s)).join('/');
  return `/${bucketSeg}/${keySegs}`;
}

function signR2Request(
  cfg: R2RuntimeConfig,
  opts: {
    method: 'GET' | 'HEAD' | 'PUT' | 'DELETE';
    key?: string;
    query?: string;
    payload?: Buffer;
    contentType?: string;
    range?: string;
  }
): { url: string; headers: Record<string, string> } {
  const now = new Date();
  const amzDate = now.toISOString().replace(/[:-]|\.\d{3}/g, '');
  const dateStamp = amzDate.slice(0, 8);
  const payload = opts.payload ?? Buffer.alloc(0);
  const payloadHash = sha256Hex(payload);
  const canonicalUri = encodeCanonicalPath(cfg.bucketName, opts.key);
  const canonicalQuery = opts.query ?? '';

  const headers: Record<string, string> = {
    host: cfg.endpointHost,
    'x-amz-content-sha256': payloadHash,
    'x-amz-date': amzDate,
  };
  if (opts.contentType) {
    headers['content-type'] = opts.contentType;
  }
  if (opts.range) {
    headers['range'] = opts.range;
  }

  const sortedKeys = Object.keys(headers).sort();
  const canonicalHeaders = sortedKeys.map((k) => `${k}:${headers[k]}\n`).join('');
  const signedHeaders = sortedKeys.join(';');

  const canonicalRequest = [
    opts.method,
    canonicalUri,
    canonicalQuery,
    canonicalHeaders,
    signedHeaders,
    payloadHash,
  ].join('\n');

  const scope = `${dateStamp}/auto/s3/aws4_request`;
  const stringToSign = ['AWS4-HMAC-SHA256', amzDate, scope, sha256Hex(canonicalRequest)].join('\n');

  const kDate = hmacSha256(`AWS4${cfg.secretAccessKey}`, dateStamp);
  const kRegion = hmacSha256(kDate, 'auto');
  const kService = hmacSha256(kRegion, 's3');
  const kSigning = hmacSha256(kService, 'aws4_request');
  const signature = crypto.createHmac('sha256', kSigning).update(stringToSign).digest('hex');

  headers['Authorization'] =
    `AWS4-HMAC-SHA256 Credential=${cfg.accessKeyId}/${scope}, SignedHeaders=${signedHeaders}, Signature=${signature}`;

  const qs = canonicalQuery ? `?${canonicalQuery}` : '';
  return {
    url: `https://${cfg.endpointHost}${canonicalUri}${qs}`,
    headers,
  };
}

export function isValidCategory(value: unknown): value is MediaCategoryId {
  return typeof value === 'string' && Object.prototype.hasOwnProperty.call(CATEGORY_IMAGE_PREFIXES, value);
}

export function isSafeMediaKey(key: string): boolean {
  if (!key || key.length > 220) return false;
  if (key.includes('..') || key.includes('//') || key.includes('\\') || key.startsWith('/')) return false;
  return /^(images|videos)\/[a-z0-9][a-z0-9._/-]*\.(jpg|jpeg|png|webp|avif|mp4|webm|mov)$/i.test(key);
}

function slugifyFilename(filename: string): string {
  const withoutExt = filename.replace(/\.[^.]+$/, '');
  const slug = withoutExt
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64);
  return slug || 'doorsworld-media';
}

export function buildMediaKeyAndValidation(input: {
  filename: string;
  contentType: string;
  sizeBytes: number;
  category: MediaCategoryId;
}):
  | {
      ok: true;
      key: string;
      mediaType: 'image' | 'video';
      contentType: string;
    }
  | { ok: false; error: string } {
  const mime = input.contentType.trim().toLowerCase();
  const isImage = Object.prototype.hasOwnProperty.call(IMAGE_MIME_EXTENSIONS, mime);
  const isVideo = Object.prototype.hasOwnProperty.call(VIDEO_MIME_EXTENSIONS, mime);

  if (!isImage && !isVideo) {
    return {
      ok: false,
      error: 'Unsupported file type. Allowed: JPEG, PNG, WEBP, AVIF images or MP4, WEBM, MOV videos.',
    };
  }

  if (!Number.isFinite(input.sizeBytes) || input.sizeBytes <= 0) {
    return { ok: false, error: 'File appears empty.' };
  }

  if (isImage && input.sizeBytes > MAX_IMAGE_BYTES) {
    return { ok: false, error: 'Image size exceeds the 25 MB limit.' };
  }

  if (isVideo && input.sizeBytes > MAX_VIDEO_BYTES) {
    return { ok: false, error: 'Video size exceeds the 500 MB limit.' };
  }

  const ext = isImage ? IMAGE_MIME_EXTENSIONS[mime] : VIDEO_MIME_EXTENSIONS[mime];
  const baseSlug = slugifyFilename(input.filename);
  const suffix = `${Date.now().toString(36)}-${crypto.randomBytes(2).toString('hex')}`;
  const prefix = isVideo ? 'videos' : CATEGORY_IMAGE_PREFIXES[input.category];
  const key = `${prefix}/${baseSlug}-${suffix}.${ext}`;

  if (!isSafeMediaKey(key)) {
    return { ok: false, error: 'Invalid generated media key.' };
  }

  return {
    ok: true,
    key,
    mediaType: isVideo ? 'video' : 'image',
    contentType: mime,
  };
}

export function createPresignedR2PutUrl(opts: {
  key: string;
  contentType: string;
  expiresSeconds?: number;
}): { uploadUrl: string; expiresInSeconds: number } | null {
  const cfg = getR2Config();
  if (!cfg) return null;

  const expiresInSeconds = Math.min(Math.max(opts.expiresSeconds ?? 300, 60), 900);
  const now = new Date();
  const amzDate = now.toISOString().replace(/[:-]|\.\d{3}/g, '');
  const dateStamp = amzDate.slice(0, 8);
  const scope = `${dateStamp}/auto/s3/aws4_request`;
  const canonicalUri = encodeCanonicalPath(cfg.bucketName, opts.key);

  const queryParams: Record<string, string> = {
    'X-Amz-Algorithm': 'AWS4-HMAC-SHA256',
    'X-Amz-Credential': `${cfg.accessKeyId}/${scope}`,
    'X-Amz-Date': amzDate,
    'X-Amz-Expires': String(expiresInSeconds),
    'X-Amz-SignedHeaders': 'content-type;host',
  };

  const canonicalQuery = Object.keys(queryParams)
    .sort()
    .map((k) => `${rfc3986Encode(k)}=${rfc3986Encode(queryParams[k])}`)
    .join('&');

  const canonicalHeaders = `content-type:${opts.contentType}\nhost:${cfg.endpointHost}\n`;
  const signedHeaders = 'content-type;host';

  const canonicalRequest = [
    'PUT',
    canonicalUri,
    canonicalQuery,
    canonicalHeaders,
    signedHeaders,
    'UNSIGNED-PAYLOAD',
  ].join('\n');

  const stringToSign = ['AWS4-HMAC-SHA256', amzDate, scope, sha256Hex(canonicalRequest)].join('\n');
  const kDate = hmacSha256(`AWS4${cfg.secretAccessKey}`, dateStamp);
  const kRegion = hmacSha256(kDate, 'auto');
  const kService = hmacSha256(kRegion, 's3');
  const kSigning = hmacSha256(kService, 'aws4_request');
  const signature = crypto.createHmac('sha256', kSigning).update(stringToSign).digest('hex');

  return {
    uploadUrl: `https://${cfg.endpointHost}${canonicalUri}?${canonicalQuery}&X-Amz-Signature=${signature}`,
    expiresInSeconds,
  };
}

export function buildMediaPublicUrl(key: string): string {
  const base = getPublicMediaBaseUrl();
  if (base) {
    return `${base}/${key}`;
  }
  return `/api/media/stream?key=${encodeURIComponent(key)}`;
}

export async function headR2Object(key: string): Promise<{
  exists: boolean;
  sizeBytes: number;
  contentType: string;
  etag: string;
}> {
  const cfg = getR2Config();
  if (!cfg || !isSafeMediaKey(key)) {
    return { exists: false, sizeBytes: 0, contentType: '', etag: '' };
  }

  const signed = signR2Request(cfg, { method: 'HEAD', key });
  const res = await fetch(signed.url, { method: 'HEAD', headers: signed.headers });
  if (!res.ok) {
    return { exists: false, sizeBytes: 0, contentType: '', etag: '' };
  }

  return {
    exists: true,
    sizeBytes: Number(res.headers.get('content-length') ?? 0),
    contentType: res.headers.get('content-type') ?? '',
    etag: res.headers.get('etag') ?? '',
  };
}

export async function fetchR2ObjectStream(
  key: string,
  rangeHeader?: string
): Promise<Response | null> {
  const cfg = getR2Config();
  if (!cfg || !isSafeMediaKey(key)) return null;

  const signed = signR2Request(cfg, {
    method: 'GET',
    key,
    range: rangeHeader,
  });
  return fetch(signed.url, { method: 'GET', headers: signed.headers });
}

export async function deleteR2Object(key: string): Promise<boolean> {
  const cfg = getR2Config();
  if (!cfg || !isSafeMediaKey(key)) return false;

  const signed = signR2Request(cfg, { method: 'DELETE', key });
  const res = await fetch(signed.url, { method: 'DELETE', headers: signed.headers });
  return res.ok || res.status === 204;
}

export async function readMediaManifest(): Promise<UploadedMediaRecord[]> {
  const cfg = getR2Config();
  if (!cfg) return [];

  try {
    const signed = signR2Request(cfg, { method: 'GET', key: MEDIA_LIBRARY_MANIFEST_KEY });
    const res = await fetch(signed.url, { method: 'GET', headers: signed.headers });
    if (!res.ok) return [];
    const parsed = (await res.json()) as { items?: UploadedMediaRecord[] };
    if (!Array.isArray(parsed.items)) return [];

    // Recompute active URL dynamically in case R2_PUBLIC_URL was updated
    return parsed.items
      .filter((item) => item && typeof item.key === 'string' && isSafeMediaKey(item.key))
      .map((item) => ({
        ...item,
        url: buildMediaPublicUrl(item.key),
      }));
  } catch {
    return [];
  }
}

export async function writeMediaManifest(items: UploadedMediaRecord[]): Promise<boolean> {
  const cfg = getR2Config();
  if (!cfg) return false;

  const payload = Buffer.from(JSON.stringify({ updatedAt: new Date().toISOString(), items }, null, 2), 'utf8');
  const signed = signR2Request(cfg, {
    method: 'PUT',
    key: MEDIA_LIBRARY_MANIFEST_KEY,
    payload,
    contentType: 'application/json',
  });
  const res = await fetch(signed.url, {
    method: 'PUT',
    headers: signed.headers,
    body: payload,
  });
  return res.ok;
}
