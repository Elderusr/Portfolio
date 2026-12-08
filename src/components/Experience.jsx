import { FaMapMarkerAlt, FaCalendarAlt } from 'react-icons/fa';
import { EXPERIENCES } from '../data/portfolioData';

export default function Experience() {
  return (
    <section id="experience" className="py-4 sm:py-6">
      <div className="mb-6 border-b border-white/10 pb-4 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-red-400/85">
            Chapter 02 // Field History
          </span>
          <h2 className="font-stencil text-3xl sm:text-4xl tracking-[0.06em] text-neutral-100 mt-1">
            EXPERIENCE
          </h2>
        </div>
        <span className="font-mono text-xs tracking-[0.16em] text-neutral-400 uppercase">
          {EXPERIENCES.length} Records
        </span>
      </div>

      <div className="space-y-5">
        {EXPERIENCES.map((exp) => (
          <div
            key={exp.id}
            className="bg-[#08090c]/80 border border-white/10 hover:border-white/25 backdrop-blur-md p-6 transition-all duration-300 shadow-xl shadow-black/40"
          >
            <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
              <div>
                <div className="flex items-center gap-2.5 mb-1.5 font-mono text-[11px] tracking-[0.16em]">
                  <span className="px-2 py-0.5 bg-neutral-100 text-[#08090c] font-bold">
                    {exp.code}
                  </span>
                  <span className="text-red-400/90 uppercase">{exp.status}</span>
                </div>
                <h3 className="text-xl font-bold tracking-wide text-neutral-100 uppercase">
                  {exp.title}
                </h3>
                <p className="text-sm font-medium text-neutral-300 mt-0.5">
                  {exp.company}
                </p>
              </div>

              <div className="text-left sm:text-right font-mono text-xs text-neutral-400 space-y-1">
                <p className="flex items-center sm:justify-end gap-2">
                  <FaCalendarAlt className="w-3 h-3 text-neutral-500" />
                  <span>{exp.period}</span>
                </p>
                <p className="flex items-center sm:justify-end gap-2">
                  <FaMapMarkerAlt className="w-3 h-3 text-neutral-500" />
                  <span>{exp.location}</span>
                </p>
              </div>
            </div>

            <div className="mb-4 inline-block font-mono text-[11px] tracking-[0.14em] uppercase px-3 py-1 bg-white/5 border border-white/10 text-neutral-300">
              {exp.impactMetric}
            </div>

            <ul className="space-y-2.5 text-sm text-neutral-300 font-light">
              {exp.highlights.map((item, j) => (
                <li key={j} className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 bg-red-500/80 mt-2 shrink-0" />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
