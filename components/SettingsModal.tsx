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
      className="fixed inset-0 z-[110] flex items-center justify-center p-4 sm:p-6 bg-[#050508]/78 dark:bg-[#050508]/84 backdrop-blur-xl transition-opacity duration-200"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg glass-modal rounded-xl p-6 sm:p-8 relative overflow-y-auto max-h-[90vh] animate-in zoom-in-95 fade-in duration-200 ease-out"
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
          aria-label="Close surface settings"
          className="absolute top-4 right-4 sm:top-5 sm:right-5 w-9 h-9 rounded-lg flex items-center justify-center bg-[#0B0D16]/[0.05] dark:bg-white/[0.06] border border-[#0B0D16]/12 dark:border-white/[0.12] text-[#0B0D16]/75 dark:text-[#CBD5E1] hover:text-[#0B0D16] dark:hover:text-white hover:border-[#7B2CFF]/50 dark:hover:border-[#A855F7]/60 hover:bg-[#7B2CFF]/10 dark:hover:bg-[#A855F7]/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7] transition-all click-feedback z-30 cursor-pointer"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>

        {/* Header */}
        <div className="mb-7 pr-10">
          <span className="eyebrow-mono inline-flex items-center gap-2 mb-3">
            DISPLAY SURFACE // ATMOSPHERE
          </span>
          <h2 className="font-editorial text-3xl sm:text-4xl font-normal text-[#0B0D16] dark:text-[#F5F7FA] tracking-[-0.02em] leading-[1.08] mb-1.5">
            Surface <span className="italic text-[#7B2CFF] dark:text-[#D8B4FE]">Settings.</span>
          </h2>
          <p className="text-sm text-[#475569] dark:text-[#94A3B8]">
            Choose a Black Amethyst backdrop plate or upload a custom ambient surface.
          </p>
        </div>

        <div className="space-y-6">
          {/* Backdrop Presets */}
          <div>
            <span className="block mono text-[11px] uppercase font-medium tracking-[0.14em] text-[#475569] dark:text-[#94A3B8] mb-3">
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
                    className={`group rounded-lg overflow-hidden border text-left transition-all cursor-pointer click-feedback focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7] ${
                      isActive
                        ? 'border-[#7B2CFF] dark:border-[#A855F7] ring-1 ring-[#A855F7]/50'
                        : 'border-[#0B0D16]/12 dark:border-white/[0.11] hover:border-[#7B2CFF]/50 dark:hover:border-[#38BDF8]/50'
                    }`}
                  >
                    <div className="h-14 w-full bg-[#050508] relative overflow-hidden">
                      {preset.src ? (
                        <img
                          src={preset.src}
                          alt={preset.label}
                          className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-300"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-[#F8F9FC] via-[#E2E8F0] to-[#0B0D16] dark:from-[#10111B] dark:via-[#080912] dark:to-[#050508]" />
                      )}
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#A855F7] shadow-[0_0_8px_#A855F7]"
                        />
                      )}
                    </div>
                    <div className="px-2.5 py-2 bg-[#F8F9FC] dark:bg-[#10111B]">
                      <span className="mono text-[10px] font-medium tracking-[0.08em] text-[#0B0D16] dark:text-[#F5F7FA] block truncate">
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
            <span className="block mono text-[11px] uppercase font-medium tracking-[0.14em] text-[#475569] dark:text-[#94A3B8] mb-3">
              Custom Backdrop Plate
            </span>

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="w-full aspect-[2.3/1] bg-[#F8F9FC] dark:bg-[#05060C]/90 border border-dashed border-[#0B0D16]/20 dark:border-white/[0.15] rounded-xl flex flex-col items-center justify-center cursor-pointer hover:border-[#7B2CFF]/60 dark:hover:border-[#38BDF8]/60 transition-all group relative overflow-hidden click-feedback focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7]"
            >
              {currentBg ? (
                <div className="absolute inset-0">
                  <img src={currentBg} className="w-full h-full object-cover opacity-70" alt="Selected backdrop preview" />
                  <div className="absolute inset-0 flex items-center justify-center bg-[#050508]/65 opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="mono text-[11px] text-white uppercase tracking-[0.18em] font-medium">
                      Replace Backdrop
                    </span>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-2 text-[#64748B] dark:text-[#94A3B8] group-hover:text-[#0B0D16] dark:group-hover:text-[#F5F7FA] transition-colors">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 16V4m0 0l-4 4m4-4l4 4M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2" />
                  </svg>
                  <span className="mono text-[11px] uppercase tracking-[0.16em] font-medium">
                    Upload Custom Image
                  </span>
                </div>
              )}
            </button>
            <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
            {error && <p className="mt-2.5 mono text-[11px] text-red-600 dark:text-red-400">{error}</p>}
          </div>

          {/* Backdrop Opacity */}
          <div className="space-y-2.5">
            <div className="flex justify-between items-center">
              <label
                htmlFor="settings-opacity"
                className="mono text-[11px] uppercase font-medium tracking-[0.14em] text-[#475569] dark:text-[#94A3B8]"
              >
                Backdrop Opacity
              </label>
              <span className="metric-tabular text-xs font-medium text-[#0284C7] dark:text-[#38BDF8]">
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
              className="w-full h-1.5 rounded-full bg-[#0B0D16]/12 dark:bg-white/[0.12] accent-[#7B2CFF] dark:accent-[#A855F7] cursor-pointer"
            />
          </div>

          {/* Footer Actions */}
          <div className="flex gap-3 pt-4 border-t border-[#0B0D16]/10 dark:border-white/[0.09]">
            <button
              type="button"
              onClick={() => {
                onUpdateBg(null);
                onUpdateOpacity(0.4);
                setError(null);
              }}
              className="btn-ghost-obsidian flex-1 py-2.5 rounded-lg mono text-[11px] tracking-[0.16em] uppercase click-feedback cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7]"
            >
              Reset Default
            </button>
            <button
              type="button"
              onClick={onClose}
              className="btn-primary-amethyst flex-1 py-2.5 rounded-lg text-white mono text-[11px] font-medium tracking-[0.18em] uppercase transition-all click-feedback cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7]"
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
