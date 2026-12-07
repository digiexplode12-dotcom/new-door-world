import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';
import { ANNOUNCEMENT_MESSAGES } from '../data/doorWorldData';
import { useMotionCapabilities } from '../hooks/useMotionCapabilities';

interface AnnouncementBarProps {
  visible: boolean;
  onDismiss: () => void;
}

export function AnnouncementBar({ visible, onDismiss }: AnnouncementBarProps) {
  const { prefersReducedMotion } = useMotionCapabilities();
  const [msgIndex, setMsgIndex] = useState(0);

  useEffect(() => {
    if (!visible || prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setMsgIndex((prev) => (prev + 1) % ANNOUNCEMENT_MESSAGES.length);
    }, 3500);
    return () => window.clearInterval(timer);
  }, [visible, prefersReducedMotion]);

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label="Showroom Announcements"
      className="static lg:fixed lg:top-0 lg:inset-x-0 z-[65] h-9 w-full bg-[#B8733B] text-[#FBF8F3] border-b border-[#E6C98B]/30 flex items-center justify-center px-10 overflow-hidden"
    >
      <div className="relative h-6 w-full max-w-2xl flex items-center justify-center overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.p
            key={ANNOUNCEMENT_MESSAGES[msgIndex]}
            initial={prefersReducedMotion ? false : { y: 14, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { y: -14, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="type-eyebrow text-center text-[#FBF8F3] font-semibold whitespace-nowrap"
          >
            {ANNOUNCEMENT_MESSAGES[msgIndex]}
          </motion.p>
        </AnimatePresence>
      </div>

      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss announcement bar"
        className="absolute right-1 sm:right-4 top-1/2 -translate-y-1/2 min-w-[44px] h-9 flex items-center justify-center rounded-[4px] text-[#FBF8F3]/90 hover:text-[#FBF8F3] hover:bg-black/15 transition-colors cursor-pointer"
      >
        <X className="w-3.5 h-3.5" aria-hidden="true" />
      </button>
    </div>
  );
}
