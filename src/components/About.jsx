import { CheckCircle2, Download } from 'lucide-react';
import { about, profile } from '../data/site.js';
import Reveal from './ui/Reveal.jsx';
import SectionHeading from './ui/SectionHeading.jsx';
import Counter from './ui/Counter.jsx';
import ImageFrame from './ui/ImageFrame.jsx';
import TiltCard from './ui/TiltCard.jsx';

export default function About() {
  return (
    <section id="about" className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          {/* visual */}
          <div className="relative">
            <Reveal>
              <TiltCard className="mx-auto max-w-sm lg:mx-0" strength={7}>
              <div className="group relative w-full">
                {/* gradient ring */}
                <div className="rounded-2xl bg-gradient-to-br from-accent/35 via-white/[0.06] to-accent/30 p-[1.5px] shadow-[0_24px_60px_-26px_rgba(255,59,48,0.6)] transition-shadow duration-500 group-hover:shadow-[0_28px_70px_-22px_rgba(255,59,48,0.8)]">
                  <div className="rounded-[15px] bg-gradient-to-b from-white/[0.06] to-transparent p-2">
                    <ImageFrame
                      src={profile.profileImage}
                      alt={`Portrait of ${profile.fullName}`}
                      ratio="aspect-[4/5]"
                      className="rounded-xl"
                      imgClassName="brightness-[1.07] contrast-[1.08] saturate-[1.08] group-hover/img:brightness-[1.12]"
                    >
                      {/* soft edge fade, so the bright photo sits on the dark page */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,transparent_45%,rgba(8,8,8,0.55)_100%)]"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset ring-white/10"
                      />
                    </ImageFrame>
                  </div>
                </div>
              </div>
              </TiltCard>
            </Reveal>
          </div>

          {/* copy */}
          <div>
            <SectionHeading index="01" eyebrow="About me" title="A developer who cares about how things feel and how they work." />

            <div className="mt-6 space-y-4">
              {about.paragraphs.map((text, i) => (
                <Reveal key={i} delay={0.05 * i}>
                  <p className="text-[15px] leading-relaxed text-slate-400 sm:text-base">{text}</p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.1}>
              <ul className="mt-6 flex flex-wrap gap-2">
                {about.traits.map((trait) => (
                  <li key={trait} className="chip inline-flex items-center gap-1.5">
                    <CheckCircle2 size={12} className="text-accent/70" aria-hidden="true" />
                    {trait}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.15}>
              <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.04] sm:grid-cols-4">
                {about.stats.map((stat) => (
                                      <div
                      key={stat.label}
                      className="bg-void/70 px-4 py-4 transition-colors duration-300 hover:bg-accent/[0.06]"
                    >
                    <dt className="order-2 mt-1 text-[11px] leading-tight text-slate-500">{stat.label}</dt>
                    <dd className="order-1 text-2xl font-semibold text-white">
                      <Counter value={stat.value} decimals={stat.decimals} suffix={stat.suffix} />
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-7">
                <a
                  href={profile.resume}
                  download="Tammineni_Saritha_Resume.pdf"
                  target="_blank"
                  rel="noreferrer noopener"
                  className="btn-ghost group"
                >
                  <Download size={16} className="transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
                  Download Resume
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
