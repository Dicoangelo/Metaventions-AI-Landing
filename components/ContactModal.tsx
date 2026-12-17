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
  const modalRef = useModalA11y(isOpen, onClose);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [objective, setObjective] = useState('STRUCTURA_BETA_ACCESS');
  const [message, setMessage] = useState('');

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
      className="fixed inset-0 z-[110] flex items-center justify-center p-4 sm:p-6 bg-[#050508]/78 dark:bg-[#050508]/84 backdrop-blur-xl transition-opacity duration-200"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl glass-modal rounded-xl p-6 sm:p-8 lg:p-10 relative overflow-y-auto max-h-[90vh] animate-in slide-in-from-bottom-2 fade-in duration-200 ease-out"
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
          aria-label="Close contact form"
          className="absolute top-4 right-4 sm:top-6 sm:right-6 w-9 h-9 rounded-lg flex items-center justify-center bg-[#0B0D16]/[0.05] dark:bg-white/[0.06] border border-[#0B0D16]/12 dark:border-white/[0.12] text-[#0B0D16]/75 dark:text-[#CBD5E1] hover:text-[#0B0D16] dark:hover:text-white hover:border-[#7B2CFF]/50 dark:hover:border-[#A855F7]/60 hover:bg-[#7B2CFF]/10 dark:hover:bg-[#A855F7]/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7] transition-all click-feedback z-30 cursor-pointer"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>

        {status === 'success' ? (
          <div className="text-center py-10 sm:py-14">
            <div className="w-14 h-14 rounded-full mx-auto mb-6 flex items-center justify-center bg-[#10B981]/15 border border-[#10B981]/40 text-[#059669] dark:text-[#10B981]">
              <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <span className="mono text-[10px] font-medium tracking-[0.22em] text-[#059669] dark:text-[#10B981] uppercase block mb-2">
              INQUIRY LOGGED
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl font-normal text-[#0B0D16] dark:text-[#F5F7FA] tracking-[-0.02em] mb-3">
              Brief Received.
            </h2>
            <p className="text-sm text-[#475569] dark:text-[#94A3B8] max-w-md mx-auto mb-8 leading-relaxed">
              Your note has been recorded. We review every architectural brief directly and reply to the email address you provided.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="btn-primary-amethyst px-7 py-3 rounded-lg text-white mono text-[11px] font-medium tracking-[0.18em] uppercase transition-all click-feedback cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7]"
            >
              Close Window
            </button>
          </div>
        ) : (
          <div>
            <div className="mb-7 pr-10">
              <span className="eyebrow-mono inline-flex items-center gap-2 mb-3.5">
                <span className="status-dot-live" aria-hidden="true" />
                DIRECT CHANNEL // CONTACT
              </span>
              <h2 className="font-editorial text-3xl sm:text-4xl font-normal text-[#0B0D16] dark:text-[#F5F7FA] tracking-[-0.02em] leading-[1.08] mb-2">
                Start a <span className="italic text-[#7B2CFF] dark:text-[#D8B4FE]">Conversation.</span>
              </h2>
              <p className="text-sm text-[#475569] dark:text-[#94A3B8] leading-relaxed">
                Reach the studio directly for architecture briefings, convergence audits, or strategic inquiries.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {error && (
                <div className="p-3.5 bg-red-500/10 border border-red-500/30 rounded-lg">
                  <p className="mono text-[11px] text-red-600 dark:text-red-400">{error}</p>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-name"
                    className="block mono text-[11px] uppercase font-medium tracking-[0.14em] text-[#475569] dark:text-[#94A3B8]"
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
                    className="w-full bg-[#F8F9FC] dark:bg-[#05060C]/90 border border-[#0B0D16]/14 dark:border-white/[0.12] rounded-lg px-4 py-3 text-sm text-[#0B0D16] dark:text-[#F5F7FA] placeholder:text-[#94A3B8] dark:placeholder:text-[#64748B] focus:outline-none focus:border-[#7B2CFF] dark:focus:border-[#A855F7] focus:ring-2 focus:ring-[#A855F7]/20 transition-all"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-email"
                    className="block mono text-[11px] uppercase font-medium tracking-[0.14em] text-[#475569] dark:text-[#94A3B8]"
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
                    className="w-full bg-[#F8F9FC] dark:bg-[#05060C]/90 border border-[#0B0D16]/14 dark:border-white/[0.12] rounded-lg px-4 py-3 text-sm text-[#0B0D16] dark:text-[#F5F7FA] placeholder:text-[#94A3B8] dark:placeholder:text-[#64748B] focus:outline-none focus:border-[#7B2CFF] dark:focus:border-[#A855F7] focus:ring-2 focus:ring-[#A855F7]/20 transition-all"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-objective"
                  className="block mono text-[11px] uppercase font-medium tracking-[0.14em] text-[#475569] dark:text-[#94A3B8]"
                >
                  Inquiry Track
                </label>
                <div className="relative">
                  <select
                    id="contact-objective"
                    value={objective}
                    onChange={(e) => setObjective(e.target.value)}
                    className="w-full bg-[#F8F9FC] dark:bg-[#05060C]/90 border border-[#0B0D16]/14 dark:border-white/[0.12] rounded-lg px-4 py-3 pr-10 text-sm text-[#0B0D16] dark:text-[#F5F7FA] focus:outline-none focus:border-[#7B2CFF] dark:focus:border-[#A855F7] focus:ring-2 focus:ring-[#A855F7]/20 transition-all appearance-none cursor-pointer"
                  >
                    <option value="STRUCTURA_BETA_ACCESS" className="bg-white dark:bg-[#0B0D16] text-[#0B0D16] dark:text-[#F5F7FA]">
                      Control Plane &amp; Early Access
                    </option>
                    <option value="COLLABORATION_INQUIRY" className="bg-white dark:bg-[#0B0D16] text-[#0B0D16] dark:text-[#F5F7FA]">
                      Convergence Audit &amp; Advisory
                    </option>
                    <option value="INVESTOR_RELATIONS" className="bg-white dark:bg-[#0B0D16] text-[#0B0D16] dark:text-[#F5F7FA]">
                      Strategic &amp; Investor Relations
                    </option>
                  </select>
                  <svg
                    aria-hidden="true"
                    className="pointer-events-none w-4 h-4 text-[#64748B] dark:text-[#94A3B8] absolute right-3.5 top-1/2 -translate-y-1/2"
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
                  className="block mono text-[11px] uppercase font-medium tracking-[0.14em] text-[#475569] dark:text-[#94A3B8]"
                >
                  Project Brief
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  placeholder="Share context on your agent architecture, verification goals, or inquiry..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-[#F8F9FC] dark:bg-[#05060C]/90 border border-[#0B0D16]/14 dark:border-white/[0.12] rounded-lg px-4 py-3 text-sm text-[#0B0D16] dark:text-[#F5F7FA] placeholder:text-[#94A3B8] dark:placeholder:text-[#64748B] focus:outline-none focus:border-[#7B2CFF] dark:focus:border-[#A855F7] focus:ring-2 focus:ring-[#A855F7]/20 transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={status === 'sending'}
                className="btn-primary-amethyst w-full py-3.5 rounded-lg text-white mono text-[11px] font-medium tracking-[0.2em] uppercase transition-all click-feedback cursor-pointer disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7]"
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
