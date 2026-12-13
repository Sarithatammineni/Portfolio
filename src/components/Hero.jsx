import { Suspense, lazy, useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Github, Linkedin, Mail, MapPin, Sparkles } from 'lucide-react';
import { hero, profile, socials } from '../data/site.js';
import TypingText from './ui/TypingText.jsx';

// Three.js is heavy, so the scene loads after the first paint.
const HeroScene = lazy(() => import('./three/HeroScene.jsx'));

function SceneFallback() {
  return (
    <div className="flex h-full w-full items-center justify-center" aria-hidden="true">
      <div className="relative flex h-32 w-56 items-center justify-center rounded-xl border border-white/[0.07] bg-panel/60 backdrop-blur-sm">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-600">loading workspace</span>
      </div>
    </div>
  );
}

const iconMap = { github: Github, linkedin: Linkedin, mail: Mail };

// Headline split into words, so each one can rise into place.
const HEADLINE_LINES = [
  [{ text: 'Building' }, { text: 'Digital' }, { text: 'Experiences,' }],
  [{ text: 'One Line of Code', gradient: true }, { text: 'at a Time.' }],
];

const EASE = [0.22, 1, 0.36, 1];

function Headline() {
  const reduced = useReducedMotion();
  return (
    <motion.h1
      initial={reduced ? false : 'hidden'}
      animate="show"
      variants={{ show: { transition: { staggerChildren: 0.055, delayChildren: 0.12 } } }}
      className="text-[2rem] leading-[1.12] tracking-tight sm:text-[2.6rem] lg:text-[3.25rem]"
    >
      {HEADLINE_LINES.map((line, li) => (
        <span key={li} className="block">
          {line.map((word, wi) => (
            <span
              key={word.text}
              className="inline-block overflow-hidden pb-[0.06em] align-bottom"
              style={{ marginRight: wi === line.length - 1 ? 0 : '0.26em' }}
            >
              <motion.span
                variants={{ hidden: { y: '105%' }, show: { y: '0%' } }}
                transition={{ duration: 0.7, ease: EASE }}
                className={`inline-block ${word.gradient ? 'text-gradient' : ''}`}
              >
                {word.text}
              </motion.span>
            </span>
          ))}
        </span>
      ))}
    </motion.h1>
  );
}

export default function Hero() {
  const sectionRef = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] });

  // The 3D panel tips back and settles as the page scrolls past it.
  const panelRotate = useTransform(scrollYProgress, [0, 1], [0, -4]);
  const panelScale = useTransform(scrollYProgress, [0, 1], [1, 0.98]);
  const panelY = useTransform(scrollYProgress, [0, 1], [0, 28]);

  return (
    <section ref={sectionRef} id="home" className="relative overflow-hidden pt-28 sm:pt-32">
      {/* backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 grid-lines opacity-60" />
        <div className="aurora left-1/2 top-0 h-[520px] w-[820px] -translate-x-1/2 animate-aurora bg-accent/[0.08]" />
        <div className="aurora -right-40 top-40 h-[420px] w-[420px] animate-float-slow bg-accent/[0.06]" />
      </div>

      <div className="container-x pb-12 lg:pb-16">
        {/* copy */}
        <div className="relative z-10 min-w-0 max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="mb-3 font-mono text-sm text-accent-soft/90"
          >
            {hero.greeting}
          </motion.p>

          <Headline />

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18 }}
            className="mt-5 max-w-lg text-[15px] leading-relaxed text-slate-400 sm:text-base"
          >
            {hero.support}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.26 }}
            className="mt-6 text-[15px] text-slate-300"
          >
            <TypingText words={hero.roles} className="text-accent-soft/90" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.34 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a href={hero.primaryCta.href} className="btn-primary group">
              {hero.primaryCta.label}
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </a>
            <a href={hero.secondaryCta.href} className="btn-ghost group">
              {hero.secondaryCta.label}
              <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3"
          >
            <div className="flex items-center gap-1">
              {socials.map((s) => {
                const Icon = iconMap[s.icon];
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target={s.href.startsWith('http') ? '_blank' : undefined}
                    rel={s.href.startsWith('http') ? 'noreferrer noopener' : undefined}
                    aria-label={s.label}
                    className="grid h-10 w-10 place-items-center rounded-full border border-white/[0.08] text-slate-400 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:text-accent sm:h-9 sm:w-9"
                  >
                    <Icon size={16} aria-hidden="true" />
                  </a>
                );
              })}
            </div>
            <span className="hidden h-4 w-px bg-white/10 sm:block" aria-hidden="true" />
            <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
              <MapPin size={13} aria-hidden="true" /> {profile.location}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
              <Sparkles size={13} aria-hidden="true" /> B.Tech CSE (AI &amp; ML)
            </span>
          </motion.div>
        </div>

        {/* 3D workspace */}
        <motion.div
          style={
            reduced
              ? undefined
              : {
                  rotateX: panelRotate,
                  scale: panelScale,
                  y: panelY,
                  transformPerspective: 1400,
                  willChange: 'transform',
                }
          }
          className="relative mt-10 min-w-0"
        >
          <div className="relative h-[300px] w-full overflow-hidden rounded-3xl border border-white/[0.07] bg-white/[0.02] sm:h-[380px] lg:h-[440px]">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl">
              <div className="animate-sweep absolute -inset-y-10 left-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/[0.055] to-transparent" />
            </div>
            <Suspense fallback={<SceneFallback />}>
              <HeroScene />
            </Suspense>
          </div>
        </motion.div>
      </div>

      {/* tech marquee */}
      <div className="group relative border-y border-white/[0.06] bg-white/[0.015] py-4">
        <div className="mask-fade-x overflow-hidden">
          <div className="flex w-max animate-marquee gap-10 pr-10 motion-reduce:animate-none group-hover:[animation-play-state:paused]">
            {[...hero.marquee, ...hero.marquee].map((tech, i) => (
              <span key={`${tech}-${i}`} className="font-mono text-xs uppercase tracking-[0.2em] text-slate-500">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
