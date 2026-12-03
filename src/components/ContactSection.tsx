import { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Copy, Github, Info, Linkedin, Mail, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { MagneticButton } from './MagneticButton';

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [preparedDraft, setPreparedDraft] = useState<{
    name: string;
    email: string;
    message: string;
  } | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = async (value: string, key: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      // Clipboard API fallback ignored silently
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please fill in your name, email address, and message before continuing.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    // Do not pretend a message was delivered via server when no backend is connected
    setPreparedDraft({
      name: name.trim(),
      email: email.trim(),
      message: message.trim(),
    });
  };

  const mailtoHref = preparedDraft
    ? `mailto:${PROFILE.contact.email}?subject=${encodeURIComponent(
        `Portfolio Inquiry from ${preparedDraft.name}`
      )}&body=${encodeURIComponent(
        `From: ${preparedDraft.name} (${preparedDraft.email})\n\n${preparedDraft.message}`
      )}`
    : `mailto:${PROFILE.contact.email}`;

  return (
    <section
      id="contact"
      className="relative scroll-mt-24 border-t border-white/[0.06] bg-[#09090E]/80 px-4 py-20 sm:px-6 lg:py-28"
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
            Get In Touch
          </p>
          <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            LET&apos;S CONNECT
          </h2>
          <p className="mt-4 text-base leading-relaxed text-zinc-300">
            Have an idea, project or opportunity? I&apos;d love to connect and learn something new.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          {/* Left Column: Direct Channels (Placeholders ready to update) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-4 lg:col-span-5"
          >
            {/* Email Card */}
            <div className="glass-surface flex items-center justify-between gap-4 rounded-2xl p-5 transition-colors hover:border-violet-400/40">
              <div className="flex min-w-0 items-center gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-violet-300">
                  <Mail className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-zinc-400">Email (Placeholder)</p>
                  <p className="truncate text-sm font-semibold text-white">
                    {PROFILE.contact.email}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(PROFILE.contact.email, 'email')}
                aria-label="Copy email address"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-zinc-300 transition-colors hover:border-violet-400/50 hover:text-white"
              >
                {copiedKey === 'email' ? (
                  <Check className="h-4 w-4 text-sky-300" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
            </div>

            {/* GitHub Card */}
            <a
              href={PROFILE.contact.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-surface flex items-center justify-between gap-4 rounded-2xl p-5 transition-colors hover:border-violet-400/40"
            >
              <div className="flex min-w-0 items-center gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-sky-300">
                  <Github className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-zinc-400">GitHub Profile (Placeholder)</p>
                  <p className="truncate text-sm font-semibold text-white">
                    {PROFILE.contact.githubHandle}
                  </p>
                </div>
              </div>
              <span className="text-xs font-medium text-violet-300 whitespace-nowrap shrink-0">
                Visit
              </span>
            </a>

            {/* LinkedIn Card */}
            <a
              href={PROFILE.contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-surface flex items-center justify-between gap-4 rounded-2xl p-5 transition-colors hover:border-violet-400/40"
            >
              <div className="flex min-w-0 items-center gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-violet-300">
                  <Linkedin className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-zinc-400">LinkedIn Profile (Placeholder)</p>
                  <p className="truncate text-sm font-semibold text-white">
                    {PROFILE.contact.linkedinHandle}
                  </p>
                </div>
              </div>
              <span className="text-xs font-medium text-sky-300 whitespace-nowrap shrink-0">
                Visit
              </span>
            </a>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-surface-elevated rounded-2xl p-6 sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-zinc-300">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="mt-2 w-full rounded-xl border border-white/10 bg-[#07070B] px-4 py-3 text-sm text-white placeholder-zinc-500 transition-all focus:border-violet-400 focus:shadow-[0_0_20px_rgba(139,92,246,0.2)]"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-medium text-zinc-300">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-2 w-full rounded-xl border border-white/10 bg-[#07070B] px-4 py-3 text-sm text-white placeholder-zinc-500 transition-all focus:border-violet-400 focus:shadow-[0_0_20px_rgba(139,92,246,0.2)]"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="contact-message" className="block text-xs font-medium text-zinc-300">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your idea, project, or opportunity..."
                  className="mt-2 w-full resize-none rounded-xl border border-white/10 bg-[#07070B] px-4 py-3 text-sm text-white placeholder-zinc-500 transition-all focus:border-violet-400 focus:shadow-[0_0_20px_rgba(139,92,246,0.2)]"
                />
              </div>

              {error && (
                <p role="alert" className="mt-4 text-xs font-medium text-rose-300">
                  {error}
                </p>
              )}

              {preparedDraft && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-5 rounded-xl border border-sky-400/30 bg-sky-500/10 p-4 text-xs leading-relaxed text-zinc-200"
                >
                  <div className="flex items-start gap-2.5">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-sky-300" />
                    <div>
                      <p className="font-semibold text-white">
                        Draft ready — no backend server is connected yet
                      </p>
                      <p className="mt-1 text-zinc-300">
                        This static portfolio does not transmit form submissions directly. You can launch your email client with this message pre-filled or copy it below.
                      </p>
                      <div className="mt-3 flex flex-wrap items-center gap-3">
                        <a
                          href={mailtoHref}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-sky-500/20 px-3 py-1.5 font-semibold text-sky-200 transition-colors hover:bg-sky-500/30"
                        >
                          <Mail className="h-3.5 w-3.5" />
                          <span>Open Email Client</span>
                        </a>
                        <button
                          type="button"
                          onClick={() =>
                            handleCopy(
                              `Name: ${preparedDraft.name}\nEmail: ${preparedDraft.email}\n\n${preparedDraft.message}`,
                              'draft'
                            )
                          }
                          className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 font-semibold text-zinc-200 transition-colors hover:bg-white/10"
                        >
                          {copiedKey === 'draft' ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-sky-300" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              <span>Copy Message</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              <div className="mt-6 flex items-center justify-end">
                <MagneticButton
                  type="submit"
                  className="inline-flex min-h-[46px] items-center gap-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-[0_0_28px_rgba(124,58,237,0.34)] transition-all hover:from-violet-500 hover:to-sky-500 whitespace-nowrap shrink-0"
                >
                  <span>Send Message</span>
                  <Send className="h-4 w-4" />
                </MagneticButton>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
