import { BadgeCheck, Briefcase, Users } from 'lucide-react';
import { experience } from '../data/site.js';
import Reveal from './ui/Reveal.jsx';
import SectionHeading from './ui/SectionHeading.jsx';

const KIND_STYLE = {
  Work: 'border-emerald-400/25 bg-emerald-400/[0.07] text-emerald-300',
  Programme: 'border-accent/25 bg-accent/[0.07] text-accent-soft',
  Learning: 'border-white/[0.12] bg-white/[0.04] text-slate-300',
};

export default function Experience() {
  return (
    <section id="experience" className="relative scroll-mt-24 border-t border-white/[0.05] py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading
          index="06"
          eyebrow="Experience & leadership"
          title="Learning by leading and collaborating."
          description="Internship work, leadership programmes and continuous learning."
        />

        <div className="mt-12 border-t border-white/[0.07]">
          {experience.map((item, i) => (
            <Reveal key={item.role} delay={0.07 * i}>
              <article className="group grid gap-5 border-b border-white/[0.07] py-8 transition-colors hover:bg-white/[0.015] md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.5fr)] md:gap-10">
                <div>
                  <div className="flex items-center gap-3">
                    <span
                      className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] ${KIND_STYLE[item.kind] ?? KIND_STYLE.Learning}`}
                    >
                      {item.kind}
                    </span>
                    <span className="grid h-8 w-8 place-items-center rounded-lg border border-white/10 text-slate-500">
                      {item.kind === 'Leadership' && <Users size={14} aria-hidden="true" />}
                      {item.kind === 'Work' && <Briefcase size={14} aria-hidden="true" />}
                      {item.kind !== 'Leadership' && item.kind !== 'Work' && (
                        <BadgeCheck size={14} aria-hidden="true" />
                      )}
                    </span>
                  </div>

                  <h3 className="mt-4 text-[1.15rem] leading-snug transition-colors duration-300 group-hover:text-accent-soft">
                    {item.role}
                  </h3>
                  <p className="mt-1 text-[13px] text-accent-soft/80">{item.org}</p>
                  {item.period && (
                    <p className="mt-1 font-mono text-[10.5px] text-slate-500">{item.period}</p>
                  )}
                </div>

                <ul className="space-y-2.5 md:pt-2">
                  {item.points.map((point) => (
                    <li key={point} className="flex gap-3 text-[13.5px] leading-relaxed text-slate-400">
                      <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent/70" />
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
