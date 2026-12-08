import { useState, useEffect, useContext, useCallback, useRef } from 'react';
import ThemeContext from './ThemeContext';
import BootSequence from './components/BootSequence';
import GameMenuSidebar from './components/GameMenuSidebar';
import Avatar3DStage from './components/Avatar3DStage';
import ParticlesBackground from './components/ParticlesBackground';
import ScrollProgress from './components/ScrollProgress';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Education from './components/Education';
import Contact from './components/Contact';
import { MENU_SECTIONS } from './data/portfolioData';
import { playHudTone } from './utils/soundFx';

export default function Portfolio() {
  const { theme } = useContext(ThemeContext);
  const [booting, setBooting] = useState(true);
  const [activeSection, setActiveSection] = useState('hero');
  const [viewMode, setViewMode] = useState(() =>
    window.matchMedia('(max-width: 1023px)').matches ? 'scroll' : 'menu'
  );
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [sfxEnabled, setSfxEnabled] = useState(false);
  const transitionTimerRef = useRef(null);

  const navigateToSection = useCallback(
    (targetId) => {
      if (viewMode === 'scroll') {
        setActiveSection(targetId);
        playHudTone('select', sfxEnabled);
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        return;
      }

      if (targetId === activeSection) return;

      if (transitionTimerRef.current) {
        clearTimeout(transitionTimerRef.current);
      }

      playHudTone('transition', sfxEnabled);
      setIsTransitioning(true);

      transitionTimerRef.current = setTimeout(() => {
        setActiveSection(targetId);
        setIsTransitioning(false);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 220);
    },
    [activeSection, viewMode, sfxEnabled]
  );

  useEffect(() => {
    return () => {
      if (transitionTimerRef.current) {
        clearTimeout(transitionTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (viewMode !== 'scroll') return;

    let frameId = null;
    const updateActiveSection = () => {
      frameId = null;
      const readingLine = window.innerHeight * 0.35;
      let sectionAtReadingLine = MENU_SECTIONS[0].id;

      for (const section of MENU_SECTIONS) {
        const element = document.getElementById(section.id);
        if (element && element.getBoundingClientRect().top <= readingLine) {
          sectionAtReadingLine = section.id;
        }
      }

      setActiveSection(sectionAtReadingLine);
    };

    const scheduleUpdate = () => {
      if (frameId === null) {
        frameId = requestAnimationFrame(updateActiveSection);
      }
    };

    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    scheduleUpdate();

    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      if (frameId !== null) cancelAnimationFrame(frameId);
    };
  }, [viewMode]);

  // Keyboard navigation: 1-6 jump, ArrowUp/ArrowDown cycle, Escape returns to Overview
  useEffect(() => {
    if (booting || viewMode !== 'menu') return;

    const handleKeyDown = (e) => {
      const tag = e.target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || e.metaKey || e.ctrlKey || e.altKey) {
        return;
      }

      if (e.key === 'Escape' && activeSection !== 'hero') {
        e.preventDefault();
        navigateToSection('hero');
        return;
      }

      const num = parseInt(e.key, 10);
      if (num >= 1 && num <= MENU_SECTIONS.length) {
        navigateToSection(MENU_SECTIONS[num - 1].id);
        return;
      }

      const currentIdx = MENU_SECTIONS.findIndex((s) => s.id === activeSection);
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        const nextIdx = (currentIdx + 1) % MENU_SECTIONS.length;
        navigateToSection(MENU_SECTIONS[nextIdx].id);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        const prevIdx = (currentIdx - 1 + MENU_SECTIONS.length) % MENU_SECTIONS.length;
        navigateToSection(MENU_SECTIONS[prevIdx].id);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [booting, viewMode, activeSection, navigateToSection]);

  const handleToggleViewMode = () => {
    playHudTone('select', sfxEnabled);
    setViewMode((prev) => (prev === 'menu' ? 'scroll' : 'menu'));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReplayBoot = () => {
    if (transitionTimerRef.current) {
      clearTimeout(transitionTimerRef.current);
      transitionTimerRef.current = null;
    }

    setIsTransitioning(false);
    setActiveSection('hero');
    setViewMode(window.matchMedia('(max-width: 1023px)').matches ? 'scroll' : 'menu');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setBooting(true);
  };

  const handleToggleSfx = () => {
    setSfxEnabled((prev) => {
      const next = !prev;
      if (next) playHudTone('select', true);
      return next;
    });
  };

  const handleHoverItem = () => {
    playHudTone('hover', sfxEnabled);
  };

  const handleAvatarPulse = () => {
    playHudTone('select', sfxEnabled);
  };

  const renderActivePanel = () => {
    switch (activeSection) {
      case 'hero':
        return (
          <Hero
            onNavigate={navigateToSection}
            isMenuMode={true}
            onAvatarPulse={handleAvatarPulse}
          />
        );
      case 'experience':
        return <Experience />;
      case 'projects':
        return <Projects />;
      case 'skills':
        return <Skills />;
      case 'credentials':
        return <Education />;
      case 'contact':
        return <Contact />;
      default:
        return (
          <Hero
            onNavigate={navigateToSection}
            isMenuMode={true}
            onAvatarPulse={handleAvatarPulse}
          />
        );
    }
  };

  const showDimmedBackgroundAvatar = viewMode === 'scroll' || activeSection !== 'hero';

  return (
    <div className={theme}>
      <div className="min-h-screen bg-[#08090c] text-neutral-100 relative selection:bg-white/20 selection:text-white">
        {/* Game Boot / Title Loader */}
        {booting && <BootSequence onComplete={() => setBooting(false)} />}

        {/* Dark High-Contrast Atmospheric Backdrop (replaces bright window) */}
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#08090c]">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_25%,rgba(127,29,29,0.18),transparent_55%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_60%_75%,rgba(30,41,59,0.22),transparent_60%)]" />
          <div className="absolute inset-0 film-grain" />
          <ParticlesBackground count={45} />

          {/* Subtle dimmed 3D avatar ambient backdrop on secondary views */}
          {showDimmedBackgroundAvatar && (
            <div className="hidden lg:block fixed top-0 right-0 bottom-0 left-[330px] xl:left-[375px] opacity-25">
              <Avatar3DStage interactive={false} dimmed={true} />
            </div>
          )}
        </div>

        {viewMode === 'scroll' && <ScrollProgress />}

        <div className="relative z-10 min-h-screen flex flex-col">
          <GameMenuSidebar
            activeSection={activeSection}
            onSelectSection={navigateToSection}
            onHoverItem={handleHoverItem}
            viewMode={viewMode}
            onToggleViewMode={handleToggleViewMode}
            sfxEnabled={sfxEnabled}
            onToggleSfx={handleToggleSfx}
            onReplayBoot={handleReplayBoot}
          />

          {viewMode === 'menu' ? (
            <main className="flex-1 min-w-0 lg:ml-[330px] xl:ml-[375px] relative flex flex-col justify-between px-5 sm:px-10 lg:pl-20 lg:pr-12 pt-28 lg:pt-6 pb-16">
              {/* Ultra-thin transition loading line */}
              <div className="h-[2px] w-full bg-white/5 overflow-hidden mb-4">
                {isTransitioning && (
                  <div className="h-full w-1/3 bg-gradient-to-r from-neutral-400 via-white to-red-400 animate-load-slide" />
                )}
              </div>

              <div
                key={activeSection}
                className={`flex-1 transition-all duration-200 ease-out ${
                  isTransitioning
                    ? 'opacity-0 translate-y-2 blur-[2px]'
                    : 'animate-hud-enter'
                }`}
              >
                {renderActivePanel()}
              </div>

              {/* Bottom-right [ESC] prompt matching reference screenshot */}
              <div className="fixed bottom-6 right-6 sm:right-10 z-30 flex items-center gap-4 font-mono text-xs tracking-[0.18em] uppercase">
                {activeSection !== 'hero' ? (
                  <button
                    onClick={() => navigateToSection('hero')}
                    onMouseEnter={handleHoverItem}
                    className="text-neutral-300 hover:text-white bg-black/65 backdrop-blur-sm px-3 py-1.5 border border-white/15 hover:border-white/35 transition-all"
                  >
                    [ESC] OVERVIEW
                  </button>
                ) : (
                  <span className="text-neutral-400/80 hidden sm:inline">
                    [↑/↓] NAVIGATE &nbsp;&middot;&nbsp; [1–6] SELECT
                  </span>
                )}
              </div>
            </main>
          ) : (
            <main className="flex-1 min-w-0 lg:ml-[330px] xl:ml-[375px] px-5 sm:px-10 lg:pl-20 lg:pr-12 pt-28 lg:pt-10 pb-10 space-y-12">
              <Hero
                onNavigate={navigateToSection}
                isMenuMode={false}
                onAvatarPulse={handleAvatarPulse}
              />
              <Experience />
              <Projects />
              <Skills />
              <Education />
              <Contact />
            </main>
          )}
        </div>
      </div>
    </div>
  );
}
