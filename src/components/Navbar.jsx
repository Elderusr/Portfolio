import { useContext } from 'react';
import PropTypes from 'prop-types';
import {
  FaSun,
  FaMoon,
  FaDownload,
  FaVolumeUp,
  FaVolumeMute,
  FaRedoAlt,
  FaGamepad,
  FaStream,
} from 'react-icons/fa';
import ThemeContext from '../ThemeContext';
import { PROFILE, MENU_SECTIONS } from '../data/portfolioData';

export default function Navbar({
  activeSection,
  onSelectSection,
  viewMode,
  onToggleViewMode,
  sfxEnabled,
  onToggleSfx,
  onReplayBoot,
}) {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const currentMeta = MENU_SECTIONS.find((s) => s.id === activeSection) || MENU_SECTIONS[0];

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-white/85 dark:bg-slate-950/85 backdrop-blur-md border-b border-slate-200 dark:border-cyan-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        {/* Operator Identity & Active Sector */}
        <button
          onClick={() => onSelectSection('hero')}
          className="flex items-center gap-3 text-left group"
        >
          <div className="relative w-9 h-9 rounded bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center text-white font-display font-black text-sm shadow-md shadow-cyan-500/20 clip-hud-sm group-hover:scale-105 transition-transform">
            EY
          </div>
          <div className="leading-tight">
            <div className="flex items-center gap-2">
              <span className="relative z-10 isolate font-display font-bold text-sm sm:text-base tracking-wider text-slate-900 dark:text-white whitespace-nowrap group-hover:text-cyan-500 transition-colors">
                EMMANUEL YAHI
              </span>
              <span className="hidden sm:inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                ONLINE
              </span>
            </div>
            <p className="font-mono text-[11px] text-slate-500 dark:text-cyan-400/80 uppercase tracking-widest">
              Sector {currentMeta.code} // {currentMeta.label}
            </p>
          </div>
        </button>

        {/* HUD Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Menu vs Scroll Mode Toggle */}
          <button
            onClick={onToggleViewMode}
            title={viewMode === 'menu' ? 'Switch to Full Scroll Briefing' : 'Switch to Game Menu Mode'}
            className="px-2.5 py-1.5 rounded border border-slate-300 dark:border-slate-700 hover:border-cyan-500/60 bg-slate-100/80 dark:bg-slate-900/80 text-xs font-mono font-medium text-slate-700 dark:text-slate-200 flex items-center gap-1.5 transition-all"
          >
            {viewMode === 'menu' ? (
              <>
                <FaGamepad className="w-3.5 h-3.5 text-cyan-500" />
                <span className="hidden md:inline">MENU HUD</span>
              </>
            ) : (
              <>
                <FaStream className="w-3.5 h-3.5 text-blue-500" />
                <span className="hidden md:inline">FULL SCROLL</span>
              </>
            )}
          </button>

          {/* Replay Boot Sequence */}
          <button
            onClick={onReplayBoot}
            title="Replay Loading Sequence"
            aria-label="Replay loading sequence"
            className="p-2 rounded border border-slate-300 dark:border-slate-700 hover:border-cyan-500/60 bg-slate-100/80 dark:bg-slate-900/80 text-slate-600 dark:text-slate-300 hover:text-cyan-500 transition-colors"
          >
            <FaRedoAlt className="w-3.5 h-3.5" />
          </button>

          {/* SFX Toggle */}
          <button
            onClick={onToggleSfx}
            title={sfxEnabled ? 'Mute HUD Sound FX' : 'Enable HUD Sound FX'}
            aria-label="Toggle HUD sound effects"
            className={`p-2 rounded border transition-colors ${
              sfxEnabled
                ? 'border-cyan-500/60 bg-cyan-500/10 text-cyan-500'
                : 'border-slate-300 dark:border-slate-700 bg-slate-100/80 dark:bg-slate-900/80 text-slate-500 dark:text-slate-400 hover:text-cyan-500'
            }`}
          >
            {sfxEnabled ? <FaVolumeUp className="w-3.5 h-3.5" /> : <FaVolumeMute className="w-3.5 h-3.5" />}
          </button>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            title={theme === 'dark' ? 'Switch to Light HUD' : 'Switch to Dark Ops'}
            aria-label="Toggle theme"
            className="p-2 rounded border border-slate-300 dark:border-slate-700 hover:border-cyan-500/60 bg-slate-100/80 dark:bg-slate-900/80 text-slate-700 dark:text-slate-200 transition-colors"
          >
            {theme === 'light' ? <FaMoon className="w-3.5 h-3.5" /> : <FaSun className="w-3.5 h-3.5 text-amber-400" />}
          </button>

          {/* Direct Download CV */}
          <a
            href={PROFILE.cvUrl}
            download={PROFILE.cvFilename}
            className="ml-1 px-3 py-1.5 rounded bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white font-mono text-xs font-semibold tracking-wider uppercase flex items-center gap-1.5 shadow-md shadow-cyan-500/20 transition-all clip-hud-sm"
          >
            <FaDownload className="w-3 h-3" />
            <span className="hidden sm:inline">CV.PDF</span>
          </a>
        </div>
      </div>
    </header>
  );
}

Navbar.propTypes = {
  activeSection: PropTypes.string.isRequired,
  onSelectSection: PropTypes.func.isRequired,
  viewMode: PropTypes.oneOf(['menu', 'scroll']).isRequired,
  onToggleViewMode: PropTypes.func.isRequired,
  sfxEnabled: PropTypes.bool.isRequired,
  onToggleSfx: PropTypes.func.isRequired,
  onReplayBoot: PropTypes.func.isRequired,
};
