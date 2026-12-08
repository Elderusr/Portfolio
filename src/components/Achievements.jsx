import { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { ACHIEVEMENTS } from '../data/portfolioData';

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

function MetricCard({ label, target, suffix, detail }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let frameId;
    const duration = 1100;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      setCount(Math.round(easeOutCubic(progress) * target));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [target]);

  return (
    <div className="bg-[#08090c]/82 border border-white/10 hover:border-white/25 backdrop-blur-md p-5 transition-colors">
      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-red-400/85">
        {detail}
      </span>
      <div className="font-stencil text-3xl text-neutral-100 mt-1 tabular-nums">
        {count}
        {suffix}
      </div>
      <p className="font-mono text-[11px] text-neutral-400 mt-1 uppercase tracking-[0.14em]">
        {label}
      </p>
    </div>
  );
}

MetricCard.propTypes = {
  label: PropTypes.string.isRequired,
  target: PropTypes.number.isRequired,
  suffix: PropTypes.string.isRequired,
  detail: PropTypes.string.isRequired,
};

export default function Achievements() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {ACHIEVEMENTS.map((item) => (
        <MetricCard
          key={item.label}
          label={item.label}
          target={item.target}
          suffix={item.suffix}
          detail={item.detail}
        />
      ))}
    </div>
  );
}
