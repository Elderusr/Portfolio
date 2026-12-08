import { useEffect, useRef, useContext } from 'react';
import PropTypes from 'prop-types';
import ThemeContext from '../ThemeContext';

class DustParticle {
  constructor(width, height) {
    this.width = width;
    this.height = height;
    this.reset(true);
  }

  setBounds(width, height) {
    this.width = width;
    this.height = height;
  }

  reset(initial = false) {
    this.x = Math.random() * this.width;
    this.y = initial ? Math.random() * this.height : this.height + 10;
    this.size = Math.random() * 1.8 + 0.4;
    this.speedX = (Math.random() - 0.45) * 0.28;
    this.speedY = -(Math.random() * 0.25 + 0.08);
    this.opacity = Math.random() * 0.38 + 0.08;
    this.isEmber = Math.random() < 0.14;
  }

  update(mouse) {
    this.x += this.speedX;
    this.y += this.speedY;

    if (this.x > this.width + 10) this.x = -10;
    if (this.x < -10) this.x = this.width + 10;
    if (this.y < -10) this.reset(false);

    if (mouse.x !== null) {
      const dx = mouse.x - this.x;
      const dy = mouse.y - this.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < mouse.radius) {
        const force = (mouse.radius - dist) / mouse.radius;
        this.x -= dx * force * 0.012;
        this.y -= dy * force * 0.012;
      }
    }
  }

  draw(ctx, isDark) {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    if (this.isEmber) {
      ctx.fillStyle = isDark
        ? `rgba(220, 38, 38, ${this.opacity * 0.65})`
        : `rgba(185, 28, 28, ${this.opacity * 0.45})`;
    } else {
      ctx.fillStyle = isDark
        ? `rgba(229, 231, 235, ${this.opacity})`
        : `rgba(31, 41, 55, ${this.opacity * 0.5})`;
    }
    ctx.fill();
  }
}

export default function ParticlesBackground({ count = 48 }) {
  const canvasRef = useRef(null);
  const { theme } = useContext(ThemeContext);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationId;
    let particles = [];
    const mouse = { x: null, y: null, radius: 130 };

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      particles.forEach((p) => p.setBounds(canvas.width, canvas.height));
    };

    const init = () => {
      particles = [];
      for (let i = 0; i < count; i++) {
        particles.push(new DustParticle(canvas.width, canvas.height));
      }
    };

    const animate = () => {
      const isDark = theme === 'dark';
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.update(mouse);
        p.draw(ctx, isDark);
      });
      animationId = requestAnimationFrame(animate);
    };

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const handleMouseLeave = () => {
      mouse.x = null;
      mouse.y = null;
    };

    resize();
    init();
    animate();

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [theme, count]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none"
      style={{ zIndex: 0 }}
    />
  );
}

ParticlesBackground.propTypes = {
  count: PropTypes.number,
};
