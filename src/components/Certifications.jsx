import { ExternalLink } from 'lucide-react';
import { certifications } from '../data/site.js';
import Reveal from './ui/Reveal.jsx';
import SectionHeading from './ui/SectionHeading.jsx';
import ImageFrame from './ui/ImageFrame.jsx';

export default function Certifications() {
  return (
    <section id="certifications" className="relative scroll-mt-24 border-t border-white/[0.05] py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading
          index="07"
          eyebrow="Certifications & achievements"
          title="Proof of continuous learning."
          description="Programmes and courses completed alongside my degree."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, i) => (
            <Reveal key={cert.title} delay={Math.min(i * 0.06, 0.3)}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.02] transition-all duration-300 hover:-translate-y-1 hover:border-accent/20 hover:bg-white/[0.035]">
                <div className="p-3 pb-0">
                  <ImageFrame
                    src={cert.image}
                    alt={`${cert.title} certificate`}
                    ratio="aspect-[4/3]"
                  />
                </div>

                <div className="flex flex-1 flex-col p-4">
                  <h3 className="text-[0.98rem] leading-snug">{cert.title}</h3>
                  {cert.issuer && <p className="mt-1 text-[12.5px] text-slate-400">{cert.issuer}</p>}
                  {cert.date && (
                    <p className="mt-1 font-mono text-[10.5px] text-slate-500">{cert.date}</p>
                  )}

                  {cert.link && (
                    <div className="mt-auto pt-4">
                      <a
                        href={cert.link}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex items-center gap-1.5 text-[12px] text-accent-soft transition-colors hover:text-accent"
                      >
                        <ExternalLink size={12} aria-hidden="true" /> View Certificate
                      </a>
                    </div>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
