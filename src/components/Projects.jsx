import { useState } from 'react';
import PropTypes from 'prop-types';
import { FaGithub, FaExternalLinkAlt, FaGlobe } from 'react-icons/fa';
import TiltCard from './TiltCard';
import { PROJECTS } from '../data/portfolioData';

const CATEGORIES = ['ALL', 'Backend & FinTech', 'Backend & AI', 'Frontend & Web'];

function ProjectCard({ project }) {
  return (
    <div className="group h-full">
      <TiltCard maxTilt={5} perspective={1200} glare={true} className="h-full">
        <div className="bg-[#08090c]/82 border border-white/10 group-hover:border-white/30 backdrop-blur-md p-6 h-full flex flex-col transition-all duration-300 shadow-xl shadow-black/40">
          {/* Top Metadata */}
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-400">
              {project.category}
            </span>
            <div className="flex items-center gap-2">
              {project.featured && (
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] px-2 py-0.5 bg-neutral-100 text-[#08090c] font-bold brush-highlight">
                  Featured
                </span>
              )}
              {project.role && (
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] px-2 py-0.5 border border-red-500/40 text-red-300">
                  {project.role}
                </span>
              )}
            </div>
          </div>

          <h3 className="text-lg font-bold tracking-wide text-neutral-100 mb-2 group-hover:text-white transition-colors">
            {project.title}
          </h3>

          <p className="text-neutral-300/90 mb-4 text-sm leading-relaxed font-light">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-1.5 mb-4">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="bg-white/5 font-mono text-[11px] px-2.5 py-0.5 text-neutral-300 border border-white/10"
              >
                {tag}
              </span>
            ))}
          </div>

          <ul className="space-y-1.5 text-xs sm:text-sm text-neutral-400 mt-auto font-light">
            {project.highlights.map((h, j) => (
              <li key={j} className="flex items-start gap-2.5">
                <span className="shrink-0 mt-1.5 w-1 h-1 bg-red-500/80" />
                <span>{h}</span>
              </li>
            ))}
          </ul>

          <div className="mt-5 pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 font-mono text-xs">
            <a
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-neutral-300 hover:text-white transition-colors"
            >
              <FaGithub className="w-3.5 h-3.5" />
              <span>VIEW REPO</span>
              <FaExternalLinkAlt className="w-2.5 h-2.5" />
            </a>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-2.5 py-1 bg-neutral-100 hover:bg-white text-[#08090c] font-bold transition-colors brush-highlight"
              >
                <FaGlobe className="w-3 h-3" />
                <span>LIVE SITE</span>
                <FaExternalLinkAlt className="w-2.5 h-2.5" />
              </a>
            )}
          </div>
        </div>
      </TiltCard>
    </div>
  );
}

ProjectCard.propTypes = {
  project: PropTypes.shape({
    id: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    category: PropTypes.string.isRequired,
    featured: PropTypes.bool,
    role: PropTypes.string,
    repo: PropTypes.string.isRequired,
    liveUrl: PropTypes.string,
    description: PropTypes.string.isRequired,
    tags: PropTypes.arrayOf(PropTypes.string).isRequired,
    highlights: PropTypes.arrayOf(PropTypes.string).isRequired,
  }).isRequired,
};

export default function Projects() {
  const [filter, setFilter] = useState('ALL');

  const filtered =
    filter === 'ALL'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="projects" className="py-4 sm:py-6">
      <div className="mb-6 border-b border-white/10 pb-4 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-red-400/85">
            Chapter 03 // Armory
          </span>
          <h2 className="font-stencil text-3xl sm:text-4xl tracking-[0.06em] text-neutral-100 mt-1">
            PROJECTS
          </h2>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] transition-all ${
                  active
                    ? 'bg-neutral-100 text-[#08090c] font-bold brush-highlight'
                    : 'text-neutral-400 hover:text-white border border-white/10 bg-black/40'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        {filtered.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}
