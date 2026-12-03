import { useEffect, useRef, useState } from 'react';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';
import { ArrowUpRight, Check, ExternalLink, FolderKanban, Github, Layers, X } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/portfolioData';

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  onSelect: (project: ProjectItem) => void;
}

function ProjectCard({ project, index, onSelect }: ProjectCardProps) {
  const cardRef = useRef<HTMLElement | null>(null);
  const [imgError, setImgError] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 220, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 220, damping: 24 });

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [4, -4]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-4, 4]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(xPct);
    mouseY.set(yPct);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.article
      ref={cardRef}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      style={
        prefersReducedMotion
          ? undefined
          : {
              rotateX,
              rotateY,
              transformPerspective: 1100,
            }
      }
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="glass-surface group grid overflow-hidden rounded-2xl transition-colors duration-300 hover:border-violet-400/45 lg:grid-cols-12"
    >
      {/* Large Project Preview Image */}
      <div
        className={`relative overflow-hidden bg-[#0C0C12] lg:col-span-6 ${
          index % 2 === 1 ? 'lg:order-2' : ''
        }`}
      >
        <button
          type="button"
          onClick={() => onSelect(project)}
          aria-label={`Open details for ${project.title}`}
          className="relative block aspect-[4/3] h-full w-full overflow-hidden text-left"
        >
          {!imgError ? (
            <img
              src={project.image}
              alt={project.imageAlt}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#141422] via-[#0B0B11] to-[#0E1628] p-8 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-violet-500/30 bg-violet-500/10">
                <FolderKanban className="h-7 w-7 text-violet-300" />
              </div>
              <p className="font-display mt-4 text-lg font-semibold text-white">
                {project.title}
              </p>
              <p className="mt-1 text-xs text-zinc-400">{project.category}</p>
            </div>
          )}

          {/* Subtle gradient scrim */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050507]/70 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-40"
          />

          <span className="absolute right-4 bottom-4 inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#050507]/75 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md transition-transform duration-200 group-hover:translate-y-[-2px]">
            <span>Inspect Project</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-sky-300" />
          </span>
        </button>
      </div>

      {/* Project Content */}
      <div
        className={`flex flex-col justify-between p-6 sm:p-8 lg:col-span-6 lg:p-10 ${
          index % 2 === 1 ? 'lg:order-1' : ''
        }`}
      >
        <div>
          {/* Clean Unboxed Metadata */}
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-zinc-400">
            <span className="font-mono tabular-nums text-violet-300">
              {project.index}
            </span>
            <span aria-hidden="true">·</span>
            <span className="text-sky-300">{project.category}</span>
          </div>

          <h3 className="font-display mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {project.title}
          </h3>

          <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
            {project.description}
          </p>

          {/* Features */}
          <ul className="mt-5 space-y-2 border-t border-white/10 pt-5">
            {project.features.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-2.5 text-xs leading-relaxed text-zinc-400 sm:text-sm"
              >
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-violet-400" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Unboxed Tech List & Action Buttons */}
        <div className="mt-7 border-t border-white/10 pt-5">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-zinc-400">
            <Layers className="h-3.5 w-3.5 text-sky-400" />
            {project.technologies.map((tech, techIdx) => (
              <span key={tech} className="inline-flex items-center gap-2.5">
                <span className="text-zinc-200">{tech}</span>
                {techIdx < project.technologies.length - 1 && (
                  <span aria-hidden="true" className="text-zinc-600">
                    /
                  </span>
                )}
              </span>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onSelect(project)}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-4 py-2 text-xs font-semibold text-white transition-all hover:from-violet-500 hover:to-sky-500 whitespace-nowrap shrink-0"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>Live Demo</span>
            </button>

            <button
              type="button"
              onClick={() => onSelect(project)}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-zinc-200 transition-colors hover:border-violet-400/50 hover:bg-white/10 hover:text-white whitespace-nowrap shrink-0"
            >
              <Github className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <section
      id="projects"
      className="relative scroll-mt-24 border-t border-white/[0.06] bg-[#09090E]/75 px-4 py-20 sm:px-6 lg:py-28"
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
            Selected Works
          </p>
          <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            THINGS I&apos;VE BUILT
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            Practical web projects crafted to strengthen my frontend architecture, problem-solving, and user interface skills.
          </p>
        </motion.div>

        <div className="mt-12 space-y-8">
          {PROJECTS.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={idx}
              onSelect={setSelectedProject}
            />
          ))}
        </div>
      </div>

      {/* Project Lightbox / Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            key="project-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              key="project-modal-panel"
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="glass-surface-elevated relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl p-6 shadow-2xl sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project preview"
                className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-zinc-300 transition-colors hover:bg-white/15 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-2 text-xs font-medium text-zinc-400">
                <span className="font-mono tabular-nums text-violet-300">
                  {selectedProject.index}
                </span>
                <span aria-hidden="true">·</span>
                <span className="text-sky-300">{selectedProject.category}</span>
              </div>

              <h3
                id="project-modal-title"
                className="font-display mt-2 pr-10 text-2xl font-bold text-white sm:text-3xl"
              >
                {selectedProject.title}
              </h3>

              <div className="mt-5 overflow-hidden rounded-xl border border-white/10 bg-[#0A0A10]">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.imageAlt}
                  referrerPolicy="no-referrer"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>

              <p className="mt-6 text-sm leading-relaxed text-zinc-200 sm:text-base">
                {selectedProject.description}
              </p>

              <div className="mt-6 grid gap-6 border-t border-white/10 pt-6 sm:grid-cols-2">
                <div>
                  <h4 className="text-xs font-semibold tracking-wider text-zinc-400 uppercase">
                    Key Features
                  </h4>
                  <ul className="mt-3 space-y-2">
                    {selectedProject.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2 text-sm text-zinc-300">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-violet-400" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-semibold tracking-wider text-zinc-400 uppercase">
                    Technologies Used
                  </h4>
                  <p className="mt-3 text-sm text-zinc-200">
                    {selectedProject.technologies.join(' · ')}
                  </p>

                  <div className="mt-5 rounded-xl border border-violet-500/25 bg-violet-500/10 p-4 text-xs leading-relaxed text-zinc-300">
                    Placeholder repository and live deployment URLs are configured in{' '}
                    <span className="font-mono text-violet-200">portfolioData.ts</span>. Connect
                    your GitHub repository and deployment link when ready.
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-white/10 pt-5">
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-zinc-200 transition-colors hover:border-violet-400/50 hover:text-white"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>Open GitHub Placeholder</span>
                </a>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="inline-flex min-h-[42px] items-center rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-5 py-2 text-xs font-semibold text-white transition-all hover:from-violet-500 hover:to-sky-500"
                >
                  Close Preview
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
