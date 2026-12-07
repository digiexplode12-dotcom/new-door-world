import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Check,
  Copy,
  Film,
  Image as ImageIcon,
  Lock,
  LogOut,
  ShieldCheck,
  Trash2,
  UploadCloud,
} from 'lucide-react';
import { SafeImage } from './SafeImage';
import { LazyVideoPlayer } from './LazyVideoPlayer';

export type MediaUploadCategoryId =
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
  category: MediaUploadCategoryId;
  title: string;
  caption: string;
  contentType: string;
  sizeBytes: number;
  createdAt: string;
}

interface AuthStatusResponse {
  authMode: 'env' | 'claimed' | 'setup_required';
  r2Configured: boolean;
  publicBaseUrlConfigured: boolean;
  publicBaseUrl: string;
}

const UPLOAD_CATEGORIES: { id: MediaUploadCategoryId; label: string; group: string }[] = [
  { id: 'showroom-gallery', label: 'Showroom Gallery', group: 'Gallery' },
  { id: 'manufacturing-videos', label: 'Manufacturing Videos', group: 'Gallery' },
  { id: 'factory-setup', label: 'Factory Setup', group: 'Gallery' },
  { id: 'factory-photographs', label: 'Factory Photographs', group: 'Gallery' },
  { id: 'completed-projects', label: 'Completed Projects', group: 'Gallery' },
  { id: 'main-teakwood-doors', label: 'Main Teakwood Doors', group: 'Product Categories' },
  { id: 'pu-paint-doors', label: 'PU Paint Doors', group: 'Product Categories' },
  { id: 'veneer-doors', label: 'Veneer Doors', group: 'Product Categories' },
  { id: 'laminate-doors', label: 'Laminate Doors', group: 'Product Categories' },
  { id: 'modular-kitchens', label: 'Modular Kitchens', group: 'Product Categories' },
  { id: 'wardrobes', label: 'Wardrobes', group: 'Product Categories' },
];

const ACCEPTED_MIME_STRING =
  'image/jpeg,image/png,image/webp,image/avif,video/mp4,video/webm,video/quicktime';

const MAX_IMAGE_BYTES = 25 * 1024 * 1024;
const MAX_VIDEO_BYTES = 500 * 1024 * 1024;

function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 B';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function validateClientFile(file: File): string | null {
  const mime = file.type.toLowerCase();
  const isImage = ['image/jpeg', 'image/png', 'image/webp', 'image/avif'].includes(mime);
  const isVideo = ['video/mp4', 'video/webm', 'video/quicktime'].includes(mime);
  if (!isImage && !isVideo) {
    return 'Unsupported file type. Select a JPEG, PNG, WEBP, AVIF image or MP4, WEBM, MOV video.';
  }
  if (isImage && file.size > MAX_IMAGE_BYTES) {
    return `Image exceeds the 25 MB upload limit (${formatBytes(file.size)}).`;
  }
  if (isVideo && file.size > MAX_VIDEO_BYTES) {
    return `Video exceeds the 500 MB upload limit (${formatBytes(file.size)}).`;
  }
  return null;
}

interface AdminMediaUploaderProps {
  defaultCategory?: MediaUploadCategoryId;
  onUploadVerified?: (item: UploadedMediaRecord) => void;
}

export function AdminMediaUploader({
  defaultCategory = 'showroom-gallery',
  onUploadVerified,
}: AdminMediaUploaderProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Ephemeral in-memory Bearer token (never persisted to localStorage or sessionStorage)
  const [authToken, setAuthToken] = useState<string>('');
  const [tokenExpiresAt, setTokenExpiresAt] = useState<number>(0);
  const [authStatus, setAuthStatus] = useState<AuthStatusResponse | null>(null);
  const [statusLoading, setStatusLoading] = useState(true);

  const [passcodeInput, setPasscodeInput] = useState('');
  const [confirmPasscodeInput, setConfirmPasscodeInput] = useState('');
  const [authError, setAuthError] = useState('');
  const [authSubmitting, setAuthSubmitting] = useState(false);

  // Upload state
  const [category, setCategory] = useState<MediaUploadCategoryId>(defaultCategory);
  const [title, setTitle] = useState('');
  const [caption, setCaption] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>('');
  const [isDragging, setIsDragging] = useState(false);

  const [uploadPhase, setUploadPhase] = useState<
    'idle' | 'presigning' | 'uploading' | 'verifying' | 'done' | 'error'
  >('idle');
  const [progressPct, setProgressPct] = useState(0);
  const [uploadedBytes, setUploadedBytes] = useState(0);
  const [uploadError, setUploadError] = useState('');
  const [corsHelpVisible, setCorsHelpVisible] = useState(false);
  const [lastVerifiedItem, setLastVerifiedItem] = useState<UploadedMediaRecord | null>(null);

  // Saved R2 library
  const [libraryItems, setLibraryItems] = useState<UploadedMediaRecord[]>([]);
  const [libraryLoading, setLibraryLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string>('');

  const isAuthenticated = Boolean(authToken) && Date.now() < tokenExpiresAt;

  const fetchAuthStatus = useCallback(async () => {
    setStatusLoading(true);
    try {
      const res = await fetch('/api/media/auth');
      if (res.ok) {
        const data = (await res.json()) as AuthStatusResponse;
        setAuthStatus(data);
      }
    } catch {
      // ignore network error cleanly
    } finally {
      setStatusLoading(false);
    }
  }, []);

  const fetchLibrary = useCallback(async () => {
    setLibraryLoading(true);
    try {
      const res = await fetch('/api/media/library');
      if (res.ok) {
        const data = (await res.json()) as { items?: UploadedMediaRecord[] };
        setLibraryItems(Array.isArray(data.items) ? data.items : []);
      }
    } catch {
      // ignore offline preview errors
    } finally {
      setLibraryLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchAuthStatus();
    void fetchLibrary();
  }, [fetchAuthStatus, fetchLibrary]);

  useEffect(() => {
    if (!selectedFile) {
      setPreviewUrl('');
      return;
    }
    const objUrl = URL.createObjectURL(selectedFile);
    setPreviewUrl(objUrl);
    return () => URL.revokeObjectURL(objUrl);
  }, [selectedFile]);

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');

    const isSetup = authStatus?.authMode === 'setup_required';
    if (isSetup) {
      if (passcodeInput.trim().length < 8) {
        setAuthError('Passcode must be at least 8 characters long.');
        return;
      }
      if (passcodeInput !== confirmPasscodeInput) {
        setAuthError('Passcodes do not match.');
        return;
      }
    }

    setAuthSubmitting(true);
    try {
      const res = await fetch('/api/media/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: isSetup ? 'setup' : 'login',
          password: passcodeInput,
        }),
      });
      const data = (await res.json()) as {
        token?: string;
        expiresAt?: number;
        authMode?: AuthStatusResponse['authMode'];
        error?: string;
      };
      if (!res.ok || !data.token) {
        setAuthError(data.error || 'Authentication failed.');
        return;
      }

      setAuthToken(data.token);
      setTokenExpiresAt(data.expiresAt ?? Date.now() + 2 * 60 * 60 * 1000);
      setPasscodeInput('');
      setConfirmPasscodeInput('');
      if (data.authMode) {
        setAuthStatus((prev) => (prev ? { ...prev, authMode: data.authMode! } : prev));
      }
    } catch {
      setAuthError('Unable to reach authentication server.');
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleSignOut = () => {
    setAuthToken('');
    setTokenExpiresAt(0);
    setPasscodeInput('');
    setConfirmPasscodeInput('');
  };

  const handlePickFile = (file: File | null) => {
    setUploadError('');
    setCorsHelpVisible(false);
    setLastVerifiedItem(null);
    setUploadPhase('idle');
    setProgressPct(0);
    setUploadedBytes(0);

    if (!file) {
      setSelectedFile(null);
      return;
    }

    const validationError = validateClientFile(file);
    if (validationError) {
      setUploadError(validationError);
      setSelectedFile(null);
      return;
    }

    setSelectedFile(file);
    if (!title.trim()) {
      const baseName = file.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ');
      setTitle(baseName.charAt(0).toUpperCase() + baseName.slice(1));
    }
  };

  const uploadViaPresignedXhr = (
    uploadUrl: string,
    file: File,
    requiredContentType: string
  ): Promise<void> =>
    new Promise((resolve, reject) => {
      const xhr = new XMLHttpRequest();
      xhr.open('PUT', uploadUrl, true);
      xhr.setRequestHeader('Content-Type', requiredContentType);

      xhr.upload.onprogress = (ev) => {
        if (ev.lengthComputable && ev.total > 0) {
          setUploadedBytes(ev.loaded);
          setProgressPct(Math.min(99, Math.round((ev.loaded / ev.total) * 100)));
        }
      };

      xhr.onload = () => {
        if (xhr.status >= 200 && xhr.status < 300) {
          setUploadedBytes(file.size);
          setProgressPct(100);
          resolve();
        } else {
          reject(new Error(`R2 upload rejected with HTTP ${xhr.status}.`));
        }
      };

      xhr.onerror = () => {
        reject(new Error('CORS_OR_NETWORK_ERROR'));
      };

      xhr.send(file);
    });

  const handleStartUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFile) {
      setUploadError('Please select an image or MP4 video file first.');
      return;
    }
    if (!isAuthenticated) {
      setUploadError('Your admin session expired. Please sign in again.');
      return;
    }

    setUploadError('');
    setCorsHelpVisible(false);
    setLastVerifiedItem(null);
    setProgressPct(0);
    setUploadedBytes(0);

    try {
      setUploadPhase('presigning');
      const presignRes = await fetch('/api/media/presign', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify({
          filename: selectedFile.name,
          contentType: selectedFile.type,
          sizeBytes: selectedFile.size,
          category,
        }),
      });

      const presignData = (await presignRes.json()) as {
        uploadUrl?: string;
        key?: string;
        contentType?: string;
        error?: string;
      };

      if (presignRes.status === 401) {
        handleSignOut();
        throw new Error('Admin session expired. Please sign in again.');
      }
      if (!presignRes.ok || !presignData.uploadUrl || !presignData.key) {
        throw new Error(presignData.error || 'Could not obtain presigned upload URL.');
      }

      setUploadPhase('uploading');
      await uploadViaPresignedXhr(
        presignData.uploadUrl,
        selectedFile,
        presignData.contentType || selectedFile.type
      );

      setUploadPhase('verifying');
      const verifyRes = await fetch('/api/media/verify', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify({
          key: presignData.key,
          category,
          title: title.trim() || selectedFile.name,
          caption: caption.trim(),
        }),
      });

      const verifyData = (await verifyRes.json()) as {
        verified?: boolean;
        item?: UploadedMediaRecord;
        error?: string;
      };

      if (!verifyRes.ok || !verifyData.verified || !verifyData.item) {
        throw new Error(verifyData.error || 'R2 object verification failed.');
      }

      setUploadPhase('done');
      setLastVerifiedItem(verifyData.item);
      setLibraryItems((prev) => [
        verifyData.item!,
        ...prev.filter((x) => x.key !== verifyData.item!.key),
      ]);
      onUploadVerified?.(verifyData.item);
    } catch (err) {
      setUploadPhase('error');
      const msg = err instanceof Error ? err.message : 'Upload failed.';
      if (msg === 'CORS_OR_NETWORK_ERROR') {
        setCorsHelpVisible(true);
        setUploadError(
          'Browser direct PUT to Cloudflare R2 was blocked (CORS policy or network interruption). Configure R2 CORS to allow PUT from this app origin and retry.'
        );
      } else {
        setUploadError(msg);
      }
    }
  };

  const handleDeleteRecord = async (key: string) => {
    if (!isAuthenticated) return;
    try {
      const res = await fetch('/api/media/library', {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify({ key }),
      });
      if (res.ok) {
        setLibraryItems((prev) => prev.filter((item) => item.key !== key));
      }
    } catch {
      // ignore error
    }
  };

  const handleCopyUrl = async (id: string, url: string) => {
    try {
      await navigator.clipboard.writeText(url);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(''), 2000);
    } catch {
      // ignore clipboard denial
    }
  };

  const corsPolicyJson = useMemo(() => {
    const origin = typeof window !== 'undefined' ? window.location.origin : 'https://your-domain.vercel.app';
    return JSON.stringify(
      [
        {
          AllowedOrigins: [origin],
          AllowedMethods: ['PUT', 'GET', 'HEAD'],
          AllowedHeaders: ['content-type'],
          ExposeHeaders: ['ETag'],
          MaxAgeSeconds: 3600,
        },
      ],
      null,
      2
    );
  }, []);

  const isSelectedVideo = Boolean(selectedFile?.type.startsWith('video/'));

  return (
    <div className="space-y-10">
      {/* Server R2 Readiness Banner */}
      {!statusLoading && authStatus && !authStatus.r2Configured && (
        <div
          role="status"
          className="bg-[#1C1511] border border-[#E6C98B]/40 rounded-[4px] p-5 flex items-start gap-3 text-sm text-[#F1E8DA]"
        >
          <AlertTriangle className="w-5 h-5 text-[#E6C98B] shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-1.5">
            <p className="font-semibold text-[#FBF8F3]">
              Server Cloudflare R2 Environment Variables Pending
            </p>
            <p className="text-xs text-[#F1E8DA]/80 leading-relaxed">
              Set <code className="text-[#E6C98B]">R2_ACCOUNT_ID</code>,{' '}
              <code className="text-[#E6C98B]">R2_BUCKET_NAME</code>,{' '}
              <code className="text-[#E6C98B]">R2_ACCESS_KEY_ID</code>,{' '}
              <code className="text-[#E6C98B]">R2_SECRET_ACCESS_KEY</code>, and{' '}
              <code className="text-[#E6C98B]">ADMIN_UPLOAD_PASSCODE</code> in server Secrets / Vercel Environment Variables to mint presigned R2 uploads.
            </p>
          </div>
        </div>
      )}

      {/* Auth Gate OR Uploader Workspace */}
      {!isAuthenticated ? (
        <div className="max-w-xl bg-[#1C1511] border border-[#E6C98B]/30 rounded-[4px] p-6 sm:p-8">
          <div className="flex items-center gap-2.5 text-[#E6C98B] mb-2">
            <Lock className="w-4 h-4" aria-hidden="true" />
            <span className="type-eyebrow font-semibold">
              {authStatus?.authMode === 'setup_required'
                ? 'First-Run Admin Setup'
                : 'Protected Admin Media Uploader'}
            </span>
          </div>

          <h2 className="font-display text-2xl font-semibold text-[#FBF8F3] mb-2">
            {authStatus?.authMode === 'setup_required'
              ? 'Claim Admin Upload Passcode'
              : 'Sign In to Media Studio'}
          </h2>
          <p className="text-xs text-[#F1E8DA]/80 leading-relaxed mb-6">
            {authStatus?.authMode === 'setup_required'
              ? 'No server ADMIN_UPLOAD_PASSCODE is configured yet. Claim a temporary admin passcode (minimum 8 characters) to unlock presigned Cloudflare R2 uploads in preview.'
              : 'Enter the DoorsWorld admin upload passcode to generate short-lived presigned Cloudflare R2 upload URLs.'}
          </p>

          <form onSubmit={handleAuthSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="admin-passcode-input"
                className="block text-[11px] uppercase tracking-[0.16em] text-[#E6C98B] font-semibold mb-1.5"
              >
                {authStatus?.authMode === 'setup_required' ? 'Create Admin Passcode' : 'Admin Passcode'}
              </label>
              <input
                id="admin-passcode-input"
                type="password"
                autoComplete={authStatus?.authMode === 'setup_required' ? 'new-password' : 'current-password'}
                required
                value={passcodeInput}
                onChange={(e) => setPasscodeInput(e.target.value)}
                placeholder="Minimum 8 characters"
                className="w-full min-h-[46px] bg-[#0E0C0A] border border-[#E6C98B]/35 focus:border-[#E6C98B] rounded-[4px] px-4 py-2.5 text-sm text-[#FBF8F3] outline-none"
              />
            </div>

            {authStatus?.authMode === 'setup_required' && (
              <div>
                <label
                  htmlFor="admin-passcode-confirm"
                  className="block text-[11px] uppercase tracking-[0.16em] text-[#E6C98B] font-semibold mb-1.5"
                >
                  Confirm Passcode
                </label>
                <input
                  id="admin-passcode-confirm"
                  type="password"
                  autoComplete="new-password"
                  required
                  value={confirmPasscodeInput}
                  onChange={(e) => setConfirmPasscodeInput(e.target.value)}
                  placeholder="Re-enter passcode"
                  className="w-full min-h-[46px] bg-[#0E0C0A] border border-[#E6C98B]/35 focus:border-[#E6C98B] rounded-[4px] px-4 py-2.5 text-sm text-[#FBF8F3] outline-none"
                />
              </div>
            )}

            {authError && (
              <p role="alert" className="text-xs text-[#F4A261] bg-[#0E0C0A] border border-[#F4A261]/40 rounded-[4px] px-3.5 py-2.5">
                {authError}
              </p>
            )}

            <button
              type="submit"
              disabled={authSubmitting}
              className="min-h-[46px] inline-flex items-center justify-center gap-2 bg-[#B8733B] hover:bg-[#E6C98B] disabled:opacity-60 text-[#FBF8F3] hover:text-[#0E0C0A] text-xs uppercase tracking-[0.18em] font-semibold px-6 py-3 rounded-[4px] transition-colors cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              <span>
                {authSubmitting
                  ? 'Verifying...'
                  : authStatus?.authMode === 'setup_required'
                    ? 'Claim & Unlock Uploader'
                    : 'Unlock Media Uploader'}
              </span>
            </button>
          </form>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Upload Form Card */}
          <form
            onSubmit={handleStartUpload}
            className="lg:col-span-7 bg-[#1C1511] border border-[#E6C98B]/30 rounded-[4px] p-6 sm:p-8 space-y-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E6C98B]/15">
              <div className="flex items-center gap-2 text-[#E6C98B]">
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                <span className="text-xs uppercase tracking-[0.16em] font-semibold">
                  Authenticated R2 Presigned Session Active
                </span>
              </div>
              <button
                type="button"
                onClick={handleSignOut}
                className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-[#F1E8DA]/80 hover:text-[#E6C98B] cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Sign Out</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="upload-category"
                  className="block text-[11px] uppercase tracking-[0.16em] text-[#E6C98B] font-semibold mb-1.5"
                >
                  Target Category
                </label>
                <select
                  id="upload-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value as MediaUploadCategoryId)}
                  className="w-full min-h-[46px] bg-[#0E0C0A] border border-[#E6C98B]/35 focus:border-[#E6C98B] rounded-[4px] px-3.5 py-2.5 text-sm text-[#FBF8F3] outline-none"
                >
                  {UPLOAD_CATEGORIES.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.group} — {cat.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="upload-title"
                  className="block text-[11px] uppercase tracking-[0.16em] text-[#E6C98B] font-semibold mb-1.5"
                >
                  Display Title
                </label>
                <input
                  id="upload-title"
                  type="text"
                  maxLength={120}
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Mohali Showroom Walkthrough"
                  className="w-full min-h-[46px] bg-[#0E0C0A] border border-[#E6C98B]/35 focus:border-[#E6C98B] rounded-[4px] px-3.5 py-2.5 text-sm text-[#FBF8F3] outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="upload-caption"
                className="block text-[11px] uppercase tracking-[0.16em] text-[#E6C98B] font-semibold mb-1.5"
              >
                Caption / Finish Notes (Optional)
              </label>
              <input
                id="upload-caption"
                type="text"
                maxLength={280}
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                placeholder="e.g. Solid teakwood entrance doors & CNC carving floor tour"
                className="w-full min-h-[46px] bg-[#0E0C0A] border border-[#E6C98B]/35 focus:border-[#E6C98B] rounded-[4px] px-3.5 py-2.5 text-sm text-[#FBF8F3] outline-none"
              />
            </div>

            {/* Drag-and-Drop Media Zone */}
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={(e) => {
                e.preventDefault();
                setIsDragging(false);
                const dropped = e.dataTransfer.files?.[0] ?? null;
                handlePickFile(dropped);
              }}
              onClick={() => fileInputRef.current?.click()}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  fileInputRef.current?.click();
                }
              }}
              className={`border-2 border-dashed rounded-[4px] p-6 sm:p-8 text-center cursor-pointer transition-colors ${
                isDragging
                  ? 'border-[#E6C98B] bg-[#0F3B33]/35'
                  : 'border-[#E6C98B]/35 hover:border-[#E6C98B] bg-[#0E0C0A]/70'
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept={ACCEPTED_MIME_STRING}
                className="hidden"
                onChange={(e) => handlePickFile(e.target.files?.[0] ?? null)}
              />
              <UploadCloud className="w-9 h-9 text-[#E6C98B] mx-auto mb-3" aria-hidden="true" />
              <p className="font-display text-lg text-[#FBF8F3]">
                {selectedFile ? selectedFile.name : 'Select or Drop Image / Video File'}
              </p>
              <p className="text-xs text-[#F1E8DA]/75 mt-1">
                {selectedFile
                  ? `${selectedFile.type} · ${formatBytes(selectedFile.size)}`
                  : 'Images (JPEG, PNG, WEBP, AVIF up to 25 MB) · Videos (MP4, WEBM, MOV up to 500 MB)'}
              </p>
            </div>

            {/* Local Preview */}
            {previewUrl && selectedFile && (
              <div className="bg-[#0E0C0A] border border-[#E6C98B]/20 rounded-[4px] overflow-hidden">
                {isSelectedVideo ? (
                  <video
                    src={previewUrl}
                    controls
                    muted
                    playsInline
                    className="w-full max-h-[260px] object-contain bg-black"
                  />
                ) : (
                  <img
                    src={previewUrl}
                    alt="Selected file preview"
                    className="w-full max-h-[260px] object-contain"
                  />
                )}
              </div>
            )}

            {/* Live Progress Bar */}
            {(uploadPhase === 'presigning' ||
              uploadPhase === 'uploading' ||
              uploadPhase === 'verifying') && (
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs text-[#F1E8DA]">
                  <span>
                    {uploadPhase === 'presigning' && 'Minting short-lived presigned R2 URL...'}
                    {uploadPhase === 'uploading' &&
                      `Uploading direct to Cloudflare R2 (${formatBytes(uploadedBytes)} / ${formatBytes(selectedFile?.size ?? 0)})`}
                    {uploadPhase === 'verifying' && 'Verifying object inside R2 bucket...'}
                  </span>
                  <span className="tabular-nums font-semibold text-[#E6C98B]">{progressPct}%</span>
                </div>
                <div className="w-full h-2 bg-[#0E0C0A] rounded-full overflow-hidden border border-[#E6C98B]/20">
                  <div
                    className="h-full bg-[#B8733B] transition-all duration-150"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>
            )}

            {uploadError && (
              <div
                role="alert"
                className="bg-[#0E0C0A] border border-[#F4A261]/45 rounded-[4px] p-4 space-y-3 text-xs text-[#F4A261]"
              >
                <p>{uploadError}</p>
                {corsHelpVisible && (
                  <div className="text-[#F1E8DA]/85 space-y-2 pt-2 border-t border-[#E6C98B]/15">
                    <p className="text-[11px] text-[#E6C98B] font-semibold">
                      Required Cloudflare R2 Bucket CORS Policy:
                    </p>
                    <pre className="bg-[#1C1511] p-3 rounded-[4px] overflow-x-auto text-[11px] text-[#F1E8DA]">
                      {corsPolicyJson}
                    </pre>
                  </div>
                )}
              </div>
            )}

            {uploadPhase === 'done' && lastVerifiedItem && (
              <div className="bg-[#0F3B33]/60 border border-[#E6C98B]/45 rounded-[4px] p-4 space-y-2 text-xs text-[#FBF8F3]">
                <div className="flex items-center gap-2 text-[#E6C98B] font-semibold">
                  <Check className="w-4 h-4" aria-hidden="true" />
                  <span>Uploaded &amp; Verified in Cloudflare R2 ({formatBytes(lastVerifiedItem.sizeBytes)})</span>
                </div>
                <p className="text-[#F1E8DA]/85 break-all">
                  <span className="text-[#E6C98B]">R2 Key:</span> {lastVerifiedItem.key}
                </p>
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <code className="bg-[#0E0C0A] px-2.5 py-1.5 rounded-[3px] text-[11px] text-[#E6C98B] break-all flex-1">
                    {lastVerifiedItem.url}
                  </code>
                  <button
                    type="button"
                    onClick={() => handleCopyUrl(lastVerifiedItem.id, lastVerifiedItem.url)}
                    className="inline-flex items-center gap-1.5 bg-[#B8733B] hover:bg-[#E6C98B] text-[#FBF8F3] hover:text-[#0E0C0A] px-3 py-1.5 rounded-[3px] text-[11px] font-semibold cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{copiedId === lastVerifiedItem.id ? 'Copied' : 'Copy URL'}</span>
                  </button>
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={
                !selectedFile ||
                uploadPhase === 'presigning' ||
                uploadPhase === 'uploading' ||
                uploadPhase === 'verifying'
              }
              className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2.5 bg-[#B8733B] hover:bg-[#E6C98B] disabled:opacity-50 text-[#FBF8F3] hover:text-[#0E0C0A] text-xs uppercase tracking-[0.18em] font-semibold px-7 py-3.5 rounded-[4px] transition-colors cursor-pointer"
            >
              <UploadCloud className="w-4 h-4" aria-hidden="true" />
              <span>Upload Direct to Cloudflare R2</span>
            </button>
          </form>

          {/* Verified R2 Media Library Column */}
          <div className="lg:col-span-5 bg-[#1C1511] border border-[#E6C98B]/25 rounded-[4px] p-6 space-y-5">
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#E6C98B]/15">
              <div>
                <p className="type-eyebrow text-[#E6C98B] font-semibold">Live R2 Manifest</p>
                <h3 className="font-display text-xl font-semibold text-[#FBF8F3]">
                  Uploaded Bucket Media
                </h3>
              </div>
              <span className="text-xs text-[#8A7F73] tabular-nums">
                {libraryItems.length} item{libraryItems.length === 1 ? '' : 's'}
              </span>
            </div>

            {libraryLoading ? (
              <p className="text-xs text-[#F1E8DA]/70">Loading R2 manifest...</p>
            ) : libraryItems.length === 0 ? (
              <p className="text-xs text-[#F1E8DA]/75 leading-relaxed">
                New images and videos uploaded through this studio are automatically verified inside{' '}
                <code className="text-[#E6C98B]">doorsworld-media</code> and published into their matching gallery tab.
              </p>
            ) : (
              <div className="space-y-4 max-h-[580px] overflow-y-auto pr-1">
                {libraryItems.map((item) => (
                  <div
                    key={item.id}
                    className="bg-[#0E0C0A] border border-[#E6C98B]/20 rounded-[4px] p-3.5 space-y-3"
                  >
                    {item.mediaType === 'video' ? (
                      <LazyVideoPlayer
                        title={item.title}
                        durationLabel={formatBytes(item.sizeBytes)}
                        poster="/src/assets/images/hero_sunlit_teak_showroom_1795423538188.jpg"
                        posterAlt={item.title}
                        videoSrc={item.url}
                        compact
                      />
                    ) : (
                      <div className="aspect-[16/9] w-full rounded-[3px] overflow-hidden bg-[#1C1511]">
                        <SafeImage
                          src={item.url}
                          alt={item.title}
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}

                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.16em] text-[#E6C98B]">
                          {item.mediaType === 'video' ? (
                            <Film className="w-3 h-3" aria-hidden="true" />
                          ) : (
                            <ImageIcon className="w-3 h-3" aria-hidden="true" />
                          )}
                          <span>{item.category}</span>
                        </div>
                        <p className="font-display text-base text-[#FBF8F3] truncate">{item.title}</p>
                        <p className="text-[11px] text-[#8A7F73] truncate">{item.key}</p>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleCopyUrl(item.id, item.url)}
                          aria-label={`Copy URL for ${item.title}`}
                          className="w-8 h-8 rounded-[3px] border border-[#E6C98B]/30 text-[#E6C98B] hover:bg-[#B8733B] hover:text-[#FBF8F3] flex items-center justify-center cursor-pointer"
                        >
                          {copiedId === item.id ? (
                            <Check className="w-3.5 h-3.5" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteRecord(item.key)}
                          aria-label={`Remove ${item.title}`}
                          className="w-8 h-8 rounded-[3px] border border-[#E6C98B]/30 text-[#F1E8DA]/75 hover:border-[#F4A261] hover:text-[#F4A261] flex items-center justify-center cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
