import { motion } from 'motion/react';
import { BookOpen, Code2, Compass, GraduationCap, Rocket, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const CARD_ICONS = [Code2, GraduationCap, Rocket, BookOpen];

export function AboutSection() {
  return (
    <section id="about" className="relative scroll-mt-24 px-4 py-20 sm:px-6 lg:py-28">
      <div className="mx-auto max-w-6xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="text-xs font-semibold tracking-[0.18em] text-violet-400 uppercase">
            Profile &amp; Direction
          </p>
          <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            A LITTLE ABOUT ME
          </h2>
        </motion.div>

        {/* Two-Column Layout */}
        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Introduction, Journey, Goal */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-8 lg:col-span-7"
          >
            <p className="text-base leading-relaxed text-zinc-200 sm:text-lg">
              {PROFILE.aboutIntro}
            </p>

            <div className="grid gap-6 border-t border-white/10 pt-8 sm:grid-cols-2">
              <div>
                <div className="flex items-center gap-2 text-sm font-semibold text-white">
                  <Compass className="h-4 w-4 text-violet-400" />
                  <h3>Development Journey</h3>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                  {PROFILE.developmentJourney}
                </p>
              </div>

              <div>
                <div className="flex items-center gap-2 text-sm font-semibold text-white">
                  <Sparkles className="h-4 w-4 text-sky-400" />
                  <h3>Career Goal</h3>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                  {PROFILE.careerGoal}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Interests & Highlights */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between gap-8 lg:col-span-5"
          >
            <div className="glass-surface rounded-2xl p-6 sm:p-7">
              <h3 className="font-display text-lg font-semibold text-white">
                Core Interests
              </h3>
              <p className="mt-1 text-xs text-zinc-400">
                Areas I actively explore and build in
              </p>

              <ul className="mt-5 grid grid-cols-1 gap-y-3 sm:grid-cols-2 sm:gap-x-4">
                {PROFILE.interests.map((interest) => (
                  <li
                    key={interest}
                    className="flex items-center gap-2.5 text-sm text-zinc-200"
                  >
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-violet-400 to-sky-400"
                    />
                    <span>{interest}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>

        {/* 4 Animated Information Cards */}
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PROFILE.highlights.map((item, idx) => {
            const Icon = CARD_ICONS[idx % CARD_ICONS.length];
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ y: -4 }}
                className="glass-surface group rounded-2xl p-6 transition-colors duration-200 hover:border-violet-400/40"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-violet-300 transition-colors group-hover:border-violet-400/40 group-hover:text-sky-300">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-display mt-4 text-base font-semibold text-white">
                  {item.label}
                </h3>
                <p className="mt-1 text-xs text-zinc-400">{item.detail}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
