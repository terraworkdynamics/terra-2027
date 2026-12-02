'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

const MAX_MS = 8000;

/** Full-screen intro video shown on first load, then fades out. */
export default function Preloader() {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const finish = useCallback(() => {
    setFading(true);
    window.setTimeout(() => setVisible(false), 600);
  }, []);

  useEffect(() => {
    if (!visible) return;
    const previous = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    const timer = window.setTimeout(finish, MAX_MS);
    videoRef.current?.play().catch(() => finish());
    return () => {
      window.clearTimeout(timer);
      document.documentElement.style.overflow = previous;
    };
  }, [visible, finish]);

  if (!visible) return null;

  return (
    <div
      aria-hidden
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black transition-opacity duration-500"
      style={{ opacity: fading ? 0 : 1, pointerEvents: fading ? 'none' : 'auto' }}
    >
      <video
        ref={videoRef}
        src="/intro.mp4"
        autoPlay
        muted
        playsInline
        preload="auto"
        onEnded={finish}
        onError={finish}
        className="h-full w-full object-contain"
      />
      <button
        type="button"
        onClick={finish}
        className="absolute bottom-6 right-6 rounded-full border border-white/30 bg-black/50 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white/80"
      >
        Skip
      </button>
    </div>
  );
}
