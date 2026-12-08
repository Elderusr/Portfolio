import { useState } from 'react';
import PropTypes from 'prop-types';
import { FaBars, FaDownload, FaVolumeUp, FaVolumeMute, FaRedoAlt, FaStream, FaGamepad, FaTimes } from 'react-icons/fa';
import { MENU_SECTIONS, PROFILE } from '../data/portfolioData';

export default function GameMenuSidebar({
  activeSection,
  onSelectSection,
  onHoverItem,
  viewMode,
  onToggleViewMode,
  sfxEnabled,
  onToggleSfx,
  onReplayBoot,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const selectMobileSection = (sectionId) => {
    onSelectSection(sectionId);
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* Desktop Fixed Left Shadow Panel with Torn Smoky Divider */}
      <aside className="hidden lg:flex flex-col justify-between lg:fixed lg:inset-y-0 lg:left-0 w-[330px] xl:w-[375px] h-screen z-20 bg-[#08090c] text-neutral-100 pl-12 pr-8 py-10 select-none">
        {/* Rough organic smoky/torn-ink edge separating left panel from backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute z-10 top-0 -right-14 bottom-0 w-16 overflow-hidden"
        >
          <svg
            viewBox="0 0 80 1000"
            preserveAspectRatio="none"
            className="w-full h-full fill-[#08090c]"
          >
            <path d="M0,0 L28,0 C34,25 18,45 30,72 C42,96 20,120 29,148 C39,176 16,205 27,236 C40,268 18,295 31,326 C44,358 19,388 28,422 C38,455 15,488 30,520 C42,550 18,582 29,615 C41,648 19,680 31,712 C42,744 17,775 28,808 C39,840 19,872 30,906 C38,936 22,968 29,1000 L0,1000 Z" />
          </svg>
          <div className="absolute inset-0 bg-gradient-to-r from-[#08090c]/85 via-[#08090c]/35 to-transparent blur-[2px]" />
        </div>

        {/* Top: Distressed Logo + Main Menu Stack */}
        <div className="relative z-20 my-auto pt-4">
          <button
            onClick={() => onSelectSection('hero')}
            className="text-left group mb-10 block"
          >
            <h1 className="relative z-30 isolate font-stencil text-5xl xl:text-[54px] leading-none tracking-[0.06em] text-neutral-100 whitespace-nowrap group-hover:text-white transition-colors">
              EMMANUEL
            </h1>
            <div className="mt-2.5 flex items-center gap-2.5 font-mono text-[11px] tracking-[0.22em] text-neutral-400 uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500/80 animate-pulse" />
              <span>YAHI // DEV &amp; SOC</span>
            </div>
          </button>

          {/* Menu Items */}
          <nav className="space-y-1.5" aria-label="Game Menu Navigation">
            {MENU_SECTIONS.map((section) => {
              const isActive = activeSection === section.id;

              return (
                <div key={section.id} className="relative">
                  <button
                    onClick={() => onSelectSection(section.id)}
                    onMouseEnter={onHoverItem}
                    className={`relative w-full text-left py-2 transition-all duration-200 flex items-center group ${
                      isActive ? 'translate-x-0.5' : 'hover:translate-x-1.5'
                    }`}
                  >
                    {/* Distressed white brush stroke highlight for active item */}
                    <span
                      aria-hidden="true"
                      className={`absolute -left-3 top-0.5 bottom-0.5 w-52 bg-neutral-100 brush-highlight transition-all duration-300 ease-out ${
                        isActive
                          ? 'opacity-100 scale-x-100'
                          : 'opacity-0 scale-x-75 group-hover:opacity-15 group-hover:scale-x-95'
                      }`}
                    />

                    <span
                      className={`relative z-10 font-sans text-sm tracking-[0.18em] uppercase transition-colors duration-200 ${
                        isActive
                          ? 'text-[#08090c] font-bold'
                          : 'text-neutral-300/85 font-normal group-hover:text-white'
                      }`}
                    >
                      {section.label}
                    </span>
                  </button>
                </div>
              );
            })}

            {/* Direct Download CV Action in Menu */}
            <div className="pt-2">
              <a
                href={PROFILE.cvUrl}
                download={PROFILE.cvFilename}
                onMouseEnter={onHoverItem}
                className="relative inline-flex items-center gap-2.5 py-2 font-sans text-sm tracking-[0.18em] uppercase text-red-400/90 hover:text-red-300 hover:translate-x-1.5 transition-all duration-200"
              >
                <span>DOWNLOAD CV</span>
                <FaDownload className="w-3 h-3" />
              </a>
            </div>
          </nav>
        </div>

        {/* Bottom: Quiet System Settings Row */}
        <div className="pt-8 border-t border-white/10 space-y-3">
          <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] tracking-[0.14em] text-neutral-500 uppercase">
            <button
              onClick={onToggleViewMode}
              title={viewMode === 'menu' ? 'Switch to Full Scroll Mode' : 'Switch to Game Menu Mode'}
              className="hover:text-neutral-200 transition-colors flex items-center gap-1.5"
            >
              {viewMode === 'menu' ? <FaGamepad className="w-3 h-3" /> : <FaStream className="w-3 h-3" />}
              <span>{viewMode === 'menu' ? 'MENU' : 'SCROLL'}</span>
            </button>
            <span className="text-neutral-700">/</span>
            <button
              onClick={onToggleSfx}
              title="Toggle Menu Sound FX"
              className="hover:text-neutral-200 transition-colors flex items-center gap-1.5"
            >
              {sfxEnabled ? <FaVolumeUp className="w-3 h-3 text-neutral-200" /> : <FaVolumeMute className="w-3 h-3" />}
              <span>SFX {sfxEnabled ? 'ON' : 'OFF'}</span>
            </button>
            <span className="text-neutral-700">/</span>
            <button
              onClick={onReplayBoot}
              title="Replay Intro Loader"
              className="hover:text-neutral-200 transition-colors flex items-center gap-1.5"
            >
              <FaRedoAlt className="w-2.5 h-2.5" />
              <span>BOOT</span>
            </button>
          </div>
          <p className="font-mono text-[10px] tracking-[0.16em] text-neutral-600 uppercase">
            {PROFILE.status}
          </p>
        </div>
      </aside>

      {/* Mobile / Tablet Floating Glass Navigation */}
      <div className="lg:hidden fixed top-3 inset-x-3 z-50 text-neutral-100">
        <div className="relative rounded-2xl border border-white/15 bg-[#111317]/75 shadow-[0_16px_48px_rgba(0,0,0,0.42)] backdrop-blur-2xl">
          <div className="flex min-h-[60px] items-center justify-between gap-2 px-3">
            <button
              onClick={() => selectMobileSection('hero')}
              aria-label="Go to overview"
              className="flex min-h-11 shrink-0 items-center text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-400"
            >
              <span className="font-stencil text-2xl tracking-[0.06em] text-white whitespace-nowrap">EMMANUEL</span>
            </button>

            <div className="flex items-center gap-2">
              <a
                href={PROFILE.cvUrl}
                download={PROFILE.cvFilename}
                aria-label="Download CV"
                className="flex h-11 min-w-11 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/10 px-3 font-mono text-[11px] font-semibold uppercase text-white transition-colors hover:bg-white/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-400"
              >
                <FaDownload className="w-3 h-3" />
                <span>CV</span>
              </a>
              <button
                type="button"
                onClick={() => setMobileMenuOpen((open) => !open)}
                aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-section-menu"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white transition-colors hover:bg-white/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-400"
              >
                {mobileMenuOpen ? <FaTimes className="w-4 h-4" /> : <FaBars className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {mobileMenuOpen && (
            <div id="mobile-section-menu" className="absolute inset-x-0 top-[calc(100%+0.5rem)] overflow-hidden rounded-2xl border border-white/15 bg-[#111317]/90 shadow-[0_16px_48px_rgba(0,0,0,0.5)] backdrop-blur-2xl">
              <nav className="max-h-[60vh] overflow-y-auto p-2" aria-label="Section navigation">
                {MENU_SECTIONS.map((section) => {
                  const isActive = activeSection === section.id;
                  return (
                    <button
                      key={section.id}
                      onClick={() => selectMobileSection(section.id)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`flex min-h-11 w-full items-center rounded-xl px-4 text-left font-sans text-sm tracking-[0.14em] uppercase transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-red-400 ${
                        isActive ? 'bg-white/15 text-white' : 'text-neutral-300 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      {section.label}
                    </button>
                  );
                })}
              </nav>

              <div className="grid grid-cols-3 gap-1 border-t border-white/10 p-2 font-mono text-[10px] uppercase tracking-wider">
                <button
                  onClick={() => {
                    onToggleViewMode();
                    setMobileMenuOpen(false);
                  }}
                  className="flex min-h-11 items-center justify-center gap-1.5 rounded-xl text-neutral-300 hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-red-400"
                >
                  {viewMode === 'menu' ? <FaStream className="w-3 h-3" /> : <FaGamepad className="w-3 h-3" />}
                  {viewMode === 'menu' ? 'Scroll' : 'Menu'}
                </button>
                <button
                  onClick={onToggleSfx}
                  aria-label={sfxEnabled ? 'Mute sound effects' : 'Enable sound effects'}
                  className="flex min-h-11 items-center justify-center gap-1.5 rounded-xl text-neutral-300 hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-red-400"
                >
                  {sfxEnabled ? <FaVolumeUp className="w-3 h-3" /> : <FaVolumeMute className="w-3 h-3" />}
                  SFX {sfxEnabled ? 'On' : 'Off'}
                </button>
                <button
                  onClick={() => {
                    onReplayBoot();
                    setMobileMenuOpen(false);
                  }}
                  className="flex min-h-11 items-center justify-center gap-1.5 rounded-xl text-neutral-300 hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-red-400"
                >
                  <FaRedoAlt className="w-3 h-3" />
                  Boot
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

GameMenuSidebar.propTypes = {
  activeSection: PropTypes.string.isRequired,
  onSelectSection: PropTypes.func.isRequired,
  onHoverItem: PropTypes.func,
  viewMode: PropTypes.oneOf(['menu', 'scroll']).isRequired,
  onToggleViewMode: PropTypes.func.isRequired,
  sfxEnabled: PropTypes.bool.isRequired,
  onToggleSfx: PropTypes.func.isRequired,
  onReplayBoot: PropTypes.func.isRequired,
};
