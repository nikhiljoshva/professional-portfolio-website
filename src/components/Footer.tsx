import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolioData';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/10 bg-[#050507] px-4 py-12 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          {/* Personal Branding */}
          <div>
            <p className="font-display text-lg font-bold tracking-tight text-white">
              {PROFILE.brandName}
            </p>
            <p className="mt-1 text-xs text-zinc-400">
              {PROFILE.professionalTitle} · {PROFILE.college}
            </p>
          </div>

          {/* Quick Navigation */}
          <nav aria-label="Footer Navigation" className="flex flex-wrap items-center gap-5">
            {[...NAV_LINKS, { id: 'contact', label: 'Contact' }].map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.id);
                }}
                className="text-xs font-medium text-zinc-400 transition-colors hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Social Icons & Back-to-top */}
          <div className="flex items-center gap-3">
            <a
              href={`mailto:${PROFILE.contact.email}`}
              aria-label="Email Nikhil Joshva T."
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-zinc-300 transition-colors hover:border-violet-400/50 hover:text-white"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.contact.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-zinc-300 transition-colors hover:border-violet-400/50 hover:text-white"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-zinc-300 transition-colors hover:border-violet-400/50 hover:text-white"
            >
              <Linkedin className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="ml-2 inline-flex h-10 items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 text-xs font-semibold text-zinc-200 transition-colors hover:border-sky-400/50 hover:text-white"
            >
              <span>Top</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.07] pt-6 text-xs text-zinc-500">
          <p>&copy; 2026 {PROFILE.fullName}. All rights reserved.</p>
          <p>Designed &amp; built with React and Framer Motion.</p>
        </div>
      </div>
    </footer>
  );
}
