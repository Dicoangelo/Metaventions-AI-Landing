import React, { useState, useEffect } from 'react';
import { track } from '@vercel/analytics';
import { submitContact } from '../lib/supabase';
import { useModalA11y } from '../hooks/useModalA11y';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  isDarkMode?: boolean;
}

const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success'>('idle');
  const [error, setError] = useState<string | null>(null);
  const [headerAnimFailed, setHeaderAnimFailed] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const modalRef = useModalA11y(isOpen, onClose);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [objective, setObjective] = useState('STRUCTURA_BETA_ACCESS');
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (event: MediaQueryListEvent) => setPrefersReducedMotion(event.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  useEffect(() => {
    if (isOpen) {
      setStatus('idle');
      setError(null);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const useAnimatedHeader = !prefersReducedMotion && !headerAnimFailed;
  const headerIconSrc = useAnimatedHeader
    ? '/black-amethyst/icons/animated/conductor.webp'
    : '/black-amethyst/icons/conductor.webp';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    setError(null);

    const result = await submitContact({ name, email, objective, message });

    if (result.success) {
      setStatus('success');
      track('contact_success', { objective });
      setName('');
      setEmail('');
      setObjective('STRUCTURA_BETA_ACCESS');
      setMessage('');
    } else {
      setStatus('idle');
      setError(result.error || 'Submission failed. Please try again.');
    }
  };

  return (
    <div
      ref={modalRef}
      role="dialog"
      aria-modal="true"
      aria-label="Contact Metaventions AI"
      onClick={onClose}
      className="fixed inset-0 z-[110] flex items-center justify-center p-4 sm:p-6 bg-[#05070D]/58 dark:bg-[#05070D]/84 backdrop-blur-xl transition-opacity duration-200"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl glass-modal rounded-sm p-6 sm:p-8 lg:p-10 relative overflow-y-auto max-h-[90vh] animate-in slide-in-from-bottom-2 fade-in duration-200 ease-out"
      >
        {/* 1px Prismatic Top Edge Beam */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 right-0 h-[1px]"
          style={{ background: 'var(--edge-beam)' }}
        />

        {/* High-Contrast Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close contact form"
          className="absolute top-4 right-4 sm:top-6 sm:right-6 w-9 h-9 rounded-sm flex items-center justify-center bg-[var(--plane-inset)] border border-[var(--border-hairline)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:border-[var(--border-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-amethyst)] transition-all click-feedback z-30 cursor-pointer"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>

        {status === 'success' ? (
          <div className="text-center py-10 sm:py-14">
            <div className="w-12 h-12 rounded-sm mx-auto mb-6 flex items-center justify-center bg-[var(--plane-inset)] border border-[var(--accent-teal)]/50 text-[var(--accent-teal)]">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <span className="mono text-[10px] font-semibold tracking-[0.22em] text-[var(--accent-teal)] uppercase block mb-2">
              INQUIRY LOGGED
            </span>
            <h2 className="font-black tracking-tighter text-3xl sm:text-4xl text-[var(--ink-primary)] mb-3">
              Brief Received.
            </h2>
            <p className="text-sm text-[var(--ink-secondary)] max-w-md mx-auto mb-8 leading-relaxed">
              Your note has been recorded. We review every architectural brief directly and reply to the email address you provided.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="btn-inverse-primary px-7 py-3 rounded-sm mono text-[11px] font-bold tracking-[0.18em] uppercase transition-all click-feedback cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-amethyst)]"
            >
              Close Window
            </button>
          </div>
        ) : (
          <div>
            <div className="mb-7 pr-10">
              <div className="flex items-center gap-2.5 sm:gap-3 mb-3.5">
                <span
                  className="amethyst-icon-tile rounded-[3px] shrink-0"
                  style={{ width: 34, height: 34 }}
                >
                  <img
                    src={headerIconSrc}
                    alt=""
                    aria-hidden="true"
                    width={34}
                    height={34}
                    decoding="async"
                    onError={() => {
                      if (useAnimatedHeader) setHeaderAnimFailed(true);
                    }}
                    className="amethyst-icon-img select-none"
                  />
                </span>
                <span className="arch-kicker rounded-sm inline-flex items-center gap-2 sm:gap-2.5 !px-2.5 sm:!px-3.5 !text-[9.5px] sm:!text-[11px] !tracking-[0.11em] sm:!tracking-[0.18em] min-w-0">
                  <span className="arch-dash !w-3 sm:!w-5" aria-hidden="true" />
                  <span>DIRECT CHANNEL // CONTACT</span>
                </span>
              </div>
              <h2 className="font-black tracking-tighter text-3xl sm:text-4xl text-[var(--ink-primary)] leading-[1.02] mb-2">
                Start a <span className="sovereign-spectrum">Conversation.</span>
              </h2>
              <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                Reach the studio directly for architecture briefings, convergence audits, or strategic inquiries.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {error && (
                <div className="p-3.5 bg-red-500/10 border border-red-500/35 rounded-sm">
                  <p className="mono text-[11px] text-red-700 dark:text-red-400">{error}</p>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-name"
                    className="block mono text-[11px] uppercase font-semibold tracking-[0.14em] text-[var(--ink-secondary)]"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    required
                    type="text"
                    placeholder="Your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-[var(--plane-inset)] border border-[var(--border-hairline)] rounded-sm px-4 py-3 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:outline-none focus:border-[var(--accent-amethyst)] focus:ring-1 focus:ring-[var(--accent-amethyst)]/40 transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-email"
                    className="block mono text-[11px] uppercase font-semibold tracking-[0.14em] text-[var(--ink-secondary)]"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    required
                    type="email"
                    placeholder="you@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-[var(--plane-inset)] border border-[var(--border-hairline)] rounded-sm px-4 py-3 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:outline-none focus:border-[var(--accent-amethyst)] focus:ring-1 focus:ring-[var(--accent-amethyst)]/40 transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-objective"
                  className="block mono text-[11px] uppercase font-semibold tracking-[0.14em] text-[var(--ink-secondary)]"
                >
                  Inquiry Track
                </label>
                <div className="relative">
                  <select
                    id="contact-objective"
                    value={objective}
                    onChange={(e) => setObjective(e.target.value)}
                    className="w-full bg-[var(--plane-inset)] border border-[var(--border-hairline)] rounded-sm px-4 py-3 pr-10 text-sm text-[var(--ink-primary)] focus:outline-none focus:border-[var(--accent-amethyst)] focus:ring-1 focus:ring-[var(--accent-amethyst)]/40 transition-colors appearance-none cursor-pointer"
                  >
                    <option value="STRUCTURA_BETA_ACCESS" className="bg-white dark:bg-[#0B1020] text-[#05070D] dark:text-[#F5F7FA]">
                      Control Plane &amp; Early Access
                    </option>
                    <option value="COLLABORATION_INQUIRY" className="bg-white dark:bg-[#0B1020] text-[#05070D] dark:text-[#F5F7FA]">
                      Convergence Audit &amp; Advisory
                    </option>
                    <option value="INVESTOR_RELATIONS" className="bg-white dark:bg-[#0B1020] text-[#05070D] dark:text-[#F5F7FA]">
                      Strategic &amp; Investor Relations
                    </option>
                  </select>
                  <svg
                    aria-hidden="true"
                    className="pointer-events-none w-4 h-4 text-[var(--ink-muted)] absolute right-3.5 top-1/2 -translate-y-1/2"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 9l6 6 6-6" />
                  </svg>
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-message"
                  className="block mono text-[11px] uppercase font-semibold tracking-[0.14em] text-[var(--ink-secondary)]"
                >
                  Project Brief
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  placeholder="Share context on your agent architecture, verification goals, or inquiry..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-[var(--plane-inset)] border border-[var(--border-hairline)] rounded-sm px-4 py-3 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:outline-none focus:border-[var(--accent-amethyst)] focus:ring-1 focus:ring-[var(--accent-amethyst)]/40 transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={status === 'sending'}
                className="btn-inverse-primary w-full py-3.5 rounded-sm mono text-[11px] font-bold tracking-[0.2em] uppercase transition-all click-feedback cursor-pointer disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-amethyst)]"
              >
                {status === 'sending' ? 'Sending Inquiry...' : 'Send Inquiry'}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default ContactModal;
