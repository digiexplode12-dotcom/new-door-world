import crypto from 'node:crypto';

export type AdminAuthMode = 'env' | 'claimed' | 'setup_required';

interface AdminSessionPayload {
  role: 'admin';
  iat: number;
  exp: number;
}

interface ClaimedPasswordRecord {
  salt: string;
  hashHex: string;
}

// Ephemeral fallback signing key when ADMIN_SESSION_SECRET is not provided in env.
// Held strictly in server memory and never written to disk or .env.example.
const FALLBACK_SESSION_SECRET = crypto.randomBytes(32);

let claimedAdminRecord: ClaimedPasswordRecord | null = null;

function getSessionSigningKey(): Buffer {
  const configured = process.env.ADMIN_SESSION_SECRET?.trim();
  if (configured && configured.length >= 16) {
    return crypto.createHash('sha256').update(configured).digest();
  }
  return FALLBACK_SESSION_SECRET;
}

function getEnvPasscode(): string {
  return process.env.ADMIN_UPLOAD_PASSCODE?.trim() ?? '';
}

export function getAdminAuthMode(): AdminAuthMode {
  if (getEnvPasscode()) return 'env';
  if (claimedAdminRecord) return 'claimed';
  return 'setup_required';
}

function hashWithScrypt(password: string, salt: string): Buffer {
  return crypto.scryptSync(password, salt, 64);
}

export function claimInitialAdminPassword(password: string): { ok: true } | { ok: false; error: string } {
  if (getEnvPasscode()) {
    return { ok: false, error: 'Admin passcode is already managed by server environment settings.' };
  }
  if (claimedAdminRecord) {
    return { ok: false, error: 'Admin passcode has already been claimed. Please sign in.' };
  }
  if (typeof password !== 'string' || password.trim().length < 8) {
    return { ok: false, error: 'Passcode must be at least 8 characters long.' };
  }

  const salt = crypto.randomBytes(16).toString('hex');
  const derived = hashWithScrypt(password, salt);
  claimedAdminRecord = {
    salt,
    hashHex: derived.toString('hex'),
  };
  return { ok: true };
}

export function verifyAdminPasscode(password: string): boolean {
  if (typeof password !== 'string' || password.length === 0) return false;

  const envPass = getEnvPasscode();
  if (envPass) {
    const providedHash = crypto.createHash('sha256').update(password).digest();
    const expectedHash = crypto.createHash('sha256').update(envPass).digest();
    return crypto.timingSafeEqual(providedHash, expectedHash);
  }

  if (!claimedAdminRecord) return false;
  const candidate = hashWithScrypt(password, claimedAdminRecord.salt);
  const stored = Buffer.from(claimedAdminRecord.hashHex, 'hex');
  if (candidate.length !== stored.length) return false;
  return crypto.timingSafeEqual(candidate, stored);
}

const TOKEN_TTL_SECONDS = 2 * 60 * 60; // 2 hours

export function issueAdminSessionToken(): { token: string; expiresAt: number } {
  const nowSec = Math.floor(Date.now() / 1000);
  const expiresAt = nowSec + TOKEN_TTL_SECONDS;
  const payload: AdminSessionPayload = {
    role: 'admin',
    iat: nowSec,
    exp: expiresAt,
  };
  const encodedPayload = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const signature = crypto
    .createHmac('sha256', getSessionSigningKey())
    .update(encodedPayload)
    .digest('base64url');
  return {
    token: `${encodedPayload}.${signature}`,
    expiresAt: expiresAt * 1000,
  };
}

export function verifyAdminBearerHeader(authHeader?: string): boolean {
  if (!authHeader || !authHeader.startsWith('Bearer ')) return false;
  const token = authHeader.slice('Bearer '.length).trim();
  const dotIdx = token.indexOf('.');
  if (dotIdx <= 0) return false;

  const encodedPayload = token.slice(0, dotIdx);
  const encodedSig = token.slice(dotIdx + 1);
  if (!encodedPayload || !encodedSig) return false;

  const expectedSig = crypto
    .createHmac('sha256', getSessionSigningKey())
    .update(encodedPayload)
    .digest('base64url');

  const sigBuf = Buffer.from(encodedSig, 'utf8');
  const expectedBuf = Buffer.from(expectedSig, 'utf8');
  if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
    return false;
  }

  try {
    const parsed = JSON.parse(Buffer.from(encodedPayload, 'base64url').toString('utf8')) as Partial<AdminSessionPayload>;
    const nowSec = Math.floor(Date.now() / 1000);
    return parsed.role === 'admin' && typeof parsed.exp === 'number' && parsed.exp > nowSec;
  } catch {
    return false;
  }
}
