import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { navLinks, profile } from '../data/site.js';

/** Thin reading-progress line at the top of the page. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 26, restDelta: 0.001 });
  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-accent via-accent-soft to-accent"
      style={{ scaleX }}
    />
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('home');
  const toggleRef = useRef(null);

  useEffect(() => {
    // Offsets are read once per resize, not on every scroll frame.
    let tops = [];
    let queued = false;

    const measure = () => {
      tops = navLinks.map(({ id }) => ({ id, top: document.getElementById(id)?.offsetTop ?? 0 }));
    };

    const update = () => {
      queued = false;
      const y = window.scrollY;
      // A section counts as current once its top passes the upper third of the
      // screen, so the link matches the section the reader can see.
      const probe = y + window.innerHeight * 0.35;
      let current = 'home';
      for (const s of tops) if (s.top <= probe) current = s.id;
      setScrolled((prev) => {
        const next = y > 24;
        return prev === next ? prev : next;
      });
      setActive((prev) => (prev === current ? prev : current));
    };

    const onScroll = () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(update);
    };

    measure();
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', measure);
    window.addEventListener('load', measure);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', measure);
      window.removeEventListener('load', measure);
    };
  }, []);

  // Close with Escape, and close if the window grows past the mobile breakpoint.
  // The panel is a dropdown, so it does not lock page scroll (a lock makes the
  // page jump when the scrollbar goes away).
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const mq = window.matchMedia('(min-width: 1024px)');
    const onWide = () => {
      if (mq.matches) setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    mq.addEventListener('change', onWide);
    return () => {
      window.removeEventListener('keydown', onKey);
      mq.removeEventListener('change', onWide);
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'border-b border-white/[0.06] bg-void/[0.88] backdrop-blur-xl' : 'bg-transparent'
      }`}
    >
      <nav aria-label="Main navigation" className="container-x flex h-[72px] items-center justify-between">
        <a href="#home" className="group flex items-center gap-2 font-mono text-sm text-white" aria-label="Go to home">
          <span className="text-accent transition-transform duration-300 group-hover:rotate-12">&lt;</span>
          <span className="tracking-tight">{profile.firstName}.dev</span>
          <span className="text-accent">/&gt;</span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                aria-current={active === link.id ? 'true' : undefined}
                className={`relative rounded-full px-3.5 py-2 text-[13px] transition-colors ${
                  active === link.id ? 'text-white' : 'text-slate-400 hover:text-slate-100'
                }`}
              >
                {active === link.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 -z-10 rounded-full border border-accent/25 bg-accent/[0.08]"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a href="#contact" className="hidden rounded-full border border-accent/30 bg-accent/[0.07] px-4 py-2 text-[13px] text-accent-soft transition-colors hover:bg-accent/[0.15] sm:inline-flex sm:items-center sm:gap-1.5">
            Hire me <ArrowUpRight size={14} aria-hidden="true" />
          </a>
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-slate-200 lg:hidden"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-white/[0.06] bg-void/95 lg:hidden"
          >
            <ul className="container-x grid gap-1 py-4">
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.id}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * i }}
                >
                  <a
                    href={`#${link.id}`}
                    onClick={() => setOpen(false)}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm ${
                      active === link.id ? 'bg-white/[0.05] text-accent-soft' : 'text-slate-300'
                    }`}
                  >
                    {link.label}
                    <span className="font-mono text-[11px] text-slate-600">0{i + 1}</span>
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
