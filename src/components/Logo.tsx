import { MouseEvent } from 'react';

export const OFFICIAL_LOGO_SRC = '/images/brand/doorsworld-logo.png';
export const OFFICIAL_LOGO_WIDTH = 1121;
export const OFFICIAL_LOGO_HEIGHT = 554;

interface LogoProps {
  variant?: 'dark' | 'light';
  size?: 'nav' | 'footer';
  showTagline?: boolean;
  animateDraw?: boolean;
  className?: string;
  onClick?: (e: MouseEvent<HTMLAnchorElement>) => void;
}

export function Logo({
  variant = 'dark',
  size = 'nav',
  className = '',
  onClick,
}: LogoProps) {
  const imgSizeClass =
    size === 'footer'
      ? 'h-[60px] sm:h-[72px] w-auto'
      : 'h-[38px] sm:h-[42px] lg:h-[46px] xl:h-[50px] w-auto';

  const contrastShadowClass =
    variant === 'dark'
      ? 'drop-shadow-[0_0_1.5px_rgba(251,248,243,0.9)] drop-shadow-[0_0_6px_rgba(251,248,243,0.35)]'
      : '';

  return (
    <a
      href="/"
      onClick={onClick}
      aria-label="DoorsWorld — The Complete Doors Solutions (Home)"
      className={`dw-logo inline-flex items-center shrink-0 min-h-[44px] bg-transparent transition-opacity duration-200 hover:opacity-95 ${className}`}
    >
      <img
        src={OFFICIAL_LOGO_SRC}
        alt="DoorsWorld — The Complete Doors Solutions"
        width={OFFICIAL_LOGO_WIDTH}
        height={OFFICIAL_LOGO_HEIGHT}
        decoding="async"
        className={`${imgSizeClass} ${contrastShadowClass} object-contain select-none transition-transform duration-300 lg:hover:scale-[1.02]`}
      />
    </a>
  );
}

