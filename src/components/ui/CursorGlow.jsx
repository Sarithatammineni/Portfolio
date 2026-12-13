import { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

/**
 * Soft accent light that follows the pointer.
 * Desktop only: it turns off for touch screens and reduced-motion users.
 */
export default function CursorGlow() {
  const reduced = useReducedMotion();
  const [active, setActive] = useState(false);
  const x = useMotionValue(-400);
  const y = useMotionValue(-400);
  const sx = useSpring(x, { stiffness: 90, damping: 20, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 90, damping: 20, mass: 0.4 });

  useEffect(() => {
    if (reduced) return;
    const fine = window.matchMedia('(pointer: fine)').matches;
    if (!fine) return;

    const onMove = (e) => {
      setActive(true);
      x.set(e.clientX);
      y.set(e.clientY);
    };
    const onLeave = () => setActive(false);

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [reduced, x, y]);

  if (reduced) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[5] hidden h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full lg:block"
      style={{
        x: sx,
        y: sy,
        opacity: active ? 1 : 0,
        background:
          'radial-gradient(circle, rgba(255,59,48,0.09) 0%, rgba(255,59,48,0.035) 38%, transparent 68%)',
        transition: 'opacity 500ms ease',
      }}
    />
  );
}
