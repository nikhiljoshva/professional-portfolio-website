import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';

interface LoadingScreenProps {
  onComplete: () => void;
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      setProgress(100);
      const quickTimer = window.setTimeout(() => {
        setVisible(false);
        onComplete();
      }, 300);
      return () => window.clearTimeout(quickTimer);
    }

    const duration = 1350;
    const start = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(1, elapsed / duration);
      // Smooth easeOutQuart curve
      const eased = 1 - Math.pow(1 - ratio, 4);
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        window.setTimeout(() => {
          setVisible(false);
          onComplete();
        }, 220);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [onComplete, prefersReducedMotion]);

  const handleSkip = () => {
    setVisible(false);
    onComplete();
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -24, filter: 'blur(8px)' }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050507] px-6"
          role="status"
          aria-label="Loading portfolio"
        >
          {/* Ambient radial glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-[380px] w-[380px] rounded-full bg-gradient-to-tr from-violet-600/20 via-indigo-600/15 to-sky-500/20 blur-3xl"
          />

          <div className="relative flex flex-col items-center">
            {/* Animated monogram container */}
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex h-28 w-28 items-center justify-center"
            >
              <svg
                viewBox="0 0 120 120"
                className="absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="loader-ring" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#8B5CF6" />
                    <stop offset="100%" stopColor="#38BDF8" />
                  </linearGradient>
                </defs>
                <circle
                  cx="60"
                  cy="60"
                  r="54"
                  fill="none"
                  stroke="rgba(255,255,255,0.08)"
                  strokeWidth="1.5"
                />
                <motion.circle
                  cx="60"
                  cy="60"
                  r="54"
                  fill="none"
                  stroke="url(#loader-ring)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeDasharray={339.29}
                  initial={{ strokeDashoffset: 339.29 }}
                  animate={{ strokeDashoffset: 339.29 * (1 - progress / 100) }}
                  transition={{ duration: 0.1, ease: 'linear' }}
                  transform="rotate(-90 60 60)"
                />
              </svg>

              <motion.span
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.12, duration: 0.45 }}
                className="font-display bg-gradient-to-br from-white via-violet-200 to-sky-300 bg-clip-text text-5xl font-bold tracking-tight text-transparent"
              >
                N
              </motion.span>
            </motion.div>

            {/* Name reveal */}
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.45 }}
              className="mt-6 text-sm font-medium tracking-[0.22em] text-zinc-300 uppercase"
            >
              Nikhil Joshva T.
            </motion.p>

            {/* Progress bar */}
            <div className="mt-6 w-56 sm:w-64">
              <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/10">
                <motion.div
                  className="h-full bg-gradient-to-r from-violet-500 via-indigo-400 to-sky-400"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="mt-2.5 flex items-center justify-between text-xs text-zinc-400">
                <span>Portfolio Experience</span>
                <span className="font-mono tabular-nums text-zinc-300">{progress}%</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleSkip}
              className="mt-8 rounded-lg px-4 py-2 text-xs font-medium text-zinc-400 transition-colors hover:text-white"
            >
              Skip intro
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
