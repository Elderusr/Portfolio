import { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { FaArrowRight, FaDownload } from 'react-icons/fa';
import { PROFILE } from '../data/portfolioData';
import Avatar3DStage from './Avatar3DStage';

export default function Hero({ onNavigate, isMenuMode, onAvatarPulse }) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsAnimating(true);
      const t = setTimeout(() => {
        setRoleIndex((prev) => (prev + 1) % PROFILE.roles.length);
        setIsAnimating(false);
      }, 280);
      return () => clearTimeout(t);
    }, 3200);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="hero"
      className={`relative ${
        isMenuMode
          ? 'min-h-[calc(100vh-7.5rem)] flex flex-col justify-center py-4'
          : 'py-10 sm:py-16'
      }`}
    >
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 sm:gap-8 items-center">
        {/* Briefing Card (Left / Bottom) */}
        <div className="xl:col-span-6 order-1 xl:order-1 bg-[#08090c]/88 border border-white/10 backdrop-blur-md p-5 sm:p-8 shadow-2xl shadow-black/70">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3.5 mb-5">
            <span
              className={`font-mono text-xs tracking-[0.2em] uppercase text-red-400/90 transition-all duration-300 ${
                isAnimating ? 'opacity-0 -translate-y-1' : 'opacity-100 translate-y-0'
              }`}
            >
              {PROFILE.roles[roleIndex]}
            </span>
            <span className="font-mono text-[11px] tracking-[0.16em] text-neutral-400 uppercase">
              B.Sc. Comp Eng (2:1)
            </span>
          </div>

          <h2 className="font-stencil text-3xl sm:text-4xl tracking-[0.06em] text-neutral-100 mb-3">
            {PROFILE.name}
          </h2>

          <p className="text-sm sm:text-base text-neutral-300 leading-relaxed mb-6 font-light">
            {PROFILE.summary}
          </p>

          {/* Minimal Stat Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6 font-mono text-xs">
            <div className="border-l-2 border-white/40 pl-3 py-0.5">
              <p className="text-neutral-500 text-[10px] uppercase tracking-widest">Backend</p>
              <p className="text-neutral-200 mt-0.5">Node · NestJS · TS</p>
            </div>
            <div className="border-l-2 border-red-500/70 pl-3 py-0.5">
              <p className="text-neutral-500 text-[10px] uppercase tracking-widest">SOC / Sec</p>
              <p className="text-neutral-200 mt-0.5">Wazuh · MITRE ATT&amp;CK</p>
            </div>
            <div className="border-l-2 border-white/20 pl-3 py-0.5 col-span-2 sm:col-span-1">
              <p className="text-neutral-500 text-[10px] uppercase tracking-widest">Data Layer</p>
              <p className="text-neutral-200 mt-0.5">PostgreSQL · Redis</p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => onNavigate('projects')}
              className="px-5 py-2.5 bg-neutral-100 hover:bg-white text-[#08090c] font-sans text-xs font-bold tracking-[0.18em] uppercase flex items-center gap-2 transition-all brush-highlight"
            >
              <span>Explore Projects</span>
              <FaArrowRight className="w-3 h-3" />
            </button>

            <button
              onClick={() => onNavigate('experience')}
              className="px-5 py-2.5 border border-white/20 hover:border-white/50 text-neutral-200 hover:text-white font-sans text-xs font-medium tracking-[0.18em] uppercase transition-all"
            >
              Experience
            </button>

            <a
              href={PROFILE.cvUrl}
              download={PROFILE.cvFilename}
              className="px-5 py-2.5 border border-red-500/35 hover:border-red-400/70 text-red-300 hover:text-red-200 font-sans text-xs font-medium tracking-[0.18em] uppercase flex items-center gap-2 transition-all"
            >
              <FaDownload className="w-3 h-3" />
              <span>Download CV</span>
            </a>
          </div>
        </div>

        {/* Interactive 3D Pixel Avatar Stage (Right / Top) */}
        <div className="xl:col-span-6 order-2 xl:order-2 flex flex-col items-center justify-center">
          <div className="w-full h-[220px] sm:h-[390px] lg:h-[460px] relative">
            <Avatar3DStage interactive={true} dimmed={false} onPulse={onAvatarPulse} />
          </div>
          <p className="font-mono text-[10px] tracking-[0.22em] text-neutral-500 uppercase mt-2 select-none">
            [DRAG TO ORBIT 3D &nbsp;&middot;&nbsp; CLICK TO SCAN]
          </p>
        </div>
      </div>
    </section>
  );
}

Hero.propTypes = {
  onNavigate: PropTypes.func.isRequired,
  isMenuMode: PropTypes.bool,
  onAvatarPulse: PropTypes.func,
};
