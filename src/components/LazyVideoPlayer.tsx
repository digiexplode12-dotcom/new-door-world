import { useEffect, useRef, useState } from 'react';
import {
  Check,
  Film,
  Maximize,
  Pause,
  Play,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { SafeImage } from './SafeImage';
import { resolveMediaUrl } from '../utils/mediaUrl';

interface LazyVideoPlayerProps {
  title: string;
  eyebrow?: string;
  description?: string;
  durationLabel?: string;
  poster: string;
  posterAlt: string;
  videoSrc?: string;
  highlights?: string[];
  compact?: boolean;
  recommendedPathNote?: string;
  aspectRatio?: '16:9' | '9:16';
}

export function LazyVideoPlayer({
  title,
  eyebrow,
  description,
  durationLabel,
  poster,
  posterAlt,
  videoSrc,
  highlights,
  compact = false,
  recommendedPathNote,
  aspectRatio = '16:9',
}: LazyVideoPlayerProps) {
  const resolvedVideoSrc = videoSrc ? resolveMediaUrl(videoSrc) : undefined;
  const resolvedPoster = resolveMediaUrl(poster);
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [activeVideoSrc, setActiveVideoSrc] = useState<string | undefined>(resolvedVideoSrc);
  const [isInView, setIsInView] = useState(false);
  const [hasActivated, setHasActivated] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [volume, setVolume] = useState(0.8);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [storyboardOpen, setStoryboardOpen] = useState(false);
  const pendingInitialPlayRef = useRef(false);
  const pendingFallbackPlayRef = useRef(false);

  useEffect(() => {
    setActiveVideoSrc(resolvedVideoSrc);
  }, [resolvedVideoSrc]);

  // Lazy-observe container so video metadata never initializes until near viewport AND clicked
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: '200px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Start playback once <video> mounts on first activation or after R2 -> local fallback
  useEffect(() => {
    if (!hasActivated || !isInView || !activeVideoSrc) return;
    const vid = videoRef.current;
    if (!vid) return;

    if (pendingInitialPlayRef.current) {
      pendingInitialPlayRef.current = false;
      vid.muted = true;
      vid.volume = volume;
      setIsMuted(true);
      void vid.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
    } else if (pendingFallbackPlayRef.current) {
      pendingFallbackPlayRef.current = false;
      vid.load();
      vid.muted = isMuted;
      vid.volume = isMuted ? 0 : volume;
      void vid.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
    }
  }, [hasActivated, isInView, activeVideoSrc, isMuted, volume]);

  const handlePlayToggle = () => {
    if (!activeVideoSrc) {
      setStoryboardOpen((prev) => !prev);
      return;
    }

    if (!hasActivated) {
      pendingInitialPlayRef.current = true;
      setHasActivated(true);
      return;
    }

    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      void vid.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  const handleMuteToggle = () => {
    const vid = videoRef.current;
    if (!vid) return;
    const nextMuted = !vid.muted;
    if (!nextMuted && volume === 0) {
      setVolume(0.8);
      vid.volume = 0.8;
    } else {
      vid.volume = volume;
    }
    vid.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const vid = videoRef.current;
    const nextVol = Number(e.target.value);
    setVolume(nextVol);
    if (!vid) return;
    vid.volume = nextVol;
    const nextMuted = nextVol === 0;
    vid.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const vid = videoRef.current;
    if (!vid || !duration) return;
    const pct = Number(e.target.value);
    vid.currentTime = (pct / 100) * duration;
    setProgress(pct);
  };

  const handleFullscreen = () => {
    const el = containerRef.current;
    const vid = videoRef.current as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null;
    if (!el) return;
    if (document.fullscreenElement) {
      void document.exitFullscreen();
    } else if (el.requestFullscreen) {
      void el.requestFullscreen().catch(() => {
        vid?.webkitEnterFullscreen?.();
      });
    } else {
      vid?.webkitEnterFullscreen?.();
    }
  };

  const formatTime = (secs: number) => {
    if (!Number.isFinite(secs) || secs <= 0) return '0:00';
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${String(s).padStart(2, '0')}`;
  };

  return (
    <div
      ref={containerRef}
      className="bg-[#1C1511] border border-[#E6C98B]/25 rounded-[4px] overflow-hidden"
    >
      {/* Responsive Stage with Custom Poster Thumbnail */}
      <div className="w-full bg-[#0E0C0A]">
        <div
          className={`relative bg-[#0E0C0A] overflow-hidden group ${
            aspectRatio === '9:16'
              ? 'aspect-[9/16] max-h-[600px] mx-auto'
              : 'aspect-video w-full'
          }`}
        >
        {(!hasActivated || !activeVideoSrc) && (
          <>
            <SafeImage
              src={resolvedPoster}
              alt={posterAlt}
              loading="lazy"
              sizes="(max-width: 1024px) 100vw, 65vw"
              className={`w-full h-full editorial-photo transition-transform duration-700 group-hover:scale-[1.02] ${
                aspectRatio === '9:16' ? 'object-contain' : 'object-cover'
              }`}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#0E0C0A]/90 via-[#0E0C0A]/35 to-[#0E0C0A]/40"
            />
          </>
        )}

        {hasActivated && activeVideoSrc && isInView && (
          <video
            ref={videoRef}
            src={activeVideoSrc}
            poster={resolvedPoster}
            muted={isMuted}
            playsInline
            preload="none"
            onError={() => {
              if (videoSrc && activeVideoSrc !== videoSrc) {
                pendingFallbackPlayRef.current = true;
                setActiveVideoSrc(videoSrc);
              }
            }}
            onTimeUpdate={() => {
              const vid = videoRef.current;
              if (!vid || !vid.duration) return;
              setCurrentTime(vid.currentTime);
              setProgress((vid.currentTime / vid.duration) * 100);
            }}
            onLoadedMetadata={() => {
              if (videoRef.current) setDuration(videoRef.current.duration);
            }}
            onEnded={() => setIsPlaying(false)}
            onClick={handlePlayToggle}
            className={`w-full h-full cursor-pointer ${
              aspectRatio === '9:16' ? 'object-contain' : 'object-cover'
            }`}
          />
        )}

        {/* Top Bar Labels */}
        <div className="absolute top-3 left-3 right-3 z-20 flex items-center justify-between gap-2 pointer-events-none">
          <span className="inline-flex items-center gap-1.5 bg-[#0E0C0A]/85 border border-[#E6C98B]/35 px-3 py-1.5 rounded-[3px] text-[10px] uppercase tracking-[0.18em] text-[#E6C98B] font-semibold">
            <Film className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{durationLabel || 'Factory Demonstration'}</span>
          </span>
          {!resolvedVideoSrc && (
            <span className="bg-[#0F3B33]/90 border border-[#E6C98B]/35 px-2.5 py-1 rounded-[3px] text-[10px] uppercase tracking-[0.14em] text-[#FBF8F3]">
              Awaiting Client MP4 Upload
            </span>
          )}
        </div>

        {/* Center Play / Process Preview Trigger */}
        {(!hasActivated || !resolvedVideoSrc || !isPlaying) && !storyboardOpen && (
          <div className="absolute inset-0 z-10 flex items-center justify-center p-4">
            <button
              type="button"
              onClick={handlePlayToggle}
              aria-label={
                resolvedVideoSrc
                  ? `Play video: ${title}`
                  : `View manufacturing walkthrough preview: ${title}`
              }
              className="group/play inline-flex items-center gap-3.5 bg-[#0E0C0A]/85 hover:bg-[#B8733B] border border-[#E6C98B]/60 text-[#FBF8F3] px-5 py-3.5 rounded-[4px] shadow-[0_14px_40px_rgba(0,0,0,0.6)] transition-all duration-200 cursor-pointer"
            >
              <span className="w-10 h-10 rounded-full bg-[#E6C98B] text-[#0E0C0A] flex items-center justify-center shrink-0 transition-transform duration-200 group-hover/play:scale-105">
                <Play className="w-4 h-4 fill-current ml-0.5" aria-hidden="true" />
              </span>
              <span className="text-left">
                <span className="block text-[10px] uppercase tracking-[0.2em] text-[#E6C98B] group-hover/play:text-[#FBF8F3]">
                  {resolvedVideoSrc ? 'Lazy-Load & Play' : 'Interactive Process Preview'}
                </span>
                <span className="block font-display text-sm sm:text-base font-medium leading-tight">
                  {title}
                </span>
              </span>
            </button>
          </div>
        )}

        {/* Storyboard Overlay when Video File Is Pending Client Upload */}
        {!resolvedVideoSrc && storyboardOpen && (
          <div className="absolute inset-0 z-20 bg-[#0E0C0A]/94 p-5 sm:p-7 flex flex-col justify-between overflow-y-auto">
            <div>
              <div className="flex items-center justify-between gap-3 mb-3">
                <span className="text-[11px] uppercase tracking-[0.18em] text-[#E6C98B] font-semibold">
                  Manufacturing Video Slot Ready
                </span>
                <button
                  type="button"
                  onClick={() => setStoryboardOpen(false)}
                  className="text-xs uppercase tracking-[0.16em] text-[#F1E8DA] hover:text-[#E6C98B] border border-[#E6C98B]/35 px-3 py-1 rounded-[3px] cursor-pointer"
                >
                  Show Poster
                </button>
              </div>
              <h4 className="font-display text-lg sm:text-2xl font-semibold text-[#FBF8F3] mb-2">
                {title}
              </h4>
              {description && (
                <p className="text-xs sm:text-sm text-[#F1E8DA]/80 leading-relaxed max-w-2xl mb-4">
                  {description}
                </p>
              )}
              {highlights && highlights.length > 0 && (
                <ul className="space-y-2">
                  {highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-[#F1E8DA]/90"
                    >
                      <Check
                        className="w-4 h-4 text-[#E6C98B] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <p className="text-[11px] text-[#8A7F73] pt-3 border-t border-[#E6C98B]/15">
              {recommendedPathNote
                ? `Configured lazy MP4 slot: ${recommendedPathNote} (muted-first playback controls enabled)`
                : 'Compressed MP4 playback controls and lazy-loading active — ready for client factory video file.'}
            </p>
          </div>
        )}

        {/* Active Video Playback Controls */}
        {hasActivated && resolvedVideoSrc && (
          <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-[#0E0C0A] via-[#0E0C0A]/85 to-transparent px-4 py-3 flex items-center gap-3">
            <button
              type="button"
              onClick={handlePlayToggle}
              aria-label={isPlaying ? 'Pause video' : 'Play video'}
              className="w-9 h-9 rounded-[3px] bg-[#B8733B] hover:bg-[#E6C98B] text-[#FBF8F3] hover:text-[#0E0C0A] flex items-center justify-center cursor-pointer shrink-0 transition-colors"
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </button>

            <input
              type="range"
              min={0}
              max={100}
              step={0.5}
              value={progress}
              onChange={handleSeek}
              aria-label="Seek video progress"
              className="flex-1 accent-[#E6C98B] cursor-pointer"
            />

            <span className="text-[10px] sm:text-[11px] text-[#F1E8DA] tabular-nums shrink-0">
              {formatTime(currentTime)} / {formatTime(duration)}
            </span>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={handleMuteToggle}
                aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                className="w-9 h-9 rounded-[3px] border border-[#E6C98B]/35 text-[#FBF8F3] hover:border-[#E6C98B] flex items-center justify-center cursor-pointer shrink-0"
              >
                {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={isMuted ? 0 : volume}
                onChange={handleVolumeChange}
                aria-label="Video volume"
                className="hidden sm:block w-14 accent-[#E6C98B] cursor-pointer"
              />
            </div>

            <button
              type="button"
              onClick={handleFullscreen}
              aria-label="Toggle fullscreen"
              className="w-9 h-9 rounded-[3px] border border-[#E6C98B]/35 text-[#FBF8F3] hover:border-[#E6C98B] flex items-center justify-center cursor-pointer shrink-0"
            >
              <Maximize className="w-4 h-4" />
            </button>
          </div>
        )}
        </div>
      </div>

      {/* Caption & Process Highlights Below Player */}
      <div className={compact ? 'p-4 sm:p-5' : 'p-5 sm:p-6'}>
        {eyebrow && (
          <p className="text-[11px] uppercase tracking-[0.18em] text-[#E6C98B] font-semibold mb-1.5">
            {eyebrow}
          </p>
        )}
        <h3 className="font-display text-lg sm:text-xl font-semibold text-[#FBF8F3]">
          {title}
        </h3>
        {description && !compact && (
          <p className="text-sm text-[#F1E8DA]/80 mt-2 leading-relaxed">{description}</p>
        )}
        {highlights && highlights.length > 0 && (
          <div className="mt-4 pt-3 border-t border-[#E6C98B]/15 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {highlights.map((point) => (
              <div key={point} className="flex items-start gap-2 text-xs text-[#F1E8DA]/85">
                <Check className="w-3.5 h-3.5 text-[#E6C98B] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{point}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
