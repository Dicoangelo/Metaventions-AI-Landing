import React, { useRef, useState } from 'react';
import { useModalA11y } from '../hooks/useModalA11y';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUpdateBg: (bg: string | null) => void;
  currentBg: string | null;
  bgOpacity: number;
  onUpdateOpacity: (opacity: number) => void;
}

const PRESETS = [
  { label: 'Minimal Void', src: null as string | null, opacity: 0.4 },
  { label: 'Obsidian Plate', src: '/black-amethyst/hero-minimal.webp', opacity: 0.35 },
  { label: 'Constellation', src: '/black-amethyst/hero-constellation.webp', opacity: 0.35 },
];

const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  onUpdateBg,
  currentBg,
  bgOpacity,
  onUpdateOpacity,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<string | null>(null);
  const modalRef = useModalA11y(isOpen, onClose);

  if (!isOpen) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const maxSizeBytes = 100 * 1024 * 1024;
    if (file.size > maxSizeBytes) {
      setError('Image exceeds the 100 MB limit.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result as string;
      onUpdateBg(result);
      setError(null);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div
      ref={modalRef}
      role="dialog"
      aria-modal="true"
      aria-label="Surface Settings"
      onClick={onClose}
      className="fixed inset-0 z-[110] flex items-center justify-center p-4 sm:p-6 bg-[#05070D]/58 dark:bg-[#05070D]/84 backdrop-blur-xl transition-opacity duration-200"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg glass-modal rounded-sm p-6 sm:p-8 relative overflow-y-auto max-h-[90vh] animate-in zoom-in-95 fade-in duration-200 ease-out"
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
          aria-label="Close surface settings"
          className="absolute top-4 right-4 sm:top-5 sm:right-5 w-9 h-9 rounded-sm flex items-center justify-center bg-[var(--plane-inset)] border border-[var(--border-hairline)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:border-[var(--border-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-amethyst)] transition-all click-feedback z-30 cursor-pointer"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>

        {/* Header */}
        <div className="mb-7 pr-10">
          <span className="arch-kicker rounded-sm inline-flex items-center gap-2.5 mb-3">
            <span className="arch-dash" aria-hidden="true" />
            DISPLAY SURFACE // ATMOSPHERE
          </span>
          <h2 className="font-black tracking-tighter text-3xl sm:text-4xl text-[var(--ink-primary)] leading-[1.02] mb-1.5">
            Surface <span className="sovereign-spectrum">Settings.</span>
          </h2>
          <p className="text-sm text-[var(--ink-secondary)]">
            Choose a Black Amethyst backdrop plate or upload a custom ambient surface.
          </p>
        </div>

        <div className="space-y-6">
          {/* Backdrop Presets */}
          <div>
            <span className="block mono text-[11px] uppercase font-semibold tracking-[0.14em] text-[var(--ink-secondary)] mb-3">
              Backdrop Presets
            </span>
            <div className="grid grid-cols-3 gap-3">
              {PRESETS.map((preset) => {
                const isActive = currentBg === preset.src;
                return (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => {
                      onUpdateBg(preset.src);
                      onUpdateOpacity(preset.opacity);
                      setError(null);
                    }}
                    className={`group relative rounded-sm overflow-hidden border text-left transition-all cursor-pointer click-feedback focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-amethyst)] ${
                      isActive
                        ? 'border-[var(--accent-amethyst)] ring-1 ring-[var(--accent-amethyst)]/40'
                        : 'border-[var(--border-hairline)] hover:border-[var(--border-accent)]'
                    }`}
                  >
                    <div className="h-14 w-full bg-[#05070D] relative overflow-hidden">
                      {preset.src ? (
                        <img
                          src={preset.src}
                          alt={preset.label}
                          className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-300"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-[#F4F5F9] via-[#CBD5E1] to-[#0B1020] dark:from-[#14192E] dark:via-[#080B14] dark:to-[#05070D]" />
                      )}
                      {isActive && (
                        <>
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute top-0 left-0 right-0 h-[2px]"
                            style={{ background: 'var(--spectrum-grad)' }}
                          />
                          <span className="absolute top-1.5 right-1.5 px-1.5 py-0.5 rounded-sm bg-[#05070D]/90 border border-white/25 mono text-[8px] font-bold tracking-[0.16em] uppercase text-[#F5F7FA]">
                            SET
                          </span>
                        </>
                      )}
                    </div>
                    <div className="px-2.5 py-2 bg-[var(--plane-elevated)]">
                      <span className="mono text-[10px] font-semibold tracking-[0.08em] text-[var(--ink-primary)] block truncate">
                        {preset.label}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Custom Backdrop Upload */}
          <div>
            <span className="block mono text-[11px] uppercase font-semibold tracking-[0.14em] text-[var(--ink-secondary)] mb-3">
              Custom Backdrop Plate
            </span>

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="w-full aspect-[2.3/1] bg-[var(--plane-inset)] border border-dashed border-[var(--border-strong)] rounded-sm flex flex-col items-center justify-center cursor-pointer hover:border-[var(--border-accent)] transition-all group relative overflow-hidden click-feedback focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-amethyst)]"
            >
              {currentBg ? (
                <div className="absolute inset-0">
                  <img src={currentBg} className="w-full h-full object-cover opacity-70" alt="Selected backdrop preview" />
                  <div className="absolute inset-0 flex items-center justify-center bg-[#05070D]/70 opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="mono text-[11px] text-[#F5F7FA] uppercase tracking-[0.18em] font-semibold">
                      Replace Backdrop
                    </span>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-2 text-[var(--ink-muted)] group-hover:text-[var(--ink-primary)] transition-colors">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 16V4m0 0l-4 4m4-4l4 4M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2" />
                  </svg>
                  <span className="mono text-[11px] uppercase tracking-[0.16em] font-semibold">
                    Upload Custom Image
                  </span>
                </div>
              )}
            </button>
            <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
            {error && <p className="mt-2.5 mono text-[11px] text-red-700 dark:text-red-400">{error}</p>}
          </div>

          {/* Backdrop Opacity */}
          <div className="space-y-2.5">
            <div className="flex justify-between items-center">
              <label
                htmlFor="settings-opacity"
                className="mono text-[11px] uppercase font-semibold tracking-[0.14em] text-[var(--ink-secondary)]"
              >
                Backdrop Opacity
              </label>
              <span className="metric-tabular text-xs font-bold text-[var(--accent-cyan)]">
                {Math.round(bgOpacity * 100)}%
              </span>
            </div>
            <input
              id="settings-opacity"
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={bgOpacity}
              onChange={(e) => onUpdateOpacity(parseFloat(e.target.value))}
              className="w-full h-1.5 rounded-sm bg-[var(--border-hairline)] accent-[var(--accent-amethyst)] cursor-pointer"
            />
          </div>

          {/* Footer Actions */}
          <div className="flex gap-3 pt-4 border-t border-[var(--border-hairline)]">
            <button
              type="button"
              onClick={() => {
                onUpdateBg(null);
                onUpdateOpacity(0.4);
                setError(null);
              }}
              className="btn-plane-ghost flex-1 py-2.5 rounded-sm mono text-[11px] font-semibold tracking-[0.16em] uppercase click-feedback cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-amethyst)]"
            >
              Reset Default
            </button>
            <button
              type="button"
              onClick={onClose}
              className="btn-inverse-primary flex-1 py-2.5 rounded-sm mono text-[11px] font-bold tracking-[0.18em] uppercase transition-all click-feedback cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-amethyst)]"
            >
              Done
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;
