import { FaMapMarkerAlt, FaCalendarAlt } from 'react-icons/fa';
import { EDUCATION, CERTIFICATIONS } from '../data/portfolioData';
import Achievements from './Achievements';

export default function Education() {
  return (
    <section id="credentials" className="py-4 sm:py-6 space-y-6">
      <div className="border-b border-white/10 pb-4 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-red-400/85">
            Chapter 05 // Clearance
          </span>
          <h2 className="font-stencil text-3xl sm:text-4xl tracking-[0.06em] text-neutral-100 mt-1">
            CREDENTIALS
          </h2>
        </div>
        <span className="font-mono text-xs tracking-[0.16em] text-neutral-400 uppercase">
          Degree &amp; Certifications
        </span>
      </div>

      {/* Metrics */}
      <Achievements />

      {/* Certifications & Training */}
      <div className="grid md:grid-cols-2 gap-5">
        {CERTIFICATIONS.map((cert) => (
          <div
            key={cert.id}
            className="bg-[#08090c]/82 border border-white/10 hover:border-white/25 backdrop-blur-md p-6 transition-all shadow-xl shadow-black/40"
          >
            <div className="flex items-start justify-between gap-3 mb-2">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-red-400/90">
                  {cert.badge}
                </span>
                <h3 className="text-lg font-bold tracking-wide text-neutral-100 mt-0.5">
                  {cert.title}
                </h3>
              </div>
              <span className="font-mono text-xs text-neutral-400 flex items-center gap-1.5 shrink-0">
                <FaCalendarAlt className="w-3 h-3 text-neutral-500" />
                {cert.date}
              </span>
            </div>

            <p className="text-sm font-medium text-neutral-300 mb-2">
              {cert.issuer}
            </p>
            <p className="text-sm text-neutral-400 leading-relaxed mb-4 font-light">
              {cert.description}
            </p>

            <div className="flex flex-wrap gap-1.5">
              {cert.tags.map((tag) => (
                <span
                  key={tag}
                  className="font-mono text-[11px] px-2.5 py-0.5 bg-white/5 text-neutral-300 border border-white/10"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Education */}
      <div className="space-y-4">
        {EDUCATION.map((edu) => (
          <div
            key={edu.school}
            className="bg-[#08090c]/82 border border-white/15 backdrop-blur-md p-6 flex flex-wrap items-center justify-between gap-4 shadow-xl shadow-black/40"
          >
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-red-400/90">
                Academic Degree // {edu.status}
              </span>
              <h3 className="text-xl font-bold tracking-wide text-neutral-100 mt-1">
                {edu.degree}
              </h3>
              <p className="text-sm text-neutral-300 mt-1 flex flex-wrap items-center gap-2 font-light">
                <span>{edu.school}</span>
                <span>&bull;</span>
                <span className="inline-flex items-center gap-1.5 text-neutral-400">
                  <FaMapMarkerAlt className="w-3 h-3 text-neutral-500" />
                  {edu.location}
                </span>
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
