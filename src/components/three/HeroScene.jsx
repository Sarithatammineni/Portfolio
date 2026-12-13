import { Suspense, useEffect, useRef, useState } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { useReducedMotion } from 'framer-motion';
import Workspace from './Workspace.jsx';

/** Picks a lighter scene on small screens or slow devices. */
function useQuality() {
  const [quality, setQuality] = useState('high');

  useEffect(() => {
    const media = window.matchMedia('(max-width: 767px)');
    const lowCpu = (navigator.hardwareConcurrency ?? 8) <= 4;
    const update = () => setQuality(media.matches || lowCpu ? 'low' : 'high');
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  return quality;
}

/**
 * Draws the scene at about 30 fps instead of every screen frame, and stops
 * completely when the panel is off screen. This keeps scrolling smooth on
 * slower machines without changing how the scene looks.
 */
function FrameLimiter({ visible }) {
  const invalidate = useThree((state) => state.invalidate);

  useEffect(() => {
    if (!visible) return;
    invalidate();
    const id = setInterval(invalidate, 33);
    const onPointer = () => invalidate();
    window.addEventListener('pointermove', onPointer, { passive: true });
    return () => {
      clearInterval(id);
      window.removeEventListener('pointermove', onPointer);
    };
  }, [visible, invalidate]);

  return null;
}

/** Pulls the camera back on narrow screens so the scene is not cropped. */
function ResponsiveCamera() {
  const { camera, size } = useThree();

  useEffect(() => {
    const aspect = size.width / Math.max(size.height, 1);
    // Very narrow panels (phones) need more distance, or the side badges clip.
    const distance = aspect < 1.25 ? 7.4 : 6.9;
    const fov = aspect < 1.25 ? 46 : 42;
    camera.position.set(0, 0.6, distance);
    camera.fov = fov;
    camera.updateProjectionMatrix();
  }, [camera, size.width, size.height]);

  return null;
}

/** Soft red glow, used when WebGL is missing or too slow for smooth scroll. */
function SceneFallback() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <div
        className="h-52 w-52 rounded-full bg-[radial-gradient(circle,rgba(255,59,48,0.28),rgba(255,59,48,0.08)_45%,transparent_70%)] blur-2xl"
        aria-hidden="true"
      />
    </div>
  );
}

export default function HeroScene() {
  const quality = useQuality();
  const reduced = useReducedMotion();
  const [failed, setFailed] = useState(false);
  const [slow, setSlow] = useState(false);
  const wrapRef = useRef(null);
  const [visible, setVisible] = useState(true);

  // If the device cannot draw the scene at a usable frame rate, show the
  // still glow instead, so the page keeps scrolling smoothly. A slow result is
  // measured twice, because page load can cause one short dip.
  useEffect(() => {
    if (failed) return;
    let frames = 0;
    let start = 0;
    let raf = 0;
    let attempts = 0;
    let timer = 0;

    const sample = () => {
      frames = 0;
      start = performance.now();
      const tick = (now) => {
        frames += 1;
        const elapsed = now - start;
        if (elapsed < 1200) {
          raf = requestAnimationFrame(tick);
          return;
        }
        const fps = (frames / elapsed) * 1000;
        attempts += 1;
        if (fps >= 30) return;
        if (attempts < 2) timer = setTimeout(sample, 600);
        else setSlow(true);
      };
      raf = requestAnimationFrame(tick);
    };

    timer = setTimeout(sample, 1400);
    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(raf);
    };
  }, [failed]);

  // The scene stops drawing when it leaves the screen, so the rest of the
  // page scrolls without paying for the render loop.
  useEffect(() => {
    const el = wrapRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      rootMargin: '100px',
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  if (failed || slow) return <SceneFallback />;

  return (
    <div ref={wrapRef} className="h-full w-full">
    <Canvas
      frameloop="demand"
      dpr={quality === 'high' ? [1, 1.3] : [1, 1.1]}
      camera={{ position: [0, 0.6, 6.9], fov: 42 }}
      gl={{ antialias: quality === 'high', alpha: true, powerPreference: 'high-performance' }}
      onCreated={({ gl }) => gl.setClearColor('#080808', 0)}
      onError={() => setFailed(true)}
      aria-hidden="true"
    >
      <Suspense fallback={null}>
        <FrameLimiter visible={visible} />
        <ResponsiveCamera />
        <Workspace quality={quality} reduced={Boolean(reduced)} />
      </Suspense>
    </Canvas>
    </div>
  );
}
