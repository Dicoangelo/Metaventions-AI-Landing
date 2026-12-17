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
  const modalRef = useModalA11y(isOpen, onClose);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');

  useEffect(() => {
    if (isOpen) {
      setStatus('idle');
      setError(null);
    }
  }, [isOpen]);

  if (!isOpen) return null;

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
      className="fixed inset-0 z-[110] flex items-center justify-center p-4 sm:p-6 bg-[#050508]/78 dark:bg-[#050508]/84 backdrop-blur-xl transition-opacity duration-200"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md glass-modal rounded-xl p-6 sm:p-8 lg:p-9 relative overflow-y-auto max-h-[90vh] animate-in fade-in zoom-in-95 duration-200 ease-out"
      >
        {/* 1px Specular Hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 right-0 h-[1px]"
          style={{
            background:
              'linear-gradient(90deg, transparent 4%, rgba(168,85,247,0.72) 34%, rgba(56,189,248,0.62) 68%, transparent 96%)',
          }}
        />

        {/* High-Contrast Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close access request"
          className="absolute top-4 right-4 sm:top-5 sm:right-5 w-9 h-9 rounded-lg flex items-center justify-center bg-[#0B0D16]/[0.05] dark:bg-white/[0.06] border border-[#0B0D16]/12 dark:border-white/[0.12] text-[#0B0D16]/75 dark:text-[#CBD5E1] hover:text-[#0B0D16] dark:hover:text-white hover:border-[#7B2CFF]/50 dark:hover:border-[#A855F7]/60 hover:bg-[#7B2CFF]/10 dark:hover:bg-[#A855F7]/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7] transition-all click-feedback z-30 cursor-pointer"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>

        {status === 'success' ? (
          <div className="text-center py-6 sm:py-8">
            <div className="w-14 h-14 rounded-full mx-auto mb-5 flex items-center justify-center bg-[#10B981]/15 border border-[#10B981]/40 text-[#059669] dark:text-[#10B981]">
              <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <span className="mono text-[10px] font-medium tracking-[0.22em] text-[#059669] dark:text-[#10B981] uppercase block mb-2">
              QUEUE CONFIRMED
            </span>
            <h2 className="font-editorial text-3xl font-normal text-[#0B0D16] dark:text-[#F5F7FA] tracking-[-0.02em] mb-3">
              Access Requested.
            </h2>
            <p className="text-sm text-[#475569] dark:text-[#94A3B8] leading-relaxed mb-7">
              Your details are queued. You can inspect our live 8-Node Orchestrator anytime while we prepare your briefing.
            </p>
            <div className="flex flex-col gap-2.5">
              <a
                href="https://hq.metaventionsai.com/orchestrator"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost-obsidian w-full py-2.5 rounded-lg mono text-[11px] tracking-[0.16em] uppercase"
              >
                Inspect 8-Node Orchestrator -&gt;
              </a>
              <button
                type="button"
                onClick={onClose}
                className="btn-primary-amethyst w-full py-3 rounded-lg text-white mono text-[11px] font-medium tracking-[0.18em] uppercase transition-all click-feedback cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7]"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div className="mb-7 pr-10">
              <span className="eyebrow-mono inline-flex items-center gap-2 mb-3.5">
                <span className="status-dot-live" aria-hidden="true" />
                EARLY ACCESS // OPERATOR QUEUE
              </span>
              <h2 className="font-editorial text-3xl sm:text-4xl font-normal text-[#0B0D16] dark:text-[#F5F7FA] tracking-[-0.02em] leading-[1.08] mb-2">
                Request Architecture <span className="italic text-[#7B2CFF] dark:text-[#D8B4FE]">Access.</span>
              </h2>
              <p className="text-sm text-[#475569] dark:text-[#94A3B8] leading-relaxed">
                Join the operator release queue for private control plane briefings and workspace onboarding.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-lg">
                  <p className="mono text-[11px] text-red-600 dark:text-red-400">{error}</p>
                </div>
              )}

              <div className="space-y-1.5">
                <label
                  htmlFor="signup-name"
                  className="block mono text-[11px] uppercase font-medium tracking-[0.14em] text-[#475569] dark:text-[#94A3B8]"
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
                  className="w-full bg-[#F8F9FC] dark:bg-[#05060C]/90 border border-[#0B0D16]/14 dark:border-white/[0.12] rounded-lg px-4 py-3 text-sm text-[#0B0D16] dark:text-[#F5F7FA] placeholder:text-[#94A3B8] dark:placeholder:text-[#64748B] focus:outline-none focus:border-[#7B2CFF] dark:focus:border-[#A855F7] focus:ring-2 focus:ring-[#A855F7]/20 transition-all"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="signup-email"
                  className="block mono text-[11px] uppercase font-medium tracking-[0.14em] text-[#475569] dark:text-[#94A3B8]"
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
                  className="w-full bg-[#F8F9FC] dark:bg-[#05060C]/90 border border-[#0B0D16]/14 dark:border-white/[0.12] rounded-lg px-4 py-3 text-sm text-[#0B0D16] dark:text-[#F5F7FA] placeholder:text-[#94A3B8] dark:placeholder:text-[#64748B] focus:outline-none focus:border-[#7B2CFF] dark:focus:border-[#A855F7] focus:ring-2 focus:ring-[#A855F7]/20 transition-all"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="signup-org"
                  className="block mono text-[11px] uppercase font-medium tracking-[0.14em] text-[#475569] dark:text-[#94A3B8]"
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
                  className="w-full bg-[#F8F9FC] dark:bg-[#05060C]/90 border border-[#0B0D16]/14 dark:border-white/[0.12] rounded-lg px-4 py-3 text-sm text-[#0B0D16] dark:text-[#F5F7FA] placeholder:text-[#94A3B8] dark:placeholder:text-[#64748B] focus:outline-none focus:border-[#7B2CFF] dark:focus:border-[#A855F7] focus:ring-2 focus:ring-[#A855F7]/20 transition-all"
                />
              </div>

              <button
                type="submit"
                disabled={status === 'sending'}
                className="btn-primary-amethyst w-full py-3.5 rounded-lg text-white mono text-[11px] font-medium tracking-[0.2em] uppercase transition-all flex items-center justify-center click-feedback cursor-pointer disabled:opacity-50 mt-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7]"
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
