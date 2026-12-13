import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { navLinks, profile, socials } from '../data/site.js';

const icons = { github: Github, linkedin: Linkedin, mail: Mail };

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative border-t border-white/[0.06] bg-ink/60">
      <div className="container-x flex flex-col gap-8 py-10 md:flex-row md:items-start md:justify-between">
        <div className="max-w-xs">
          <a href="#home" className="font-mono text-sm text-white">
            <span className="text-accent">&lt;</span>
            {profile.firstName}.dev
            <span className="text-accent"> /&gt;</span>
          </a>
          <p className="mt-3 text-[12.5px] leading-relaxed text-slate-500">
            Full Stack Developer in progress. Building useful, clear and fast web experiences.
          </p>
          <div className="mt-4 flex items-center gap-2">
            {socials.map((s) => {
              const Icon = icons[s.icon];
              return (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith('http') ? '_blank' : undefined}
                  rel={s.href.startsWith('http') ? 'noreferrer noopener' : undefined}
                  aria-label={s.label}
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-slate-400 transition-colors hover:border-accent/40 hover:text-accent sm:h-9 sm:w-9"
                >
                  <Icon size={14} aria-hidden="true" />
                </a>
              );
            })}
          </div>
        </div>

        <nav aria-label="Footer navigation" className="grid grid-cols-2 gap-x-10 gap-y-2 sm:grid-cols-2">
          {navLinks.map((link) => (
            <a key={link.id} href={`#${link.id}`} className="text-[12.5px] text-slate-500 transition-colors hover:text-slate-200">
              {link.label}
            </a>
          ))}
        </nav>

        <a href="#home" className="inline-flex items-center gap-1.5 self-start text-[12px] text-slate-400 transition-colors hover:text-accent">
          Back to top <ArrowUp size={13} aria-hidden="true" />
        </a>
      </div>

      <div className="border-t border-white/[0.05]">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-4 text-[11px] text-slate-600 sm:flex-row">
          <p>© {year} {profile.fullName}. All rights reserved.</p>
          <p className="font-mono">React · Three.js · Tailwind CSS · Framer Motion</p>
        </div>
      </div>
    </footer>
  );
}
