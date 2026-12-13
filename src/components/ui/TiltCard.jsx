import { useRef } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';

/**
 * 3D perspective tilt on pointer move.
 * Turns itself off for touch devices and reduced-motion users.
 */
export default function TiltCard({ children, className = '', strength = 8, glare = true }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const sx = useSpring(px, { stiffness: 140, damping: 18 });
  const sy = useSpring(py, { stiffness: 140, damping: 18 });
  const rotateY = useTransform(sx, [0, 1], [-strength, strength]);
  const rotateX = useTransform(sy, [0, 1], [strength, -strength]);
  const glowX = useTransform(sx, [0, 1], ['0%', '100%']);
  const glowY = useTransform(sy, [0, 1], ['0%', '100%']);

  const fine = typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches;
  const active = fine && !reduced;

  function onMove(e) {
    if (!active || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    px.set((e.clientX - rect.left) / rect.width);
    py.set((e.clientY - rect.top) / rect.height);
  }

  function reset() {
    px.set(0.5);
    py.set(0.5);
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={reset}
      style={active ? { rotateX, rotateY, transformPerspective: 1100 } : undefined}
      className={`relative ${className}`}
    >
      {children}
      {glare && active && (
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: `radial-gradient(300px circle at var(--mx) var(--my), rgba(255,59,48,0.12), transparent 62%)`,
            '--mx': glowX,
            '--my': glowY,
          }}
        />
      )}
    </motion.div>
  );
}
