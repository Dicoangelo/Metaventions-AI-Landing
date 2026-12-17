import React, { useState, useEffect } from 'react';
import { track } from '@vercel/analytics';
import { submitSignup } from '../lib/supabase';
import { useModalA11y } from '../hooks/useModalA11y';

interface SignUpModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SignUpModal: React.FC<SignUpModalProps> = ({ isOpen, onClose }) => {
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
  const [organization, setOrganization] = useState('');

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
    ? '/black-amethyst/icons/animated/orchestrator.webp'
    : '/black-amethyst/icons/orchestrator.webp';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    setError(null);

    const result = await submitSignup({ name, email, organization });

    if (result.success) {
      setStatus('success');
      track('signup_success', { organization });
      setName('');
      setEmail('');
      setOrganization('');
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
      aria-label="Request Architecture Access"
      onClick={onClose}
      className="fixed inset-0 z-[110] flex items-center justify-center p-4 sm:p-6 bg-[#05070D]/58 dark:bg-[#05070D]/84 backdrop-blur-xl transition-opacity duration-200"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md glass-modal rounded-sm p-6 sm:p-8 lg:p-9 relative overflow-y-auto max-h-[90vh] animate-in fade-in zoom-in-95 duration-200 ease-out"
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
          aria-label="Close access request"
          className="absolute top-4 right-4 sm:top-5 sm:right-5 w-9 h-9 rounded-sm flex items-center justify-center bg-[var(--plane-inset)] border border-[var(--border-hairline)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:border-[var(--border-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-amethyst)] transition-all click-feedback z-30 cursor-pointer"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>

        {status === 'success' ? (
          <div className="text-center py-6 sm:py-8">
            <div className="w-12 h-12 rounded-sm mx-auto mb-5 flex items-center justify-center bg-[var(--plane-inset)] border border-[var(--accent-teal)]/50 text-[var(--accent-teal)]">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <span className="mono text-[10px] font-semibold tracking-[0.22em] text-[var(--accent-teal)] uppercase block mb-2">
              QUEUE CONFIRMED
            </span>
            <h2 className="font-black tracking-tighter text-3xl text-[var(--ink-primary)] mb-3">
              Access Requested.
            </h2>
            <p className="text-sm text-[var(--ink-secondary)] leading-relaxed mb-7">
              Your details are queued. You can inspect our live 8-Node Orchestrator anytime while we prepare your briefing.
            </p>
            <div className="flex flex-col gap-2.5">
              <a
                href="https://hq.metaventionsai.com/orchestrator"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-plane-ghost w-full py-2.5 rounded-sm mono text-[11px] font-semibold tracking-[0.16em] uppercase"
              >
                Inspect 8-Node Orchestrator -&gt;
              </a>
              <button
                type="button"
                onClick={onClose}
                className="btn-inverse-primary w-full py-3 rounded-sm mono text-[11px] font-bold tracking-[0.18em] uppercase transition-all click-feedback cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-amethyst)]"
              >
                Done
              </button>
            </div>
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
                <span className="arch-kicker rounded-sm inline-flex items-center gap-1.5 sm:gap-2 !px-2 sm:!px-3 !text-[8.5px] sm:!text-[10px] !tracking-[0.06em] sm:!tracking-[0.15em] min-w-0 whitespace-nowrap">
                  <span className="arch-dash !w-2.5 sm:!w-4" aria-hidden="true" />
                  <span>EARLY ACCESS // OPERATOR QUEUE</span>
                </span>
              </div>
              <h2 className="font-black tracking-tighter text-3xl sm:text-4xl text-[var(--ink-primary)] leading-[1.02] mb-2">
                Request Architecture <span className="sovereign-spectrum">Access.</span>
              </h2>
              <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                Join the operator release queue for private control plane briefings and workspace onboarding.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="p-3 bg-red-500/10 border border-red-500/35 rounded-sm">
                  <p className="mono text-[11px] text-red-700 dark:text-red-400">{error}</p>
                </div>
              )}

              <div className="space-y-1.5">
                <label
                  htmlFor="signup-name"
                  className="block mono text-[11px] uppercase font-semibold tracking-[0.14em] text-[var(--ink-secondary)]"
                >
                  Full Name
                </label>
                <input
                  id="signup-name"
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
                  htmlFor="signup-email"
                  className="block mono text-[11px] uppercase font-semibold tracking-[0.14em] text-[var(--ink-secondary)]"
                >
                  Work Email
                </label>
                <input
                  id="signup-email"
                  required
                  type="email"
                  placeholder="you@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[var(--plane-inset)] border border-[var(--border-hairline)] rounded-sm px-4 py-3 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:outline-none focus:border-[var(--accent-amethyst)] focus:ring-1 focus:ring-[var(--accent-amethyst)]/40 transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="signup-org"
                  className="block mono text-[11px] uppercase font-semibold tracking-[0.14em] text-[var(--ink-secondary)]"
                >
                  Organization
                </label>
                <input
                  id="signup-org"
                  required
                  type="text"
                  placeholder="Company, lab, or independent"
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  className="w-full bg-[var(--plane-inset)] border border-[var(--border-hairline)] rounded-sm px-4 py-3 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:outline-none focus:border-[var(--accent-amethyst)] focus:ring-1 focus:ring-[var(--accent-amethyst)]/40 transition-colors"
                />
              </div>

              <button
                type="submit"
                disabled={status === 'sending'}
                className="btn-inverse-primary w-full py-3.5 rounded-sm mono text-[11px] font-bold tracking-[0.2em] uppercase transition-all flex items-center justify-center click-feedback cursor-pointer disabled:opacity-50 mt-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-amethyst)]"
              >
                {status === 'sending' ? 'Submitting...' : 'Request Access'}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default SignUpModal;
