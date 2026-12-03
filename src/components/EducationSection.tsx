import { motion } from 'motion/react';
import { Building2, Calendar, Cpu, GraduationCap } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function EducationSection() {
  return (
    <section
      id="education"
      className="relative scroll-mt-24 border-y border-white/[0.06] bg-[#0A0A0F]/80 px-4 py-20 sm:px-6 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="text-xs font-semibold tracking-[0.18em] text-sky-400 uppercase">
            Academic Background
          </p>
          <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            MY EDUCATION
          </h2>
        </motion.div>

        {/* Animated Education Timeline */}
        <div className="relative mt-12 pl-6 sm:pl-10">
          {/* Vertical animated timeline rail */}
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            style={{ originY: 0 }}
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-2 w-[2px] bg-gradient-to-b from-violet-500 via-indigo-500/60 to-sky-500/20 sm:left-3"
          />

          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            {/* Timeline Node */}
            <span
              aria-hidden="true"
              className="absolute top-6 -left-[22px] flex h-4 w-4 items-center justify-center rounded-full border-2 border-violet-400 bg-[#050507] shadow-[0_0_16px_rgba(139,92,246,0.7)] sm:-left-[34px]"
            />

            <div className="glass-surface-elevated rounded-2xl p-6 transition-all duration-300 hover:border-violet-400/45 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 text-xs font-medium text-sky-300">
                    <GraduationCap className="h-4 w-4" />
                    <span>Undergraduate Engineering Program</span>
                  </div>
                  <h3 className="font-display mt-2 text-xl font-bold text-white sm:text-2xl">
                    {PROFILE.degreeFull}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-violet-300">
                    Department of {PROFILE.department}
                  </p>
                </div>

                <div className="flex items-center gap-2 text-sm text-zinc-300">
                  <Calendar className="h-4 w-4 text-violet-400" />
                  <span className="font-mono tabular-nums">
                    Expected Graduation: {PROFILE.expectedGraduation}
                  </span>
                </div>
              </div>

              {/* Clean structured details row */}
              <div className="mt-6 grid gap-4 border-t border-white/10 pt-6 sm:grid-cols-3">
                <div className="flex items-start gap-3">
                  <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-zinc-400" />
                  <div>
                    <p className="text-xs text-zinc-400">University</p>
                    <p className="mt-0.5 text-sm font-semibold text-white">
                      {PROFILE.college}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Cpu className="mt-0.5 h-4 w-4 shrink-0 text-zinc-400" />
                  <div>
                    <p className="text-xs text-zinc-400">Specialization</p>
                    <p className="mt-0.5 text-sm font-semibold text-white">
                      Computer Science (AI &amp; ML)
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-zinc-400" />
                  <div>
                    <p className="text-xs text-zinc-400">Degree Track</p>
                    <p className="mt-0.5 text-sm font-semibold text-white">
                      {PROFILE.degreeShort}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
