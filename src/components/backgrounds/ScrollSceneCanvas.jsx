// ScrollSceneCanvas.jsx – Scroll-controlled particle convergence, vascular flow, harmonic valve rings, & atmospheric motion canvas
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const VARIANT_PALETTES = {
  light: {
    primary: '0, 91, 148',
    secondary: '9, 124, 124',
    accent: '184, 130, 28',
    glowAlpha: 0.24,
    lineAlpha: 0.14,
    particleAlpha: 0.48,
  },
  dark: {
    primary: '126, 200, 240',
    secondary: '56, 206, 198',
    accent: '240, 201, 117',
    glowAlpha: 0.28,
    lineAlpha: 0.16,
    particleAlpha: 0.6,
  },
};

function createParticles(count, seedOffset = 0) {
  const items = [];
  for (let i = 0; i < count; i += 1) {
    const t = (i + 1 + seedOffset * 17) * 2.399963229728653; // Golden angle distribution
    const radiusFactor = 0.22 + ((i * 37) % 100) / 130;
    const angle = (i * 0.61803398875 * Math.PI * 2 + seedOffset) % (Math.PI * 2);
    items.push({
      id: i,
      // Dispersed normalized coordinates (0..1)
      restX: 0.5 + Math.cos(t) * Math.min(0.47, radiusFactor * 0.52),
      restY: 0.5 + Math.sin(t * 1.13) * Math.min(0.45, radiusFactor * 0.48),
      // Gathered orbital constellation coordinates near focal center
      targetAngle: angle,
      targetRing: 0.08 + (i % 5) * 0.045,
      size: 1.5 + (i % 4) * 0.85,
      phase: i * 0.47,
      speed: 0.45 + (i % 6) * 0.14,
      tone: i % 5 === 0 ? 'accent' : i % 2 === 0 ? 'secondary' : 'primary',
    });
  }
  return items;
}

export default function ScrollSceneCanvas({
  variant = 'cardiac-particles',
  theme = 'light',
  className = '',
  focalX = 0.5,
  focalY = 0.5,
  density = 1,
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const triggerEl = canvas.closest('section, footer, .sec-bg-host') || canvas.parentElement;
    if (!triggerEl) return undefined;

    const ctx2d = canvas.getContext('2d', { alpha: true });
    if (!ctx2d) return undefined;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
    const baseCount = isMobile ? 28 : 54;
    const count = Math.max(18, Math.round(baseCount * density));
    const particles = createParticles(count, variant.length);
    const palette = VARIANT_PALETTES[theme] || VARIANT_PALETTES.light;

    const state = {
      width: 1,
      height: 1,
      dpr: 1,
      progress: 0.25,
      smoothProgress: 0.25,
      direction: 1,
      velocityBoost: 0,
      time: 0,
      visible: false,
      pointerX: -999,
      pointerY: -999,
      rafId: null,
    };

    const resize = () => {
      const rect = triggerEl.getBoundingClientRect();
      state.width = Math.max(1, Math.round(rect.width));
      state.height = Math.max(1, Math.round(rect.height));
      state.dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = Math.round(state.width * state.dpr);
      canvas.height = Math.round(state.height * state.dpr);
      ctx2d.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);
    };

    const drawCardiacParticles = (p, gather, w, h, t) => {
      const cx = w * focalX;
      const cy = h * focalY;
      const minDim = Math.min(w, h);

      // Ambient radial atmospheric glow scaled by gather factor
      const glowRadius = minDim * (0.34 + (1 - gather) * 0.2);
      const grad = ctx2d.createRadialGradient(cx, cy, 8, cx, cy, glowRadius);
      grad.addColorStop(0, `rgba(${palette.primary}, ${palette.glowAlpha * (0.45 + gather * 0.55)})`);
      grad.addColorStop(0.55, `rgba(${palette.secondary}, ${palette.glowAlpha * 0.35})`);
      grad.addColorStop(1, `rgba(${palette.primary}, 0)`);
      ctx2d.fillStyle = grad;
      ctx2d.fillRect(0, 0, w, h);

      const positions = [];
      for (let i = 0; i < particles.length; i += 1) {
        const pt = particles[i];
        const driftX = Math.sin(t * pt.speed + pt.phase) * 14 * (1 - gather * 0.45);
        const driftY = Math.cos(t * pt.speed * 0.85 + pt.phase) * 14 * (1 - gather * 0.45);

        const dispersedX = pt.restX * w + driftX;
        const dispersedY = pt.restY * h + driftY;

        const spin = pt.targetAngle + t * 0.22 * (i % 2 === 0 ? 1 : -1) + p * 2.2;
        const ringRadius = minDim * pt.targetRing * (1.25 - gather * 0.22);
        const gatheredX = cx + Math.cos(spin) * ringRadius * 1.15;
        const gatheredY = cy + Math.sin(spin) * ringRadius * 0.92;

        let x = dispersedX + (gatheredX - dispersedX) * gather;
        let y = dispersedY + (gatheredY - dispersedY) * gather;

        // Gentle cursor repulsion/interaction when hovering section
        if (state.pointerX >= 0) {
          const dx = x - state.pointerX;
          const dy = y - state.pointerY;
          const dist = Math.hypot(dx, dy);
          if (dist > 1 && dist < 130) {
            const push = ((130 - dist) / 130) * 18;
            x += (dx / dist) * push;
            y += (dy / dist) * push;
          }
        }

        positions.push({ x, y, pt });
      }

      // Connect nearby particles into vascular filaments
      ctx2d.lineWidth = 0.9;
      for (let i = 0; i < positions.length; i += 1) {
        const a = positions[i];
        for (let j = i + 1; j < Math.min(i + 6, positions.length); j += 1) {
          const b = positions[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < 135) {
            const alpha = (1 - dist / 135) * palette.lineAlpha * (0.45 + gather * 0.85);
            ctx2d.strokeStyle = `rgba(${palette.primary}, ${alpha.toFixed(3)})`;
            ctx2d.beginPath();
            ctx2d.moveTo(a.x, a.y);
            ctx2d.lineTo(b.x, b.y);
            ctx2d.stroke();
          }
        }
      }

      // Render crisp illuminated microspheres
      for (let i = 0; i < positions.length; i += 1) {
        const { x, y, pt } = positions[i];
        const rgb = palette[pt.tone];
        const pulse = 0.85 + 0.22 * Math.sin(t * 2.1 + pt.phase);
        const r = pt.size * pulse * (0.9 + gather * 0.35);

        ctx2d.fillStyle = `rgba(${rgb}, ${(palette.particleAlpha * (0.65 + gather * 0.35)).toFixed(3)})`;
        ctx2d.beginPath();
        ctx2d.arc(x, y, r, 0, Math.PI * 2);
        ctx2d.fill();

        if (i % 4 === 0) {
          ctx2d.strokeStyle = `rgba(${rgb}, ${(palette.lineAlpha * 0.8).toFixed(3)})`;
          ctx2d.lineWidth = 1;
          ctx2d.beginPath();
          ctx2d.arc(x, y, r * 2.4, 0, Math.PI * 2);
          ctx2d.stroke();
        }
      }
    };

    const drawVascularFlow = (p, gather, w, h, t) => {
      const lanes = isMobile ? 3 : 5;
      const travel = p * Math.PI * 3.5 + t * 0.55;

      for (let lane = 0; lane < lanes; lane += 1) {
        const baseY = h * (0.18 + lane * (0.64 / Math.max(1, lanes - 1)));
        const amp = (16 + lane * 6) * (0.75 + gather * 0.55);
        const rgb = lane % 2 === 0 ? palette.primary : palette.secondary;

        ctx2d.strokeStyle = `rgba(${rgb}, ${(palette.lineAlpha * (0.6 + gather * 0.65)).toFixed(3)})`;
        ctx2d.lineWidth = lane === 2 ? 1.8 : 1.15;
        ctx2d.beginPath();

        const steps = 36;
        for (let s = 0; s <= steps; s += 1) {
          const u = s / steps;
          const x = u * w;
          const y =
            baseY +
            Math.sin(u * Math.PI * 2.5 + travel + lane * 0.85) * amp +
            Math.cos(u * Math.PI * 5 - travel * 0.6) * (amp * 0.24);
          if (s === 0) ctx2d.moveTo(x, y);
          else ctx2d.lineTo(x, y);
        }
        ctx2d.stroke();

        // Flowing lumen corpuscles along each channel (direction reverses cleanly with scroll!)
        const nodesOnLane = 5;
        for (let k = 0; k < nodesOnLane; k += 1) {
          const rawU = ((k / nodesOnLane) + p * (0.65 + lane * 0.12) + t * 0.04) % 1;
          const u = rawU < 0 ? rawU + 1 : rawU;
          const x = u * w;
          const y =
            baseY +
            Math.sin(u * Math.PI * 2.5 + travel + lane * 0.85) * amp +
            Math.cos(u * Math.PI * 5 - travel * 0.6) * (amp * 0.24);
          const r = 2.4 + (k % 2) * 1.2 + gather * 1.1;

          ctx2d.fillStyle = `rgba(${k % 3 === 0 ? palette.accent : rgb}, ${palette.particleAlpha.toFixed(3)})`;
          ctx2d.beginPath();
          ctx2d.arc(x, y, r, 0, Math.PI * 2);
          ctx2d.fill();
        }
      }
    };

    const drawValveHarmonics = (p, gather, w, h, t) => {
      const cx = w * focalX;
      const cy = h * focalY;
      const maxR = Math.min(w, h) * 0.44;
      const rings = 5;

      for (let i = 1; i <= rings; i += 1) {
        const baseR = (maxR / rings) * i;
        // Contracts tightly at peak visibility (gather -> 1) and spreads outward on exit/scroll up
        const radius = baseR * (1.24 - gather * 0.28) + Math.sin(t * 1.4 + i) * 3;
        const rot = p * Math.PI * (i % 2 === 0 ? 1.4 : -1.1) + t * 0.15 * (i % 2 === 0 ? 1 : -1);
        const rgb = i === 3 ? palette.accent : i % 2 === 0 ? palette.secondary : palette.primary;

        ctx2d.save();
        ctx2d.translate(cx, cy);
        ctx2d.rotate(rot);

        ctx2d.strokeStyle = `rgba(${rgb}, ${(palette.lineAlpha * (0.55 + gather * 0.65)).toFixed(3)})`;
        ctx2d.lineWidth = i === 2 ? 1.6 : 1.05;
        ctx2d.setLineDash(i % 2 === 0 ? [8, 12] : [24, 10]);
        ctx2d.beginPath();
        ctx2d.arc(0, 0, Math.max(12, radius), 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.setLineDash([]);

        // Orbital valve leaflet nodes
        const nodeCount = 4 + i * 2;
        for (let n = 0; n < nodeCount; n += 1) {
          const a = (n / nodeCount) * Math.PI * 2;
          const nx = Math.cos(a) * radius;
          const ny = Math.sin(a) * radius;
          ctx2d.fillStyle = `rgba(${rgb}, ${(palette.particleAlpha * 0.85).toFixed(3)})`;
          ctx2d.beginPath();
          ctx2d.arc(nx, ny, i === 3 ? 2.6 : 1.8, 0, Math.PI * 2);
          ctx2d.fill();
        }
        ctx2d.restore();
      }
    };

    const drawCineReel = (p, gather, w, h, t) => {
      // Sweeping medical cinema optical light-field reacting to scroll
      const beamX = w * (0.18 + p * 0.64);
      const beamY = h * (0.35 + Math.sin(p * Math.PI * 2) * 0.15);
      const g1 = ctx2d.createRadialGradient(beamX, beamY, 10, beamX, beamY, Math.max(w, h) * 0.55);
      g1.addColorStop(0, `rgba(${palette.primary}, ${(palette.glowAlpha * 0.85).toFixed(3)})`);
      g1.addColorStop(0.45, `rgba(${palette.secondary}, ${(palette.glowAlpha * 0.35).toFixed(3)})`);
      g1.addColorStop(1, `rgba(${palette.primary}, 0)`);
      ctx2d.fillStyle = g1;
      ctx2d.fillRect(0, 0, w, h);

      // Horizontal precision scan filaments + floating depth dust
      drawCardiacParticles(p, gather * 0.82, w, h, t);
    };

    const drawFooterHorizon = (p, gather, w, h, t) => {
      // Subtle cardiac horizon waves + rising illuminated micro-particles
      const waveY = h * 0.28;
      ctx2d.strokeStyle = `rgba(${palette.primary}, ${(palette.lineAlpha * (0.65 + gather * 0.55)).toFixed(3)})`;
      ctx2d.lineWidth = 1.4;
      ctx2d.beginPath();
      for (let s = 0; s <= 40; s += 1) {
        const u = s / 40;
        const x = u * w;
        const y = waveY + Math.sin(u * Math.PI * 3 + p * 4 + t * 0.7) * 14;
        if (s === 0) ctx2d.moveTo(x, y);
        else ctx2d.lineTo(x, y);
      }
      ctx2d.stroke();

      for (let i = 0; i < particles.length; i += 1) {
        const pt = particles[i];
        const x = pt.restX * w + Math.sin(t * pt.speed + pt.phase) * 18;
        const rise = ((pt.restY - p * 0.25 - t * 0.02 * pt.speed) % 1 + 1) % 1;
        const y = rise * h;
        const rgb = palette[pt.tone];
        ctx2d.fillStyle = `rgba(${rgb}, ${(palette.particleAlpha * (0.4 + gather * 0.5)).toFixed(3)})`;
        ctx2d.beginPath();
        ctx2d.arc(x, y, pt.size * 0.85, 0, Math.PI * 2);
        ctx2d.fill();
      }
    };

    const renderFrame = () => {
      const { width: w, height: h } = state;
      ctx2d.clearRect(0, 0, w, h);

      // Smoothly interpolate toward ScrollTrigger progress for silk-smooth bidirectional motion
      state.smoothProgress += (state.progress - state.smoothProgress) * 0.14;
      const p = state.smoothProgress;
      // Triangular gather envelope: 0 at edges -> 1 in sweet spot center -> reverses cleanly back to 0!
      const gather = Math.max(0, Math.sin(Math.min(1, Math.max(0, p)) * Math.PI));

      if (variant === 'vascular-flow') {
        drawVascularFlow(p, gather, w, h, state.time);
      } else if (variant === 'valve-harmonics') {
        drawValveHarmonics(p, gather, w, h, state.time);
      } else if (variant === 'cine-reel') {
        drawCineReel(p, gather, w, h, state.time);
      } else if (variant === 'footer-horizon') {
        drawFooterHorizon(p, gather, w, h, state.time);
      } else {
        drawCardiacParticles(p, gather, w, h, state.time);
      }
    };

    const tick = () => {
      if (!state.visible) {
        state.rafId = null;
        return;
      }
      state.time += 0.016 + state.velocityBoost * 0.01;
      state.velocityBoost *= 0.9;
      renderFrame();
      state.rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (prefersReduced) {
        renderFrame();
        return;
      }
      if (!state.rafId && state.visible) {
        state.rafId = window.requestAnimationFrame(tick);
      }
    };

    const stopLoop = () => {
      if (state.rafId) {
        window.cancelAnimationFrame(state.rafId);
        state.rafId = null;
      }
    };

    resize();

    const ro = new ResizeObserver(() => {
      resize();
      if (state.visible || prefersReduced) renderFrame();
    });
    ro.observe(triggerEl);

    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        state.visible = !!entry?.isIntersecting && !document.hidden;
        if (state.visible) startLoop();
        else stopLoop();
      },
      { rootMargin: '160px 0px' }
    );
    io.observe(triggerEl);

    const handleVisibility = () => {
      if (document.hidden) {
        state.visible = false;
        stopLoop();
      } else {
        const rect = triggerEl.getBoundingClientRect();
        state.visible = rect.bottom > -160 && rect.top < window.innerHeight + 160;
        if (state.visible) startLoop();
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);

    const handlePointerMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      state.pointerX = e.clientX - rect.left;
      state.pointerY = e.clientY - rect.top;
    };
    const handlePointerLeave = () => {
      state.pointerX = -999;
      state.pointerY = -999;
    };
    if (!isMobile && !prefersReduced) {
      triggerEl.addEventListener('pointermove', handlePointerMove, { passive: true });
      triggerEl.addEventListener('pointerleave', handlePointerLeave, { passive: true });
    }

    const st = ScrollTrigger.create({
      trigger: triggerEl,
      start: 'top bottom',
      end: 'bottom top',
      onUpdate: (self) => {
        state.progress = self.progress;
        state.direction = self.direction;
        state.velocityBoost = Math.min(1.5, Math.abs(self.getVelocity()) / 1800);
        if (prefersReduced) renderFrame();
      },
    });

    // Initial visibility check for immediate above-the-fold mount
    const initRect = triggerEl.getBoundingClientRect();
    if (initRect.bottom > -160 && initRect.top < window.innerHeight + 160) {
      state.visible = true;
      renderFrame();
      startLoop();
    }

    return () => {
      stopLoop();
      st.kill();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', handleVisibility);
      triggerEl.removeEventListener('pointermove', handlePointerMove);
      triggerEl.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, [variant, theme, focalX, focalY, density]);

  return (
    <canvas
      ref={canvasRef}
      className={`scroll-scene-canvas ${className}`.trim()}
      aria-hidden="true"
    />
  );
}
