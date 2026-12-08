import { useEffect, useState, useCallback } from 'react';
import PropTypes from 'prop-types';

const BOOT_LOGS = [
  { threshold: 10, text: 'LOADING OPERATOR DOSSIER // EMMANUEL YAHI' },
  { threshold: 35, text: 'MOUNTING BACKEND ARCHITECTURE: NODE.JS · NESTJS · POSTGRESQL' },
  { threshold: 60, text: 'SYNCING SOC TELEMETRY: WAZUH SIEM · WIRESHARK · MITRE ATT&CK' },
  { threshold: 85, text: 'PREPARING 3D AVATAR & PROJECT ARMORY...' },
];

export default function BootSequence({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  const finishBoot = useCallback(() => {
    setExiting((prev) => {
      if (prev) return prev;
      setTimeout(() => {
        onComplete();
      }, 500);
      return true;
    });
  }, [onComplete]);

  useEffect(() => {
    let frameId;
    const duration = 1750;
    const start = performance.now();

    const tick = (now) => {
      const elapsed = now - start;
      const raw = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - raw, 2.2);
      const pct = Math.round(eased * 100);
      setProgress(pct);

      if (raw < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setTimeout(finishBoot, 260);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [finishBoot]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        finishBoot();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [finishBoot]);

  const activeLog =
    [...BOOT_LOGS].reverse().find((l) => progress >= l.threshold)?.text ||
    BOOT_LOGS[0].text;

  return (
    <div
      className={`fixed inset-0 z-[100] bg-[#07080a] text-neutral-100 flex flex-col justify-between p-8 sm:p-14 transition-all duration-500 ease-out ${
        exiting ? 'opacity-0 scale-[1.02] pointer-events-none' : 'opacity-100 scale-100'
      }`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(127,29,29,0.16),transparent_60%)] pointer-events-none" />
      <div className="absolute inset-0 film-grain pointer-events-none" />

      {/* Top marker */}
      <div className="relative z-10 flex items-center justify-between font-mono text-[11px] tracking-[0.22em] text-neutral-500 uppercase">
        <span>EY // PORTFOLIO EDITION</span>
        <span>BUILD 2026.07</span>
      </div>

      {/* Center Title & Minimalist Progress */}
      <div className="relative z-10 max-w-xl mx-auto w-full text-center">
        <p className="font-mono text-[11px] tracking-[0.35em] text-red-400/80 uppercase mb-3">
          Backend Engineering &bull; SOC Defense
        </p>
        <h1 className="relative z-20 isolate font-stencil text-5xl sm:text-7xl tracking-[0.08em] text-neutral-100 mb-8 select-none whitespace-nowrap">
          EMMANUEL
        </h1>

        <div className="w-full max-w-md mx-auto">
          <div className="h-[3px] w-full bg-white/10 overflow-hidden mb-3">
            <div
              className="h-full bg-gradient-to-r from-neutral-400 via-white to-red-400 transition-[width] duration-75 relative"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="flex items-center justify-between gap-4 font-mono text-[11px] tracking-[0.14em] text-neutral-400">
            <span className="truncate text-left">{activeLog}</span>
            <span className="text-neutral-200 tabular-nums shrink-0">{progress}%</span>
          </div>
        </div>
      </div>

      {/* Bottom Right [ESC] Skip prompt */}
      <div className="relative z-10 flex items-center justify-between font-mono text-xs tracking-[0.16em] text-neutral-500">
        <span className="hidden sm:inline">B.SC. COMPUTER ENGINEERING</span>
        <button
          onClick={finishBoot}
          className="ml-auto text-neutral-400 hover:text-white transition-colors uppercase"
        >
          [ESC] SKIP
        </button>
      </div>
    </div>
  );
}

BootSequence.propTypes = {
  onComplete: PropTypes.func.isRequired,
};
