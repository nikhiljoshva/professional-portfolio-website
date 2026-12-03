import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { ArrowDown, ArrowRight, Download, User } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { MagneticButton } from './MagneticButton';

interface HeroSectionProps {
  ready: boolean;
  onDownloadResume: () => void;
}

export function HeroSection({ ready, onDownloadResume }: HeroSectionProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [imgError, setImgError] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const { scrollY } = useScroll();
  const imageParallax = useTransform(scrollY, [0, 600], [0, prefersReducedMotion ? 0 : 48]);
  const textParallax = useTransform(scrollY, [0, 600], [0, prefersReducedMotion ? 0 : -24]);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.heroRoles.length);
    }, 2800);
    return () => window.clearInterval(interval);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col justify-center px-4 pt-28 pb-16 sm:px-6 lg:pt-32 lg:pb-20"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left Column: Staggered Editorial Typographic Hierarchy */}
        <motion.div
          style={{ y: textParallax }}
          className="flex flex-col items-start lg:col-span-7"
        >
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="text-sm font-medium tracking-wide text-violet-300"
          >
            {PROFILE.professionalTitle} <span className="mx-1.5 text-zinc-500">·</span>{' '}
            <span className="text-sky-300">{PROFILE.roleLabel}</span>
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            transition={{ duration: 0.65, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="font-display mt-4 max-w-2xl text-4xl leading-[1.06] font-bold tracking-tight text-white sm:text-5xl lg:text-[3.75rem]"
          >
            HEY, I&apos;M{' '}
            <span className="bg-gradient-to-r from-violet-400 via-indigo-300 to-sky-400 bg-clip-text text-transparent">
              NIKHIL
            </span>{' '}
            Joshva T.
          </motion.h1>

          {/* Animated Role Switcher */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{ duration: 0.55, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 flex h-9 items-center overflow-hidden"
            aria-live="polite"
          >
            <AnimatePresence mode="wait">
              <motion.span
                key={PROFILE.heroRoles[roleIndex]}
                initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -14 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="font-display text-xl font-semibold text-zinc-200 sm:text-2xl"
              >
                {PROFILE.heroRoles[roleIndex]}
              </motion.span>
            </AnimatePresence>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{ duration: 0.6, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg"
          >
            {PROFILE.heroDescription}
          </motion.p>

          {/* Unboxed key academic identifiers */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.55, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-zinc-400 sm:text-sm"
          >
            <span>{PROFILE.degreeFull}</span>
            <span aria-hidden="true" className="text-zinc-600">
              ·
            </span>
            <span>{PROFILE.college}</span>
            <span aria-hidden="true" className="text-zinc-600">
              ·
            </span>
            <span className="font-mono tabular-nums text-zinc-300">
              Class of {PROFILE.expectedGraduation}
            </span>
          </motion.div>

          {/* Primary & Secondary Magnetic CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <MagneticButton
              onClick={() => scrollToSection('projects')}
              className="group inline-flex min-h-[46px] items-center gap-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-[0_0_32px_rgba(124,58,237,0.38)] transition-all hover:from-violet-500 hover:to-sky-500 whitespace-nowrap shrink-0"
            >
              <span>Explore My Projects</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </MagneticButton>

            <MagneticButton
              onClick={onDownloadResume}
              className="inline-flex min-h-[46px] items-center gap-2.5 rounded-xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-zinc-100 backdrop-blur-md transition-colors hover:border-violet-400/50 hover:bg-white/10 whitespace-nowrap shrink-0"
            >
              <Download className="h-4 w-4 text-sky-300" />
              <span>Download Resume</span>
            </MagneticButton>
          </motion.div>
        </motion.div>

        {/* Right Column: Stylish Framed Profile Image Container */}
        <motion.div
          style={{ y: imageParallax }}
          initial={{ opacity: 0, scale: 0.94 }}
          animate={ready ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.94 }}
          transition={{ duration: 0.75, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none"
        >
          {/* Animated violet & blue backlight */}
          <div
            aria-hidden="true"
            className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-violet-600/30 via-indigo-500/20 to-sky-500/30 opacity-80 blur-2xl"
          />

          <div className="glass-surface-elevated relative overflow-hidden rounded-2xl p-2.5 shadow-2xl">
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-[#0D0D14]">
              {!imgError ? (
                <img
                  src={PROFILE.heroImage}
                  alt="Nikhil Joshva T. — Computer Science Engineering Student portrait"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#131320] via-[#0B0B12] to-[#111827] p-8 text-center">
                  <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-violet-500/30 bg-violet-500/10">
                    <User className="h-9 w-9 text-violet-300" />
                  </div>
                  <p className="font-display mt-5 text-lg font-semibold text-white">
                    {PROFILE.fullName}
                  </p>
                  <p className="mt-1 text-xs text-zinc-400">{PROFILE.department}</p>
                </div>
              )}

              {/* Subtle bottom gradient scrim for legible caption */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#050507]/90 via-[#050507]/45 to-transparent"
              />

              <div className="absolute right-4 bottom-4 left-4 flex items-end justify-between gap-4">
                <div>
                  <p className="font-display text-sm font-semibold text-white">
                    {PROFILE.fullName}
                  </p>
                  <p className="text-xs text-zinc-300">CS (AI &amp; ML) · {PROFILE.college}</p>
                </div>
                <span className="font-mono text-xs tabular-nums text-sky-300">
                  {PROFILE.expectedGraduation}
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll-down Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : { opacity: 0 }}
        transition={{ delay: 0.75, duration: 0.5 }}
        className="mt-14 flex justify-center lg:mt-10"
      >
        <button
          type="button"
          onClick={() => scrollToSection('about')}
          aria-label="Scroll to About section"
          className="group flex flex-col items-center gap-2 rounded-xl px-4 py-2 text-xs font-medium text-zinc-400 transition-colors hover:text-white"
        >
          <span>Scroll to explore</span>
          <motion.span
            animate={prefersReducedMotion ? undefined : { y: [0, 5, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-violet-300 transition-colors group-hover:border-violet-400/50"
          >
            <ArrowDown className="h-3.5 w-3.5" />
          </motion.span>
        </button>
      </motion.div>
    </section>
  );
}
