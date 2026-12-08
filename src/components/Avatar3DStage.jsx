import { useEffect, useRef, useState } from 'react';
import PropTypes from 'prop-types';

const GRID_SIZE = 32;
const CELL_PX = 23;
const BG_THRESHOLD = 165;

function buildVoxelModel(img) {
  const offscreen = document.createElement('canvas');
  offscreen.width = img.width;
  offscreen.height = img.height;
  const octx = offscreen.getContext('2d', { willReadFrequently: true });
  octx.drawImage(img, 0, 0);

  const data = octx.getImageData(0, 0, img.width, img.height).data;
  const cells = [];

  for (let gy = 0; gy < GRID_SIZE; gy++) {
    for (let gx = 0; gx < GRID_SIZE; gx++) {
      const px = Math.min(img.width - 1, gx * CELL_PX + Math.floor(CELL_PX / 2));
      const py = Math.min(img.height - 1, gy * CELL_PX + Math.floor(CELL_PX / 2));
      const idx = (py * img.width + px) * 4;
      const r = data[idx];
      const g = data[idx + 1];
      const b = data[idx + 2];
      const lum = 0.299 * r + 0.587 * g + 0.114 * b;

      if (lum <= BG_THRESHOLD) {
        // Assign layered 3D depth based on silhouette region (laptop, legs, torso/hoodie)
        const isLaptop = gy >= 15 && gy <= 20 && gx <= 13;
        const isLegs = gy >= 21 && gy <= 26;
        const isHands = gy >= 18 && gy <= 20 && gx >= 14 && gx <= 18;
        let depthLayers = [-1, 0, 1];
        let zOffset = 0;

        if (isLaptop) {
          depthLayers = [0.6, 1.6, 2.5];
          zOffset = 1.4;
        } else if (isLegs) {
          depthLayers = [-0.8, 0.2, 1.2, 2.0];
          zOffset = 0.7;
        } else if (isHands) {
          depthLayers = [0, 1.0, 1.8];
          zOffset = 0.8;
        }

        // Map dark pixel luminance to high-contrast charcoal/silver voxel tones
        const tone = Math.max(24, Math.min(190, Math.round(lum * 1.08)));

        cells.push({
          gx,
          gy,
          x: gx - 14.5,
          y: gy - 16.5,
          zOffset,
          depthLayers,
          tone,
          isLaptop,
        });
      }
    }
  }

  return cells;
}

function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val));
}

function shadeRgb(base, factor, redBoost = 0) {
  const r = clamp(Math.round(base * factor + redBoost), 10, 245);
  const g = clamp(Math.round(base * factor), 10, 245);
  const b = clamp(Math.round(base * factor + (factor > 1 ? 6 : 0)), 10, 248);
  return `rgb(${r},${g},${b})`;
}

export default function Avatar3DStage({ interactive = true, dimmed = false, onPulse }) {
  const canvasRef = useRef(null);
  const voxelsRef = useRef([]);
  const [loaded, setLoaded] = useState(false);

  const stateRef = useRef({
    yaw: -0.22,
    pitch: 0.12,
    targetYaw: -0.22,
    targetPitch: 0.12,
    pointerYaw: 0,
    pointerPitch: 0,
    dragging: false,
    lastX: 0,
    lastY: 0,
    dragDistance: 0,
    pulseTime: -10,
  });

  // Load and parse /avatar.png into 3D voxel geometry
  useEffect(() => {
    let active = true;
    const img = new Image();
    img.src = '/avatar.png';
    img.onload = () => {
      if (!active) return;
      voxelsRef.current = buildVoxelModel(img);
      setLoaded(true);
    };
    return () => {
      active = false;
    };
  }, []);

  // Global mouse parallax so the 3D avatar subtly tracks cursor across the menu
  useEffect(() => {
    const handleGlobalMove = (e) => {
      const s = stateRef.current;
      if (s.dragging) return;
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      s.pointerYaw = nx * 0.24;
      s.pointerPitch = -ny * 0.14;
    };

    window.addEventListener('mousemove', handleGlobalMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleGlobalMove);
  }, []);

  // 60fps 3D Software Projection + Painter's Algorithm Renderer
  useEffect(() => {
    if (!loaded) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let rafId;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const project = (x, y, z, cosY, sinY, cosX, sinX, scale, cx, cy) => {
      // Rotate around Y (yaw)
      const x1 = x * cosY - z * sinY;
      const z1 = x * sinY + z * cosY;
      // Rotate around X (pitch)
      const y2 = y * cosX - z1 * sinX;
      const z2 = y * sinX + z1 * cosX;

      const fov = 42;
      const perspective = fov / (fov + z2);
      return {
        sx: cx + x1 * scale * perspective,
        sy: cy + y2 * scale * perspective,
        z: z2,
        p: perspective,
      };
    };

    const render = (nowMs) => {
      const now = nowMs * 0.001;
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      ctx.clearRect(0, 0, w, h);

      const s = stateRef.current;
      // Smooth spring return when not dragging
      const idleBreathYaw = Math.sin(now * 0.7) * 0.05;
      const idleBreathY = Math.sin(now * 1.4) * 0.18;

      if (!s.dragging) {
        s.targetYaw = -0.22 + s.pointerYaw + idleBreathYaw;
        s.targetPitch = 0.1 + s.pointerPitch;
      }

      s.yaw += (s.targetYaw - s.yaw) * 0.08;
      s.pitch += (s.targetPitch - s.pitch) * 0.08;

      const cosY = Math.cos(s.yaw);
      const sinY = Math.sin(s.yaw);
      const cosX = Math.cos(s.pitch);
      const sinX = Math.sin(s.pitch);

      const unitScale = Math.min(w, h) * 0.0255;
      const cx = w * 0.5;
      const cy = h * 0.5 + idleBreathY * unitScale * 0.4;

      // Subtle atmospheric aura & ground shadow beneath the 3D coder
      const auraGrad = ctx.createRadialGradient(cx, cy, unitScale * 2, cx, cy, unitScale * 18);
      auraGrad.addColorStop(0, 'rgba(153, 27, 27, 0.22)');
      auraGrad.addColorStop(0.55, 'rgba(30, 41, 59, 0.12)');
      auraGrad.addColorStop(1, 'rgba(8, 9, 12, 0)');
      ctx.fillStyle = auraGrad;
      ctx.fillRect(0, 0, w, h);

      // Perspective floor grid under avatar
      ctx.save();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.045)';
      ctx.lineWidth = 1;
      const floorY = 12.2;
      for (let gx = -16; gx <= 16; gx += 4) {
        const a = project(gx, floorY, -14, cosY, sinY, cosX, sinX, unitScale, cx, cy);
        const b = project(gx, floorY, 14, cosY, sinY, cosX, sinX, unitScale, cx, cy);
        ctx.beginPath();
        ctx.moveTo(a.sx, a.sy);
        ctx.lineTo(b.sx, b.sy);
        ctx.stroke();
      }
      for (let gz = -14; gz <= 14; gz += 4) {
        const a = project(-16, floorY, gz, cosY, sinY, cosX, sinX, unitScale, cx, cy);
        const b = project(16, floorY, gz, cosY, sinY, cosX, sinX, unitScale, cx, cy);
        ctx.beginPath();
        ctx.moveTo(a.sx, a.sy);
        ctx.lineTo(b.sx, b.sy);
        ctx.stroke();
      }
      ctx.restore();

      const pulseAge = now - s.pulseTime;
      const pulseActive = pulseAge >= 0 && pulseAge < 1.3;

      // Collect all 3D voxels to sort back-to-front
      const cubes = [];
      const voxels = voxelsRef.current;

      for (let i = 0; i < voxels.length; i++) {
        const v = voxels[i];
        let waveZ = 0;
        let pulseBoost = 0;

        if (pulseActive) {
          const distFromCenter = Math.hypot(v.x, v.y);
          const waveFront = pulseAge * 28;
          const delta = Math.abs(distFromCenter - waveFront);
          if (delta < 3.2) {
            const strength = 1 - delta / 3.2;
            waveZ = strength * 2.4;
            pulseBoost = strength * 75;
          }
        }

        for (let l = 0; l < v.depthLayers.length; l++) {
          const zCenter = v.depthLayers[l] + waveZ;
          const proj = project(v.x, v.y, zCenter, cosY, sinY, cosX, sinX, unitScale, cx, cy);
          cubes.push({
            x: v.x,
            y: v.y,
            z: zCenter,
            depth: proj.z,
            tone: v.tone,
            pulseBoost,
            isLaptop: v.isLaptop,
            isFrontLayer: l === v.depthLayers.length - 1,
          });
        }
      }

      // Painter's sort: farthest first
      cubes.sort((a, b) => b.depth - a.depth);

      const half = 0.52;
      for (let i = 0; i < cubes.length; i++) {
        const c = cubes[i];
        const x0 = c.x - half;
        const x1 = c.x + half;
        const y0 = c.y - half;
        const y1 = c.y + half;
        const z0 = c.z - half;
        const z1 = c.z + half;

        // Project 8 corners of the voxel cube
        const p000 = project(x0, y0, z0, cosY, sinY, cosX, sinX, unitScale, cx, cy);
        const p100 = project(x1, y0, z0, cosY, sinY, cosX, sinX, unitScale, cx, cy);
        const p110 = project(x1, y1, z0, cosY, sinY, cosX, sinX, unitScale, cx, cy);
        const p010 = project(x0, y1, z0, cosY, sinY, cosX, sinX, unitScale, cx, cy);

        const p001 = project(x0, y0, z1, cosY, sinY, cosX, sinX, unitScale, cx, cy);
        const p101 = project(x1, y0, z1, cosY, sinY, cosX, sinX, unitScale, cx, cy);
        const p111 = project(x1, y1, z1, cosY, sinY, cosX, sinX, unitScale, cx, cy);
        const p011 = project(x0, y1, z1, cosY, sinY, cosX, sinX, unitScale, cx, cy);

        const redRim = c.isFrontLayer ? 12 + c.pulseBoost * 0.45 : 4;

        // Top face (visible when pitch > 0)
        if (s.pitch >= -0.05) {
          ctx.fillStyle = shadeRgb(c.tone + c.pulseBoost, 1.24, redRim);
          ctx.beginPath();
          ctx.moveTo(p000.sx, p000.sy);
          ctx.lineTo(p100.sx, p100.sy);
          ctx.lineTo(p101.sx, p101.sy);
          ctx.lineTo(p001.sx, p001.sy);
          ctx.closePath();
          ctx.fill();
        } else {
          // Bottom face
          ctx.fillStyle = shadeRgb(c.tone, 0.65, 2);
          ctx.beginPath();
          ctx.moveTo(p010.sx, p010.sy);
          ctx.lineTo(p110.sx, p110.sy);
          ctx.lineTo(p111.sx, p111.sy);
          ctx.lineTo(p011.sx, p011.sy);
          ctx.closePath();
          ctx.fill();
        }

        // Side face (left or right depending on yaw)
        if (sinY <= 0) {
          ctx.fillStyle = shadeRgb(c.tone + c.pulseBoost * 0.4, 0.78, 8);
          ctx.beginPath();
          ctx.moveTo(p100.sx, p100.sy);
          ctx.lineTo(p110.sx, p110.sy);
          ctx.lineTo(p111.sx, p111.sy);
          ctx.lineTo(p101.sx, p101.sy);
          ctx.closePath();
          ctx.fill();
        } else {
          ctx.fillStyle = shadeRgb(c.tone + c.pulseBoost * 0.4, 0.86, 10);
          ctx.beginPath();
          ctx.moveTo(p000.sx, p000.sy);
          ctx.lineTo(p010.sx, p010.sy);
          ctx.lineTo(p011.sx, p011.sy);
          ctx.lineTo(p001.sx, p001.sy);
          ctx.closePath();
          ctx.fill();
        }

        // Front face (+Z) or Back face (-Z)
        const frontFace = cosY >= 0 ? [p001, p101, p111, p011] : [p000, p100, p110, p010];
        const laptopBoost = c.isLaptop && c.isFrontLayer ? 12 : 0;
        ctx.fillStyle = shadeRgb(c.tone + c.pulseBoost + laptopBoost, 1.04, c.pulseBoost * 0.35);
        ctx.beginPath();
        ctx.moveTo(frontFace[0].sx, frontFace[0].sy);
        ctx.lineTo(frontFace[1].sx, frontFace[1].sy);
        ctx.lineTo(frontFace[2].sx, frontFace[2].sy);
        ctx.lineTo(frontFace[3].sx, frontFace[3].sy);
        ctx.closePath();
        ctx.fill();
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [loaded]);

  const handlePointerDown = (e) => {
    if (!interactive) return;
    const s = stateRef.current;
    s.dragging = true;
    s.lastX = e.clientX;
    s.lastY = e.clientY;
    s.dragDistance = 0;
    if (e.currentTarget.setPointerCapture) {
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        // Ignore capture errors
      }
    }
  };

  const handlePointerMove = (e) => {
    if (!interactive) return;
    const s = stateRef.current;
    if (!s.dragging) return;
    const dx = e.clientX - s.lastX;
    const dy = e.clientY - s.lastY;
    s.lastX = e.clientX;
    s.lastY = e.clientY;
    s.dragDistance += Math.hypot(dx, dy);

    s.targetYaw = clamp(s.targetYaw + dx * 0.009, -1.25, 1.25);
    s.targetPitch = clamp(s.targetPitch - dy * 0.007, -0.55, 0.55);
  };

  const handlePointerUp = (e) => {
    if (!interactive) return;
    const s = stateRef.current;
    if (!s.dragging) return;
    s.dragging = false;

    if (s.dragDistance < 8) {
      s.pulseTime = performance.now() * 0.001;
      if (onPulse) onPulse();
    }

    if (e.currentTarget.releasePointerCapture) {
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore release errors
      }
    }
  };

  return (
    <div
      className={`relative w-full h-full transition-opacity duration-500 ${
        dimmed ? 'opacity-30' : 'opacity-100'
      }`}
    >
      <canvas
        ref={canvasRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        aria-label="Interactive 3D pixel avatar"
        className={`w-full h-full block touch-none ${
          interactive ? 'cursor-grab active:cursor-grabbing' : 'pointer-events-none'
        }`}
      />
    </div>
  );
}

Avatar3DStage.propTypes = {
  interactive: PropTypes.bool,
  dimmed: PropTypes.bool,
  onPulse: PropTypes.func,
};
