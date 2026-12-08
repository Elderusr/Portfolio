import { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { SKILL_CATEGORIES } from '../data/portfolioData';

function SkillBar({ name, level, index }) {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setWidth(level);
    }, 80 + index * 45);
    return () => clearTimeout(timer);
  }, [level, index]);

  return (
    <div>
      <div className="flex items-center justify-between mb-1.5 font-mono text-xs">
        <span className="text-neutral-200 tracking-wide">{name}</span>
        <span className="text-neutral-400 tabular-nums">{level}%</span>
      </div>
      <div className="h-[3px] bg-white/10 overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-neutral-400 via-neutral-100 to-red-400/90 transition-all duration-700 ease-out relative overflow-hidden"
          style={{ width: `${width}%` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-shimmer" />
        </div>
      </div>
    </div>
  );
}

SkillBar.propTypes = {
  name: PropTypes.string.isRequired,
  level: PropTypes.number.isRequired,
  index: PropTypes.number.isRequired,
};

export default function Skills() {
  return (
    <section id="skills" className="py-4 sm:py-6">
      <div className="mb-6 border-b border-white/10 pb-4 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-red-400/85">
            Chapter 04 // Loadout
          </span>
          <h2 className="font-stencil text-3xl sm:text-4xl tracking-[0.06em] text-neutral-100 mt-1">
            SKILLS
          </h2>
        </div>
        <span className="font-mono text-xs tracking-[0.16em] text-neutral-400 uppercase">
          Backend · SOC · Ops
        </span>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        {SKILL_CATEGORIES.map((category) => (
          <div
            key={category.id}
            className="bg-[#08090c]/82 border border-white/10 hover:border-white/25 backdrop-blur-md p-6 transition-colors shadow-xl shadow-black/40"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-5">
              <h3 className="text-sm font-bold tracking-[0.16em] uppercase text-neutral-100">
                {category.title}
              </h3>
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-red-400/85">
                {category.badge}
              </span>
            </div>

            <div className="space-y-4">
              {category.skills.map((skill, idx) => (
                <SkillBar
                  key={skill.name}
                  name={skill.name}
                  level={skill.level}
                  index={idx}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
