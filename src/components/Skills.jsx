import { motion } from 'framer-motion';
import { Cloud, Code2, Cpu, Database, LayoutTemplate, Server, Wrench } from 'lucide-react';
import { skillGroups } from '../data/site.js';
import Reveal from './ui/Reveal.jsx';
import SectionHeading from './ui/SectionHeading.jsx';

const ICONS = {
  layout: LayoutTemplate,
  server: Server,
  code: Code2,
  database: Database,
  wrench: Wrench,
  cpu: Cpu,
  cloud: Cloud,
};


export default function Skills() {
  return (
    <section id="skills" className="relative scroll-mt-24 border-t border-white/[0.05] py-20 sm:py-28">
      <div className="container-x">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            index="03"
            eyebrow="Skills"
            title="A practical toolkit across the stack."
            description="Grouped by where I use them. No percentage scores — just the tools I work with and keep learning."
          />
          <Reveal delay={0.1}>
            <p className="hidden max-w-[190px] border-l border-white/10 pl-4 font-mono text-[11px] leading-relaxed text-slate-500 md:block">
              34 technologies, seven groups
            </p>
          </Reveal>
        </div>

        <div className="mt-12">
          {skillGroups.map((group, i) => {
            const Icon = ICONS[group.icon] ?? Code2;
            return (
              <Reveal key={group.title} delay={Math.min(i * 0.04, 0.2)}>
                <div className="group grid gap-4 border-t border-white/[0.07] py-6 transition-colors first:border-t-0 hover:bg-white/[0.015] md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.55fr)] md:gap-8 md:py-7">
                  <div className="flex items-start gap-4">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-accent/20 bg-accent/[0.06] text-accent transition-transform duration-300 group-hover:-translate-y-0.5">
                      <Icon size={18} aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-[15px] font-medium leading-snug text-white">{group.title}</h3>
                      <p className="mt-1 text-xs text-slate-500">{group.hint}</p>
                    </div>
                    <span className="ml-auto hidden font-mono text-[10px] text-slate-600 sm:block">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <ul className="flex flex-wrap content-start items-center gap-2 md:pl-1">
                    {group.skills.map((skill, si) => (
                      <motion.li
                        key={skill}
                        initial={{ opacity: 0, y: 8, scale: 0.96 }}
                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                        viewport={{ once: true, margin: '-40px' }}
                        transition={{ duration: 0.35, delay: Math.min(si * 0.025, 0.3), ease: [0.22, 1, 0.36, 1] }}
                        className="whitespace-nowrap rounded-full border border-white/[0.08] bg-white/[0.02] px-3 py-1.5 text-[12px] text-slate-300 transition-colors hover:border-accent/30 hover:bg-accent/[0.06] hover:text-white group-hover:border-white/[0.14] group-hover:text-slate-200"
                      >
                        {skill}
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-6 flex flex-col gap-3 border-t border-dashed border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[13px] text-slate-500">Currently exploring</p>
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[13px] text-slate-400">
              <li>→ TypeScript and typed React</li>
              <li>→ Applied machine learning workflows</li>
              <li>→ Cloud deployment patterns</li>
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
