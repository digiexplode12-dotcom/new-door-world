import { ArrowLeft, UploadCloud } from 'lucide-react';
import { AdminMediaUploader } from '../components/AdminMediaUploader';

interface AdminMediaPageProps {
  hasAnnouncement: boolean;
  onNavigate: (href: string) => void;
}

export function AdminMediaPage({ hasAnnouncement, onNavigate }: AdminMediaPageProps) {
  const topPadClass = hasAnnouncement
    ? 'pt-[96px] lg:pt-[152px]'
    : 'pt-[88px] lg:pt-[124px]';

  return (
    <div className="bg-[#0E0C0A] text-[#FBF8F3] min-h-screen">
      <section className={`pb-16 lg:pb-24 ${topPadClass}`}>
        <div className="max-w-[1440px] mx-auto px-5 md:px-8 lg:px-12">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <button
              type="button"
              onClick={() => onNavigate('/gallery?tab=showroom-gallery')}
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#E6C98B] hover:text-[#FBF8F3] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Back to Showroom Gallery</span>
            </button>
            <span className="text-[11px] uppercase tracking-[0.18em] text-[#8A7F73]">
              Cloudflare R2 · doorsworld-media
            </span>
          </div>

          <div className="mb-10 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-[#E6C98B] mb-2.5">
              <UploadCloud className="w-4 h-4" aria-hidden="true" />
              <span className="type-eyebrow font-semibold">
                DoorsWorld Admin Media Studio
              </span>
            </div>
            <h1 className="type-h2 font-semibold text-[#FBF8F3] mb-3">
              Automatic Cloudflare R2{' '}
              <span className="italic font-normal text-[#E6C98B]">Media Uploader</span>
            </h1>
            <p className="type-body text-[#F1E8DA]/80">
              Select architectural door, kitchen, wardrobe, factory, or showroom images and videos to upload directly to Cloudflare R2 using authenticated short-lived presigned URLs.
            </p>
          </div>

          <AdminMediaUploader />
        </div>
      </section>
      <div id="footer-visibility-sentinel" className="h-px w-full pointer-events-none" />
    </div>
  );
}
