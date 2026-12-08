import { useRef, useCallback } from 'react';
import PropTypes from 'prop-types';

export default function TiltCard({
  children,
  className = '',
  maxTilt = 10,
  perspective = 1000,
  scale = 1.01,
  glare = true,
}) {
  const cardRef = useRef(null);
  const glareRef = useRef(null);

  const handleMouseMove = useCallback(
    (e) => {
      const card = cardRef.current;
      if (!card) return;

      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -maxTilt;
      const rotateY = ((x - centerX) / centerX) * maxTilt;

      card.style.transform = `perspective(${perspective}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(${scale}, ${scale}, ${scale})`;

      if (glare && glareRef.current) {
        const glareX = (x / rect.width) * 100;
        const glareY = (y / rect.height) * 100;
        glareRef.current.style.background = `radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.08) 0%, transparent 60%)`;
        glareRef.current.style.opacity = '1';
      }

      const shadowX = (rotateY / maxTilt) * 16;
      const shadowY = (rotateX / maxTilt) * 16;
      card.style.boxShadow = `${shadowX}px ${shadowY}px 28px rgba(0,0,0,0.45)`;
    },
    [maxTilt, perspective, scale, glare]
  );

  const handleMouseLeave = useCallback(() => {
    const card = cardRef.current;
    if (!card) return;

    card.style.transform = `perspective(${perspective}px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
    card.style.boxShadow = '';

    if (glare && glareRef.current) {
      glareRef.current.style.opacity = '0';
    }
  }, [perspective, glare]);

  return (
    <div
      ref={cardRef}
      className={`relative transition-transform duration-200 ease-out will-change-transform ${className}`}
      style={{
        transformStyle: 'preserve-3d',
        transition: 'transform 0.2s ease-out, box-shadow 0.2s ease-out',
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {glare && (
        <div
          ref={glareRef}
          className="absolute inset-0 pointer-events-none transition-opacity duration-300 z-10"
          style={{ opacity: 0 }}
        />
      )}
      <div className="relative h-full" style={{ transform: 'translateZ(16px)' }}>
        {children}
      </div>
    </div>
  );
}

TiltCard.propTypes = {
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
  maxTilt: PropTypes.number,
  perspective: PropTypes.number,
  scale: PropTypes.number,
  glare: PropTypes.bool,
};
