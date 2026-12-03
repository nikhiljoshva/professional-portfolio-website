import { useState } from 'react';
import { motion } from 'motion/react';
import {
  Braces,
  Code2,
  Database,
  FileCode2,
  GitBranch,
  Github,
  Globe,
  Layers,
  Laptop,
  Terminal,
} from 'lucide-react';
import { SKILLS, SkillItem } from '../data/portfolioData';

type CategoryFilter = 'All' | SkillItem['category'];

const CATEGORIES: CategoryFilter[] = ['All', 'Programming', 'Frontend', 'Database', 'Tools'];

function getSkillIcon(name: string) {
  switch (name) {
    case 'C':
      return Terminal;
    case 'Python':
      return Code2;
    case 'HTML':
      return Globe;
    case 'CSS':
      return Layers;
    case 'JavaScript':
      return Braces;
    case 'React':
      return FileCode2;
    case 'MySQL':
      return Database;
    case 'Git':
      return GitBranch;
    case 'GitHub':
      return Github;
    default:
      return Laptop;
  }
}

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All');

  const filteredSkills =
    selectedCategory === 'All'
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === selectedCategory);

  return (
    <section id="skills" className="relative scroll-mt-24 px-4 py-20 sm:px-6 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-xl"
          >
            <p className="text-xs font-semibold tracking-[0.18em] text-violet-400 uppercase">
              Learning &amp; Building With
            </p>
            <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              MY TECH STACK
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              Technologies and developer tools I actively learn, practice with, and apply across my academic and personal projects.
            </p>
          </motion.div>

          {/* Interactive Category Filter Segmented Control */}
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-white/10 bg-[#0D0D14] p-1"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`relative rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active ? 'text-white' : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="skill-filter-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-lg bg-gradient-to-r from-violet-600/80 to-indigo-600/80"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Skill Cards Grid */}
        <motion.div
          layout
          className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5"
        >
          {filteredSkills.map((skill, idx) => {
            const Icon = getSkillIcon(skill.name);
            return (
              <motion.div
                key={skill.name}
                layout
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.04,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ y: -5 }}
                className="glass-surface group relative flex flex-col justify-between overflow-hidden rounded-2xl p-5 transition-all duration-200 hover:border-violet-400/50 hover:shadow-[0_10px_34px_rgba(124,58,237,0.16)]"
              >
                {/* Hover ambient glow inside card */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-12 -right-12 h-28 w-28 rounded-full bg-violet-500/10 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
                />

                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-violet-300 transition-colors group-hover:border-sky-400/40 group-hover:text-sky-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-[11px] font-medium text-zinc-400">
                      {skill.category}
                    </span>
                  </div>

                  <h3 className="font-display mt-4 text-lg font-bold text-white">
                    {skill.name}
                  </h3>
                  <p className="mt-0.5 text-xs font-medium text-violet-300/90">
                    {skill.focusLabel}
                  </p>
                  <p className="mt-2.5 text-xs leading-relaxed text-zinc-400">
                    {skill.description}
                  </p>
                </div>

                {/* Subtle learning progress bar */}
                <div className="mt-5 pt-3">
                  <div className="flex items-center justify-between text-[11px] text-zinc-400">
                    <span>Practice depth</span>
                    <span className="font-mono tabular-nums text-zinc-300">
                      {skill.familiarity}%
                    </span>
                  </div>
                  <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.08]">
                    <motion.div
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.8, delay: 0.1 + idx * 0.03, ease: [0.16, 1, 0.3, 1] }}
                      style={{
                        originX: 0,
                        width: `${skill.familiarity}%`,
                      }}
                      className="h-full rounded-full bg-gradient-to-r from-violet-500 to-sky-400"
                    />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
