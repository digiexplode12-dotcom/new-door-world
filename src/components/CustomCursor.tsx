import { useEffect, useRef } from 'react';
import { useMotionCapabilities } from '../hooks/useMotionCapabilities';

type CursorMode = 'default' | 'grow' | 'view' | 'explore';

export function CustomCursor() {
  const { prefersReducedMotion, isDesktopPointer, isTouchDevice } = useMotionCapabilities();
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (prefersReducedMotion || !isDesktopPointer || isTouchDevice) return;

    const ring = ringRef.current;
    const dot = dotRef.current;
    const label = labelRef.current;
    if (!ring || !dot || !label) return;

    let visible = false;
    let touchDetected = false;
    let targetX = -120;
    let targetY = -120;
    let currentX = -120;
    let currentY = -120;
    let currentScale = 1;
    let targetScale = 1;
    let mode: CursorMode = 'default';
    let rafId = 0;

    const applyMode = (nextMode: CursorMode) => {
      if (mode === nextMode) return;
      mode = nextMode;

      const isLabeled = nextMode === 'view' || nextMode === 'explore';
      targetScale = isLabeled ? 2.25 : nextMode === 'grow' ? 1.45 : 1;

      if (isLabeled) {
        ring.style.backgroundColor = 'rgba(230, 201, 139, 0.94)';
        ring.style.borderColor = 'rgba(230, 201, 139, 0.95)';
        label.textContent = nextMode === 'view' ? 'VIEW' : 'EXPLORE';
        label.style.opacity = '1';
        dot.style.opacity = '0';
      } else if (nextMode === 'grow') {
        ring.style.backgroundColor = 'rgba(230, 201, 139, 0.14)';
        ring.style.borderColor = 'rgba(230, 201, 139, 0.95)';
        label.style.opacity = '0';
        dot.style.opacity = '0.55';
      } else {
        ring.style.backgroundColor = 'rgba(0, 0, 0, 0)';
        ring.style.borderColor = 'rgba(230, 201, 139, 0.65)';
        label.style.opacity = '0';
        dot.style.opacity = '1';
      }
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.22;
      currentY += (targetY - currentY) * 0.22;
      currentScale += (targetScale - currentScale) * 0.2;

      ring.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%) scale(${currentScale.toFixed(3)})`;
      dot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%)`;

      const settled =
        Math.abs(targetX - currentX) < 0.15 &&
        Math.abs(targetY - currentY) < 0.15 &&
        Math.abs(targetScale - currentScale) < 0.01;

      if (!settled) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const scheduleTick = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handleMove = (e: MouseEvent) => {
      if (touchDetected) return;
      if (e.clientX <= 0 && e.clientY <= 0) return;

      targetX = e.clientX;
      targetY = e.clientY;

      if (!visible) {
        visible = true;
        currentX = e.clientX;
        currentY = e.clientY;
        ring.style.opacity = '1';
        dot.style.opacity = '1';
      }

      const target = e.target as HTMLElement | null;
      const cursorZone = target?.closest('[data-cursor]') as HTMLElement | null;
      const zoneType = cursorZone?.dataset.cursor;

      if (zoneType === 'view') {
        applyMode('view');
      } else if (zoneType === 'explore') {
        applyMode('explore');
      } else if (target?.closest('a, button, input, select, textarea, [data-cursor="grow"]')) {
        applyMode('grow');
      } else {
        applyMode('default');
      }

      scheduleTick();
    };

    const handleLeave = () => {
      visible = false;
      ring.style.opacity = '0';
      dot.style.opacity = '0';
    };

    const handleTouch = () => {
      touchDetected = true;
      visible = false;
      ring.style.opacity = '0';
      dot.style.opacity = '0';
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    window.addEventListener('touchstart', handleTouch, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      window.removeEventListener('touchstart', handleTouch);
    };
  }, [prefersReducedMotion, isDesktopPointer, isTouchDevice]);

  if (prefersReducedMotion || !isDesktopPointer || isTouchDevice) {
    return null;
  }

  return (
    <div aria-hidden="true" className="fixed inset-0 z-[110] pointer-events-none">
      <div
        ref={ringRef}
        style={{ opacity: 0 }}
        className="fixed top-0 left-0 w-8 h-8 rounded-full border-[1.5px] border-[#E6C98B]/65 flex items-center justify-center transition-[opacity,background-color,border-color] duration-150 pointer-events-none"
      >
        <span
          ref={labelRef}
          style={{ opacity: 0 }}
          className="text-[4.5px] font-semibold tracking-[0.22em] uppercase text-[#0E0C0A] transition-opacity duration-150"
        />
      </div>

      <div
        ref={dotRef}
        style={{ opacity: 0 }}
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-[#E6C98B] transition-opacity duration-150 pointer-events-none"
      />
    </div>
  );
}
