import dotenv from 'dotenv';
import fs from 'node:fs';
import path from 'node:path';
import {
  buildMediaPublicUrl,
  createPresignedR2PutUrl,
  getPublicMediaBaseUrl,
  headR2Object,
  isR2Configured,
  isSafeMediaKey,
} from './r2Service.ts';

dotenv.config({ path: '.env.local' });
dotenv.config();

const MIME_MAP: Record<string, string> = {
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.mov': 'video/quicktime',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
};

async function main() {
  const [filePath, targetKey] = process.argv.slice(2);
  if (!filePath || !targetKey) {
    console.error('Usage: npm run media:upload -- <local-file-path> <r2-key>');
    console.error('Example: npm run media:upload -- ./clip.mp4 videos/cnc-door-carving.mp4');
    process.exit(1);
  }

  if (!isR2Configured()) {
    console.error(
      'Missing R2 environment variables (R2_ACCOUNT_ID, R2_BUCKET_NAME, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY).\n' +
        'Run `npx vercel env pull .env.local --environment=production` or set them in .env.local.'
    );
    process.exit(1);
  }

  const normalizedKey = targetKey.replace(/^\/+/, '');
  if (!isSafeMediaKey(normalizedKey)) {
    console.error(`Invalid R2 key "${normalizedKey}". Must start with images/ or videos/.`);
    process.exit(1);
  }

  const resolvedPath = path.resolve(filePath);
  if (!fs.existsSync(resolvedPath)) {
    console.error(`File not found: ${resolvedPath}`);
    process.exit(1);
  }

  const ext = path.extname(resolvedPath).toLowerCase();
  const contentType = MIME_MAP[ext];
  if (!contentType) {
    console.error(`Unsupported file extension "${ext}".`);
    process.exit(1);
  }

  const fileBuffer = fs.readFileSync(resolvedPath);
  const presigned = createPresignedR2PutUrl({
    key: normalizedKey,
    contentType,
    expiresSeconds: 300,
  });

  if (!presigned) {
    console.error('Failed to sign R2 PUT request.');
    process.exit(1);
  }

  console.log(`Uploading ${path.basename(resolvedPath)} (${fileBuffer.length} bytes) -> ${normalizedKey}...`);
  const putRes = await fetch(presigned.uploadUrl, {
    method: 'PUT',
    headers: { 'Content-Type': contentType },
    body: fileBuffer,
  });

  if (!putRes.ok) {
    const errText = await putRes.text();
    console.error(`R2 upload failed (${putRes.status}): ${errText}`);
    process.exit(1);
  }

  const head = await headR2Object(normalizedKey);
  if (!head.exists) {
    console.error('Upload completed but HEAD verification failed.');
    process.exit(1);
  }

  console.log('Verified in R2:', {
    key: normalizedKey,
    sizeBytes: head.sizeBytes,
    contentType: head.contentType,
    publicBaseUrl: getPublicMediaBaseUrl() || '(not set)',
    url: buildMediaPublicUrl(normalizedKey),
  });
}

void main();
