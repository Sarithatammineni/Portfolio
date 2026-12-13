import { useState } from 'react';
import { AlertCircle, CheckCircle2, Github, Linkedin, Loader2, Mail, MapPin, Phone, Send } from 'lucide-react';
import { contact, profile, socials } from '../data/site.js';
import Reveal from './ui/Reveal.jsx';
import SectionHeading from './ui/SectionHeading.jsx';

const EMPTY = { name: '', email: '', subject: '', message: '' };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(values) {
  const errors = {};
  if (values.name.trim().length < 2) errors.name = 'Please enter your name.';
  if (!EMAIL_RE.test(values.email.trim())) errors.email = 'Please enter a valid email address.';
  if (values.subject.trim().length < 3) errors.subject = 'Please add a subject.';
  if (values.message.trim().length < 10) errors.message = 'Please write at least 10 characters.';
  return errors;
}

function Field({ id, label, error, children }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-slate-400">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="flex items-center gap-1 text-[11px] text-rose-300" role="alert">
          <AlertCircle size={11} aria-hidden="true" /> {error}
        </p>
      )}
    </div>
  );
}

const inputClass =
  'w-full rounded-xl border border-white/10 bg-void/60 px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 transition-colors focus:border-accent/50 focus:outline-none focus:ring-2 focus:ring-accent/[0.15]';

export default function Contact() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent | mailto | error

  const update = (key) => (e) => {
    setValues((v) => ({ ...v, [key]: e.target.value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
    if (status !== 'idle' && status !== 'sending') setStatus('idle');
  };

  async function onSubmit(e) {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setStatus('sending');
    try {
      if (contact.endpoint) {
        const res = await fetch(contact.endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(values),
        });
        if (!res.ok) throw new Error('Request failed');
        setValues(EMPTY);
        setStatus('sent');
      } else {
        // No endpoint configured: hand the message to the user's email app.
        const subject = encodeURIComponent(values.subject);
        const body = encodeURIComponent(`${values.message}\n\n— ${values.name} (${values.email})`);
        window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
        setStatus('mailto');
      }
    } catch {
      setStatus('error');
    }
  }

  const contactItems = [
    { icon: Mail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
    { icon: Phone, label: 'Phone', value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, '')}` },
    { icon: MapPin, label: 'Location', value: profile.location, href: null },
  ];

  const socialIcons = { github: Github, linkedin: Linkedin, mail: Mail };

  return (
    <section id="contact" className="relative scroll-mt-24 overflow-hidden border-t border-white/[0.05] py-20 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_60%_at_25%_30%,rgba(255,59,48,0.09),transparent),radial-gradient(ellipse_50%_50%_at_85%_70%,rgba(255,59,48,0.07),transparent)]"
      />
      <div className="container-x grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        <div className="min-w-0">
          <SectionHeading index="08" eyebrow="Contact" title={contact.headline} description={contact.support} />

          <Reveal delay={0.1}>
            <div className="mt-8 space-y-2.5">
              {contactItems.map(({ icon: Icon, label, value, href }) => {
                const content = (
                  <>
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-white/10 bg-white/[0.03] text-accent">
                      <Icon size={15} aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-slate-500">{label}</span>
                      <span className="block break-words text-[12.5px] leading-snug text-slate-200 sm:text-[13.5px]">
                        {label === 'Email' ? (
                          <>
                            {value.split('@')[0]}
                            <wbr />@{value.split('@')[1]}
                          </>
                        ) : (
                          value
                        )}
                      </span>
                    </span>
                  </>
                );
                return href ? (
                  <a
                    key={label}
                    href={href}
                    className="flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] px-3 py-2.5 transition-colors hover:border-accent/25 hover:bg-white/[0.04]"
                  >
                    {content}
                  </a>
                ) : (
                  <div key={label} className="flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] px-3 py-2.5">
                    {content}
                  </div>
                );
              })}
            </div>
          </Reveal>

          <Reveal delay={0.16}>
            <div className="mt-6 flex items-center gap-2">
              {socials.map((s) => {
                const Icon = socialIcons[s.icon];
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target={s.href.startsWith('http') ? '_blank' : undefined}
                    rel={s.href.startsWith('http') ? 'noreferrer noopener' : undefined}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-3 py-1.5 text-[11.5px] text-slate-400 transition-colors hover:border-accent/40 hover:text-accent"
                  >
                    <Icon size={13} aria-hidden="true" /> {s.label}
                  </a>
                );
              })}
            </div>
          </Reveal>
        </div>

        {/* form */}
        <Reveal delay={0.1} className="min-w-0">
          <form
            onSubmit={onSubmit}
            noValidate
            className="panel relative rounded-2xl p-5 sm:p-7"
            aria-label="Contact form"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <Field id="name" label="Name" error={errors.name}>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Your name"
                  value={values.name}
                  onChange={update('name')}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'name-error' : undefined}
                  className={inputClass}
                />
              </Field>
              <Field id="email" label="Email" error={errors.email}>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={values.email}
                  onChange={update('email')}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                  className={inputClass}
                />
              </Field>
            </div>

            <div className="mt-4">
              <Field id="subject" label="Subject" error={errors.subject}>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  placeholder="Internship, project or collaboration"
                  value={values.subject}
                  onChange={update('subject')}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'subject-error' : undefined}
                  className={inputClass}
                />
              </Field>
            </div>

            <div className="mt-4">
              <Field id="message" label="Message" error={errors.message}>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="Tell me what you would like to build…"
                  value={values.message}
                  onChange={update('message')}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                  className={`${inputClass} resize-y`}
                />
              </Field>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <button type="submit" disabled={status === 'sending'} className="btn-primary group disabled:opacity-60">
                {status === 'sending' ? (
                  <Loader2 size={16} className="animate-spin" aria-hidden="true" />
                ) : (
                  <Send size={15} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                )}
                {status === 'sending' ? 'Sending…' : 'Send Message'}
              </button>
              <p className="text-[11px] text-slate-500">
                {contact.endpoint ? 'Delivered straight to my inbox.' : 'Opens your email app with the message ready.'}
              </p>
            </div>

            <div aria-live="polite" className="min-h-[1.25rem]">
              {status === 'sent' && (
                <p className="mt-3 flex items-center gap-1.5 text-[12px] text-emerald-300">
                  <CheckCircle2 size={13} aria-hidden="true" /> Thank you. Your message was sent.
                </p>
              )}
              {status === 'mailto' && (
                <p className="mt-3 flex items-center gap-1.5 text-[12px] text-accent-soft">
                  <CheckCircle2 size={13} aria-hidden="true" /> Email app opened. Send the message to finish.
                </p>
              )}
              {status === 'error' && (
                <p className="mt-3 flex items-center gap-1.5 text-[12px] text-rose-300">
                  <AlertCircle size={13} aria-hidden="true" /> Sending failed. Please email me directly at {profile.email}.
                </p>
              )}
            </div>

          </form>
        </Reveal>
      </div>
    </section>
  );
}
