import { RefObject, useEffect, useState } from 'react';
import { DoorOpen } from 'lucide-react';
import { resolveMediaUrl } from '../utils/mediaUrl';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
  fetchPriority?: 'high' | 'low' | 'auto';
  sizes?: string;
  width?: number;
  height?: number;
  fallbackTitle?: string;
  imgRef?: RefObject<HTMLImageElement | null>;
}

function buildResponsiveSrcSet(src: string): string | undefined {
  const prefix = '/src/assets/images/';
  if (!src.startsWith(prefix) || src.includes('/mobile/')) return undefined;
  const filename = src.slice(prefix.length);
  return `${prefix}mobile/${filename} 800w, ${src} 1376w`;
}

export function SafeImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  fetchPriority = 'auto',
  sizes = '(max-width: 767px) 100vw, 50vw',
  width,
  height,
  fallbackTitle,
  imgRef,
}: SafeImageProps) {
  const primarySrc = resolveMediaUrl(src);
  const [activeSrc, setActiveSrc] = useState(primarySrc);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setActiveSrc(resolveMediaUrl(src));
    setHasError(false);
  }, [src]);

  if (hasError || !activeSrc) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#3B2419] via-[#2B1A12] to-[#1D110C] text-[#E8DCC8] p-6 text-center ${className}`}
      >
        <DoorOpen className="w-10 h-10 text-[#C9A24B] mb-3 opacity-85" strokeWidth={1.5} />
        <span className="font-display text-base text-[#FAF6EF] tracking-wide">
          {fallbackTitle || 'Door World Architectural Collection'}
        </span>
      </div>
    );
  }

  const srcSet = buildResponsiveSrcSet(activeSrc);

  return (
    <img
      ref={imgRef}
      src={activeSrc}
      srcSet={srcSet}
      alt={alt}
      width={width}
      height={height}
      loading={loading}
      decoding="async"
      fetchPriority={fetchPriority}
      sizes={sizes}
      referrerPolicy="no-referrer"
      onError={() => {
        if (activeSrc !== src && src) {
          setActiveSrc(src);
        } else {
          setHasError(true);
        }
      }}
      className={className}
    />
  );
}
