import { GraduationCap, Sparkles } from 'lucide-react';
import { education, educationNote } from '../data/site.js';
import Reveal from './ui/Reveal.jsx';
import SectionHeading from './ui/SectionHeading.jsx';

export default function Education() {
  return (
    <section id="education" className="relative scroll-mt-24 border-t border-white/[0.05] py-20 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_50%_at_20%_0%,rgba(255,59,48,0.07),transparent)]"
      />
      <div className="container-x">
        <SectionHeading
          index="02"
          eyebrow="Education"
          title="The academic path behind the code."
          description="A steady progression from school fundamentals to a specialised computer science degree in Artificial Intelligence and Machine Learning."
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.55fr_0.85fr] lg:gap-14">
          <ol className="relative">
            {/* animated rail */}
            <span
              aria-hidden="true"
              className="absolute left-[7px] top-2 h-[calc(100%-1rem)] w-px bg-gradient-to-b from-accent/60 via-accent/40 to-transparent"
            />
            {education.map((item, i) => (
              <li key={item.degree} className="relative pb-9 pl-8 last:pb-0">
                <Reveal delay={0.08 * i}>
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 top-1.5 grid h-[15px] w-[15px] place-items-center rounded-full border ${
                      item.current
                        ? 'border-accent bg-void shadow-[0_0_18px_2px_rgba(255,59,48,0.45)]'
                        : 'border-white/20 bg-void'
                    }`}
                  >
                    <span className={`h-1.5 w-1.5 rounded-full ${item.current ? 'bg-accent animate-pulse' : 'bg-slate-500'}`} />
                  </span>

                  <div className="panel panel-hover group p-5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full border border-accent/20 bg-accent/[0.06] px-2.5 py-0.5 font-mono text-[10px] text-accent-soft">
                        {item.duration}
                      </span>
                      {item.current && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-400/10 px-2 py-0.5 text-[10px] text-emerald-300">
                          <Sparkles size={10} aria-hidden="true" /> in progress
                        </span>
                      )}
                    </div>

                    <h3 className="mt-3 flex items-start gap-2 text-lg leading-snug">
                      <GraduationCap size={18} className="mt-0.5 shrink-0 text-slate-500" aria-hidden="true" />
                      {item.degree}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-accent-soft/90">{item.field}</p>
                    <p className="mt-2 text-sm text-slate-400">{item.institution}</p>

                    <div className="mt-4 border-t border-white/[0.06] pt-3">
                      <span className="text-xs text-white/80">{item.score}</span>
                    </div>
                    <p className="mt-2 text-[13px] leading-relaxed text-slate-500">{item.details}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>

          <Reveal delay={0.2}>
            <aside className="panel sticky top-24 p-5">
              <h3 className="text-sm font-medium text-white">{educationNote.title}</h3>
              <ul className="mt-4 space-y-3">
                {educationNote.items.map((line) => (
                  <li key={line} className="flex gap-2.5 text-[13px] leading-relaxed text-slate-400">
                    <span aria-hidden="true" className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                    {line}
                  </li>
                ))}
              </ul>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
