import { useState } from 'react';
import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaDownload,
  FaGithub,
  FaLinkedin,
  FaCopy,
  FaCheck,
} from 'react-icons/fa';
import { PROFILE } from '../data/portfolioData';

export default function Contact() {
  const [copiedField, setCopiedField] = useState(null);
  const year = new Date().getFullYear();

  const handleCopy = (field, value) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(value).catch(() => {});
    }
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 1800);
  };

  return (
    <section id="contact" className="py-4 sm:py-6">
      <div className="mb-6 border-b border-white/10 pb-4 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-red-400/85">
            Chapter 06 // Direct Signal
          </span>
          <h2 className="font-stencil text-3xl sm:text-4xl tracking-[0.06em] text-neutral-100 mt-1">
            CONTACT
          </h2>
        </div>
        <span className="font-mono text-xs tracking-[0.16em] text-neutral-400 uppercase">
          Maiduguri, Nigeria
        </span>
      </div>

      <div className="grid md:grid-cols-2 gap-5 mb-8">
        {/* Contact Info */}
        <div className="bg-[#08090c]/82 border border-white/10 backdrop-blur-md p-6 shadow-xl shadow-black/40">
          <h3 className="text-sm font-bold tracking-[0.16em] uppercase text-neutral-100 mb-5 border-b border-white/10 pb-3">
            Direct Channels
          </h3>

          <div className="space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <FaEnvelope className="w-4 h-4 text-neutral-400 mt-1 shrink-0" />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-500">Email</p>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="text-sm text-neutral-200 hover:text-white transition-colors break-all"
                  >
                    {PROFILE.email}
                  </a>
                </div>
              </div>
              <button
                onClick={() => handleCopy('email', PROFILE.email)}
                title="Copy email"
                className="p-2 border border-white/10 hover:border-white/35 text-neutral-400 hover:text-white transition-colors"
              >
                {copiedField === 'email' ? <FaCheck className="w-3.5 h-3.5 text-neutral-100" /> : <FaCopy className="w-3.5 h-3.5" />}
              </button>
            </div>

            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <FaPhone className="w-4 h-4 text-neutral-400 mt-1 shrink-0" />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-500">Phone</p>
                  <a
                    href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                    className="text-sm text-neutral-200 hover:text-white transition-colors"
                  >
                    {PROFILE.phone}
                  </a>
                </div>
              </div>
              <button
                onClick={() => handleCopy('phone', PROFILE.phone)}
                title="Copy phone"
                className="p-2 border border-white/10 hover:border-white/35 text-neutral-400 hover:text-white transition-colors"
              >
                {copiedField === 'phone' ? <FaCheck className="w-3.5 h-3.5 text-neutral-100" /> : <FaCopy className="w-3.5 h-3.5" />}
              </button>
            </div>

            <div className="flex items-start gap-3">
              <FaMapMarkerAlt className="w-4 h-4 text-neutral-400 mt-1 shrink-0" />
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-500">Location</p>
                <p className="text-sm text-neutral-200">{PROFILE.location}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <FaGithub className="w-4 h-4 text-neutral-400 mt-1 shrink-0" />
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-500">GitHub</p>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-neutral-200 hover:text-white transition-colors"
                >
                  {PROFILE.githubLabel}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <FaLinkedin className="w-4 h-4 text-neutral-400 mt-1 shrink-0" />
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-500">LinkedIn</p>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-neutral-200 hover:text-white transition-colors break-all"
                >
                  {PROFILE.linkedinLabel}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Download CV Dossier */}
        <div className="bg-[#08090c]/88 border border-white/15 backdrop-blur-md p-6 sm:p-8 flex flex-col justify-between shadow-xl shadow-black/40 relative overflow-hidden">
          <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-red-900/20 blur-3xl pointer-events-none" />

          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-red-400/90">
              Dossier File // PDF
            </span>
            <h3 className="font-stencil text-2xl sm:text-3xl tracking-[0.06em] text-neutral-100 mt-2 mb-3">
              DOWNLOAD CV
            </h3>
            <p className="text-sm text-neutral-300 leading-relaxed mb-6 font-light">
              Complete resume covering B.Sc. Computer Engineering (Second Class Upper), Zurfi Mining &amp; Transcorp Hilton experience, TS Academy SIEM/SOC training, HNGi13 Finalist, and WalletEase.
            </p>
          </div>

          <a
            href={PROFILE.cvUrl}
            download={PROFILE.cvFilename}
            className="w-full bg-neutral-100 hover:bg-white text-[#08090c] px-6 py-3.5 font-sans text-xs font-bold tracking-[0.2em] uppercase flex items-center justify-center gap-2.5 transition-all brush-highlight"
          >
            <span>Download Resume (PDF)</span>
            <FaDownload className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      <div className="text-center font-mono text-[11px] tracking-[0.14em] text-neutral-500 pt-4 border-t border-white/10 uppercase">
        &copy; {year} {PROFILE.name} &bull; Backend Developer &amp; SOC Analyst
      </div>
    </section>
  );
}
