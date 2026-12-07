import { useEffect, useState } from 'react';

export interface MotionCapabilities {
  prefersReducedMotion: boolean;
  isDesktopPointer: boolean;
  isTouchDevice: boolean;
}

export function useMotionCapabilities(): MotionCapabilities {
  const [capabilities, setCapabilities] = useState<MotionCapabilities>({
    prefersReducedMotion: false,
    isDesktopPointer: false,
    isTouchDevice: true,
  });

  useEffect(() => {
    const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');

    const update = () => {
      const desktopPointer = pointerQuery.matches && window.innerWidth >= 1024;
      const hasTouch = !pointerQuery.matches || navigator.maxTouchPoints > 0 || window.innerWidth < 1024;
      setCapabilities({
        prefersReducedMotion: reducedQuery.matches,
        isDesktopPointer: desktopPointer,
        isTouchDevice: hasTouch,
      });
    };

    update();
    reducedQuery.addEventListener('change', update);
    pointerQuery.addEventListener('change', update);
    window.addEventListener('resize', update);

    return () => {
      reducedQuery.removeEventListener('change', update);
      pointerQuery.removeEventListener('change', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return capabilities;
}
