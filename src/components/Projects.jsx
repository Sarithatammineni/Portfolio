import { ArrowUpRight, Check, ExternalLink, Github } from 'lucide-react';
import { projects } from '../data/site.js';
import Reveal from './ui/Reveal.jsx';
import SectionHeading from './ui/SectionHeading.jsx';
import TiltCard from './ui/TiltCard.jsx';
import ImageFrame from './ui/ImageFrame.jsx';

function ActionButtons({ project }) {
  if (!project.demo && !project.repo) return null;

  return (
    <div className="flex flex-wrap items-center gap-2">
      {project.demo && (
        <a
          href={project.demo}
          target="_blank"
          rel="noreferrer noopener"
          className="inline-flex items-center gap-1.5 rounded-full bg-accent/90 px-3.5 py-2 text-[12px] font-medium text-[#080808] transition-colors hover:bg-accent-soft"
        >
          <ExternalLink size={13} aria-hidden="true" /> View Project
        </a>
      )}
      {project.repo && (
        <a
          href={project.repo}
          target="_blank"
          rel="noreferrer noopener"
          className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-3.5 py-2 text-[12px] text-slate-300 transition-colors hover:border-accent/40 hover:text-white"
        >
          <Github size={13} aria-hidden="true" /> GitHub
        </a>
      )}
    </div>
  );
}

function Stack({ items }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((tech) => (
        <li key={tech} className="rounded-md border border-accent/[0.15] bg-accent/[0.04] px-2 py-0.5 font-mono text-[10.5px] text-accent-soft/[0.85]">
          {tech}
        </li>
      ))}
    </ul>
  );
}

function FeatureList({ features, columns = 1 }) {
  return (
    <ul className={`grid gap-1.5 ${columns === 2 ? 'sm:grid-cols-2' : ''}`}>
      {features.map((feature) => (
        <li key={feature} className="flex gap-2 text-[12.5px] leading-relaxed text-slate-400">
          <Check size={12} className="mt-1 shrink-0 text-accent/60" aria-hidden="true" />
          {feature}
        </li>
      ))}
    </ul>
  );
}

function FeaturedCard({ project, index }) {
  return (
    <Reveal delay={index * 0.05}>
      <TiltCard className="group" strength={4}>
        <article className="relative overflow-hidden rounded-2xl border border-white/[0.07] bg-gradient-to-br from-white/[0.04] to-white/[0.01] p-3 transition-colors duration-300 hover:border-accent/20 lg:p-4">
          <div className="grid gap-5 lg:grid-cols-[1.05fr_0.95fr] lg:gap-7">
            <ImageFrame
              src={project.image}
              alt={`${project.title} screenshot`}
              ratio="aspect-[16/9]"
              className="order-2 self-start"
            >
              <span className="absolute left-3 top-3 rounded-md bg-void/80 px-2 py-1 font-mono text-[10px] text-slate-400 backdrop-blur">
                {project.year}
              </span>
            </ImageFrame>

            <div className="order-1 flex flex-col p-1 lg:py-2 lg:pl-2">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">{project.tag}</p>
              <h3 className="mt-2 text-xl leading-snug sm:text-[1.4rem]">{project.title}</h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-slate-400">{project.description}</p>

              <div className="mt-4">
                <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">Key features</p>
                <FeatureList features={project.features} columns={2} />
              </div>

              <div className="mt-4">
                <Stack items={project.stack} />
              </div>

              <div className="mt-5 lg:mt-auto lg:pt-5">
                <ActionButtons project={project} />
              </div>
            </div>
          </div>
        </article>
      </TiltCard>
    </Reveal>
  );
}

function ProjectCard({ project, index }) {
  return (
    <Reveal delay={Math.min(index * 0.05, 0.25)}>
      <TiltCard className="group h-full" strength={6}>
        <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.07] bg-gradient-to-b from-white/[0.035] to-white/[0.01] transition-colors duration-300 hover:border-accent/20">
          <div className="p-3 pb-0">
            <ImageFrame
              src={project.image}
              alt={`${project.title} screenshot`}
              ratio="aspect-[16/9]"
            >
              <span className="absolute right-3 top-3 rounded-md bg-void/80 px-2 py-1 font-mono text-[9.5px] text-slate-400 backdrop-blur">
                {project.year}
              </span>
            </ImageFrame>
          </div>

          <div className="flex flex-1 flex-col p-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">{project.tag}</p>
            <h3 className="mt-2 text-[1.05rem] leading-snug">{project.title}</h3>
            <p className="mt-2 text-[13px] leading-relaxed text-slate-400">{project.description}</p>

            <details className="group/details mt-3">
              <summary className="cursor-pointer list-none font-mono text-[10.5px] uppercase tracking-[0.16em] text-accent/70 transition-colors hover:text-accent">
                <span className="inline-flex items-center gap-1">
                  Key features
                  <ArrowUpRight size={11} className="transition-transform group-open/details:rotate-90" aria-hidden="true" />
                </span>
              </summary>
              <div className="mt-2.5">
                <FeatureList features={project.features} />
              </div>
            </details>

            <div className="mt-4">
              <Stack items={project.stack} />
            </div>

            {(project.demo || project.repo) && (
              <div className="mt-auto flex items-center justify-between gap-3 border-t border-white/[0.06] pt-4">
                <ActionButtons project={project} />
              </div>
            )}
          </div>
        </article>
      </TiltCard>
    </Reveal>
  );
}

export default function Projects() {
  const [featured, ...rest] = projects;

  return (
    <section id="projects" className="relative scroll-mt-24 border-t border-white/[0.05] py-20 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_50%_40%_at_80%_10%,rgba(255,59,48,0.06),transparent)]"
      />
      <div className="container-x">
        <SectionHeading
          index="05"
          eyebrow="Selected projects"
          title="Things I have designed, built and shipped."
          description="Full stack applications, AI-assisted tools and data projects. Each one is built to solve a real problem."
        />

        <div className="mt-12 space-y-4">
          <FeaturedCard project={featured} index={0} />
          <div className="grid gap-4 md:grid-cols-2">
            {rest.map((project, i) => (
              <ProjectCard key={project.title} project={project} index={i} />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
