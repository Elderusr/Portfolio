import { useEffect, useState, useCallback } from 'react';
import { FaArrowUp } from 'react-icons/fa';

export default function ScrollProgress() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);

  const handleScroll = useCallback(() => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    setScrollProgress(Math.min(progress, 100));
    setShowBackToTop(scrollTop > window.innerHeight * 0.6);
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    const rafId = requestAnimationFrame(handleScroll);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [handleScroll]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <div
        className="fixed top-0 left-0 h-[2px] z-[60] bg-gradient-to-r from-neutral-400 via-white to-red-400"
        style={{
          width: `${scrollProgress}%`,
          transition: 'width 50ms linear',
          willChange: 'width',
        }}
        role="progressbar"
        aria-valuenow={Math.round(scrollProgress)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Page scroll progress"
      />

      <button
        onClick={scrollToTop}
        aria-label="Scroll to top"
        className={`fixed bottom-14 right-8 z-50 w-10 h-10 flex items-center justify-center bg-neutral-100 text-[#08090c] shadow-lg transition-all duration-300 ease-out brush-highlight ${
          showBackToTop
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        <FaArrowUp className="w-3.5 h-3.5" />
      </button>
    </>
  );
}
