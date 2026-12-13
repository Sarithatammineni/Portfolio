import { Bug, Layers, ListChecks, Users } from 'lucide-react';
import { softSkills } from '../data/site.js';
import Reveal from './ui/Reveal.jsx';
import SectionHeading from './ui/SectionHeading.jsx';

const ICONS = {
  ownership: Layers,
  debug: Bug,
  team: Users,
  clarity: ListChecks,
};

export default function SoftSkills() {
  return (
    <section id="strengths" className="relative scroll-mt-24 border-t border-white/[0.05] py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading
          index="04"
          eyebrow="How I work"
          title="Soft skills, shown by real work."
          description="Each point comes from my SoLe.Ai internship or from a project on this page. There are no ratings."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {softSkills.map((item, i) => {
            const Icon = ICONS[item.icon] ?? Layers;
            return (
              <Reveal key={item.title} delay={Math.min(i * 0.06, 0.24)}>
                <article className="flex h-full flex-col rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5 transition-colors duration-300 hover:border-accent/20 hover:bg-white/[0.035] sm:p-6">
                  <div className="flex items-center gap-3">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-accent/20 bg-accent/[0.06] text-accent">
                      <Icon size={16} aria-hidden="true" />
                    </span>
                    <h3 className="text-[1rem] leading-snug">{item.title}</h3>
                  </div>

                  <p className="mt-3 text-[13px] leading-relaxed text-slate-400">{item.example}</p>

                  <p className="mt-auto pt-4 font-mono text-[10px] uppercase tracking-[0.16em] text-slate-500">
                    {item.source}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
