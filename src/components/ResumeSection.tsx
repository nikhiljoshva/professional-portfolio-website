import { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Download, Eye, FileText, Printer, X } from 'lucide-react';
import { PROFILE, PROJECTS, SKILLS } from '../data/portfolioData';
import { MagneticButton } from './MagneticButton';

interface ResumeSectionProps {
  modalOpen: boolean;
  onOpenModal: () => void;
  onCloseModal: () => void;
}

export function ResumeSection({
  modalOpen,
  onOpenModal,
  onCloseModal,
}: ResumeSectionProps) {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && modalOpen) onCloseModal();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [modalOpen, onCloseModal]);

  const handleDownloadResume = () => {
    if (PROFILE.contact.resumePdfUrl) {
      const link = document.createElement('a');
      link.href = PROFILE.contact.resumePdfUrl;
      link.download = 'Nikhil_Joshva_T_Resume.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      return;
    }

    // Generate a clean printable HTML resume summary until a custom PDF is attached
    const resumeContent = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>${PROFILE.fullName} — Resume Summary</title>
<style>
  body { font-family: system-ui, -apple-system, sans-serif; color: #111827; max-width: 780px; margin: 40px auto; padding: 0 24px; line-height: 1.55; }
  h1 { margin: 0; font-size: 28px; }
  h2 { font-size: 14px; text-transform: uppercase; letter-spacing: 0.08em; color: #4f46e5; border-bottom: 1px solid #e5e7eb; padding-bottom: 6px; margin-top: 28px; }
  p.sub { margin: 4px 0 0; color: #4b5563; }
  ul { padding-left: 18px; }
</style>
</head>
<body>
  <h1>${PROFILE.fullName}</h1>
  <p class="sub">${PROFILE.professionalTitle} · ${PROFILE.college} · Expected Graduation ${PROFILE.expectedGraduation}</p>
  <h2>About</h2>
  <p>${PROFILE.aboutIntro}</p>
  <h2>Education</h2>
  <p><strong>${PROFILE.degreeFull}</strong> — ${PROFILE.department}<br />${PROFILE.college} (Expected Graduation: ${PROFILE.expectedGraduation})</p>
  <h2>Technical Skills</h2>
  <p>${SKILLS.map((s) => s.name).join(' · ')}</p>
  <h2>Projects</h2>
  <ul>
    ${PROJECTS.map((p) => `<li><strong>${p.title}</strong> (${p.category}): ${p.description}</li>`).join('')}
  </ul>
</body>
</html>`;

    const blob = new Blob([resumeContent], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Nikhil_Joshva_T_Resume_Template.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <section id="resume" className="relative scroll-mt-24 px-4 py-20 sm:px-6 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left: Heading, Copy & Actions */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <p className="text-xs font-semibold tracking-[0.18em] text-violet-400 uppercase">
              Curriculum Vitae
            </p>
            <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              MY RESUME
            </h2>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-zinc-300">
              Interested in learning more about my education, technical skills and projects? Explore my resume.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <MagneticButton
                onClick={handleDownloadResume}
                className="inline-flex min-h-[46px] items-center gap-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-[0_0_28px_rgba(124,58,237,0.34)] transition-all hover:from-violet-500 hover:to-sky-500 whitespace-nowrap shrink-0"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume</span>
              </MagneticButton>

              <MagneticButton
                onClick={onOpenModal}
                className="inline-flex min-h-[46px] items-center gap-2.5 rounded-xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-zinc-100 transition-colors hover:border-violet-400/50 hover:bg-white/10 whitespace-nowrap shrink-0"
              >
                <Eye className="h-4 w-4 text-sky-300" />
                <span>View Resume</span>
              </MagneticButton>
            </div>

            <p className="mt-5 text-xs leading-relaxed text-zinc-400">
              Ready to link a custom PDF: place your file in{' '}
              <span className="font-mono text-zinc-300">public/</span> and update{' '}
              <span className="font-mono text-zinc-300">resumePdfUrl</span> in{' '}
              <span className="font-mono text-zinc-300">portfolioData.ts</span>.
            </p>
          </motion.div>

          {/* Right: Attractive Document-Style Visual */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative mx-auto max-w-lg">
              <div
                aria-hidden="true"
                className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-violet-600/20 via-indigo-500/15 to-sky-500/20 blur-xl"
              />

              <button
                type="button"
                onClick={onOpenModal}
                aria-label="Open full resume preview"
                className="glass-surface-elevated group relative block w-full rounded-2xl p-6 text-left transition-all duration-300 hover:border-violet-400/50 sm:p-8"
              >
                <div className="flex items-start justify-between border-b border-white/10 pb-5">
                  <div>
                    <h3 className="font-display text-xl font-bold text-white">
                      {PROFILE.fullName}
                    </h3>
                    <p className="mt-1 text-xs text-violet-300">
                      {PROFILE.professionalTitle}
                    </p>
                  </div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-sky-300 transition-transform duration-300 group-hover:scale-105">
                    <FileText className="h-5 w-5" />
                  </div>
                </div>

                <div className="mt-5 space-y-5 text-xs">
                  <div>
                    <p className="font-semibold tracking-wider text-zinc-400 uppercase">
                      Education
                    </p>
                    <p className="mt-1.5 font-medium text-zinc-200">
                      {PROFILE.degreeFull} · {PROFILE.department}
                    </p>
                    <p className="mt-0.5 text-zinc-400">
                      {PROFILE.college} · Expected Graduation {PROFILE.expectedGraduation}
                    </p>
                  </div>

                  <div>
                    <p className="font-semibold tracking-wider text-zinc-400 uppercase">
                      Technical Skills
                    </p>
                    <p className="mt-1.5 leading-relaxed text-zinc-300">
                      {SKILLS.map((s) => s.name).join(' · ')}
                    </p>
                  </div>

                  <div>
                    <p className="font-semibold tracking-wider text-zinc-400 uppercase">
                      Projects
                    </p>
                    <ul className="mt-1.5 space-y-1 text-zinc-300">
                      {PROJECTS.map((project) => (
                        <li key={project.id}>
                          <span className="font-medium text-white">{project.title}</span> —{' '}
                          {project.category}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-xs font-medium text-sky-300">
                  <span>Click to preview full document</span>
                  <Eye className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </div>
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Interactive Resume Preview Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            key="resume-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onCloseModal}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-labelledby="resume-modal-title"
          >
            <motion.div
              key="resume-modal-panel"
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="glass-surface-elevated relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl p-6 shadow-2xl sm:p-10"
            >
              <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-6">
                <div>
                  <h3 id="resume-modal-title" className="font-display text-2xl font-bold text-white">
                    {PROFILE.fullName}
                  </h3>
                  <p className="mt-1 text-sm text-violet-300">
                    {PROFILE.professionalTitle}
                  </p>
                  <p className="mt-1 text-xs text-zinc-400">
                    {PROFILE.contact.email} · {PROFILE.contact.githubHandle}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={onCloseModal}
                  aria-label="Close resume preview"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-zinc-300 transition-colors hover:bg-white/15 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-6 space-y-7 text-sm">
                <div>
                  <h4 className="text-xs font-semibold tracking-wider text-sky-300 uppercase">
                    Summary
                  </h4>
                  <p className="mt-2 leading-relaxed text-zinc-300">{PROFILE.aboutIntro}</p>
                </div>

                <div>
                  <h4 className="text-xs font-semibold tracking-wider text-sky-300 uppercase">
                    Education
                  </h4>
                  <div className="mt-2 flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-semibold text-white">
                      {PROFILE.degreeFull} — {PROFILE.department}
                    </p>
                    <span className="font-mono text-xs tabular-nums text-zinc-400">
                      Expected Graduation: {PROFILE.expectedGraduation}
                    </span>
                  </div>
                  <p className="mt-0.5 text-zinc-400">{PROFILE.college}</p>
                </div>

                <div>
                  <h4 className="text-xs font-semibold tracking-wider text-sky-300 uppercase">
                    Technical Stack
                  </h4>
                  <p className="mt-2 leading-relaxed text-zinc-300">
                    {SKILLS.map((skill) => skill.name).join(' · ')}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-semibold tracking-wider text-sky-300 uppercase">
                    Projects
                  </h4>
                  <div className="mt-3 space-y-4">
                    {PROJECTS.map((project) => (
                      <div key={project.id} className="border-b border-white/10 pb-4 last:border-b-0">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <p className="font-semibold text-white">{project.title}</p>
                          <span className="text-xs text-zinc-400">{project.category}</span>
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-zinc-300">
                          {project.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-end gap-3 border-t border-white/10 pt-5">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-zinc-200 transition-colors hover:border-violet-400/50 hover:text-white"
                >
                  <Printer className="h-3.5 w-3.5" />
                  <span>Print / Save PDF</span>
                </button>

                <button
                  type="button"
                  onClick={handleDownloadResume}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-5 py-2 text-xs font-semibold text-white transition-all hover:from-violet-500 hover:to-sky-500"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download Resume</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
