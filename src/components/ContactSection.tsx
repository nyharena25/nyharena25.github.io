import { useState, useRef, type FormEvent } from 'react';
import {
  EnvelopeSimple,
  GithubLogo,
  GitlabLogoSimple,
  LinkedinLogo,
  DiscordLogo,
  RedditLogo,
  Copy,
  Check,
  PaperPlaneTilt,
  ArrowUpRight,
  WarningCircle,
  CheckCircle,
} from '@phosphor-icons/react';
import { CONTACTS, PROFILE } from '../data/portfolio';
import { CatHead3D } from './CatHead3D';

const SOCIAL_ICONS: Record<string, typeof EnvelopeSimple> = {
  email: EnvelopeSimple,
  github: GithubLogo,
  gitlab: GitlabLogoSimple,
  linkedin: LinkedinLogo,
  discord: DiscordLogo,
  reddit: RedditLogo,
};

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Engineering Role / Internship');
  const [message, setMessage] = useState('');
  const [honey, setHoney] = useState(''); // hidden spam trap: humans never fill it
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'fallback'>('idle');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const errorSummaryRef = useRef<HTMLDivElement | null>(null);

  const handleCopy = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2200);
    } catch {
      // Fallback if clipboard API blocked
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(`[Portfolio] ${topic} from ${name.trim() || 'Visitor'}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\nTopic: ${topic}\n\n${message.trim()}`
    );
    return `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address so Ny Harena can reply.';
    }
    if (message.trim().length < 10) {
      next.message = 'Please write a short message (at least 10 characters).';
    }
    return next;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      window.setTimeout(() => errorSummaryRef.current?.focus(), 0);
      return;
    }

    // Bots fill every field, including the hidden one. Pretend success and send nothing.
    if (honey) {
      setStatus('sent');
      return;
    }

    setStatus('sending');
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${PROFILE.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          _subject: `[Portfolio · ${topic}] Message from ${name.trim()}`,
          topic,
          message: message.trim(),
          _honey: honey,
        }),
      });

      // FormSubmit can answer HTTP 200 with { success: "false" } (e.g. form not activated yet),
      // so only the body proves the message was accepted.
      const data: { success?: boolean | string } = await response.json().catch(() => ({}));
      if (response.ok && String(data.success) === 'true') {
        setStatus('sent');
        setName('');
        setEmail('');
        setMessage('');
      } else {
        setStatus('fallback');
      }
    } catch {
      setStatus('fallback');
    }
  };

  const errorList = Object.entries(errors);

  return (
    <section
      id="contact"
      className="scroll-mt-24 overflow-x-clip border-t-2 border-[#71463B]/20 bg-[#FFFDFB]/55 py-16 backdrop-blur-[2px] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Bold Viral Finale Top Split: Stacked Headline + 3D Interactive Cat Head */}
        <div className="grid items-center gap-6 sm:gap-8 lg:grid-cols-12">
          <div className="contact-heading-anim min-w-0 lg:col-span-7">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#8F5A4B]">
              04 / Direct Contact
            </p>
            <h2 className="mt-2 font-condensed text-5xl uppercase leading-[0.9] tracking-wide text-[#3D231B] sm:text-7xl">
              <span className="block">LET&rsquo;S BUILD</span>
              <span className="block text-[#D6885E]">SOMETHING</span>
              <span className="block text-[#71463B]">BOLD.</span>
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#664236]">
              Open to internships, systems &amp; full-stack engineering roles, and open-source
              collaborations. Send a direct message to{' '}
              <a
                href={`mailto:${PROFILE.email}`}
                className="font-mono font-semibold text-[#3D231B] underline decoration-[#D6885E] decoration-2 underline-offset-4 hover:text-[#71463B]"
              >
                {PROFILE.email}
              </a>
              .
            </p>
          </div>

          <div className="contact-cat-anim min-w-0 lg:col-span-5">
            <CatHead3D />
          </div>
        </div>

        <div className="mt-8 grid gap-6 sm:mt-10 sm:gap-8 lg:grid-cols-12">
          {/* Direct Contact Form */}
          <div className="contact-form-anim cat-card min-w-0 rounded-2xl p-4 sm:p-8 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#71463B]/15 pb-4">
              <div className="min-w-0">
                <h3 className="font-display text-lg font-bold text-[#3D231B] sm:text-xl">
                  Send a Direct Message
                </h3>
                <p className="mt-0.5 break-words text-xs text-[#664236]">
                  Delivers straight to {PROFILE.email}, no account needed.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#255C46]/30 bg-[#D9F2E6] px-3 py-1 font-mono text-[11px] font-bold text-[#174231]">
                <span className="h-2 w-2 rounded-full bg-[#255C46]" aria-hidden="true" />
                Direct Inbox Active
              </span>
            </div>

            {errorList.length > 0 && (
              <div
                ref={errorSummaryRef}
                tabIndex={-1}
                role="alert"
                className="mt-5 rounded-xl border-2 border-[#B91C1C] bg-[#FEF2F2] p-4 text-sm text-[#7F1D1D]"
              >
                <div className="flex items-center gap-2 font-semibold">
                  <WarningCircle size={18} weight="bold" aria-hidden="true" />
                  <span>Please fix the following before sending:</span>
                </div>
                <ul className="mt-2 list-disc space-y-1 pl-6 text-xs">
                  {errorList.map(([field, msg]) => (
                    <li key={field}>
                      <a href={`#contact-${field}`} className="underline">
                        {msg}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {status === 'sent' && (
              <div
                role="status"
                className="mt-5 rounded-xl border-2 border-[#255C46] bg-[#D9F2E6] p-4 text-sm text-[#174231]"
              >
                <div className="flex items-center gap-2 font-bold">
                  <CheckCircle size={20} weight="fill" aria-hidden="true" />
                  <span>Message delivered to {PROFILE.email}!</span>
                </div>
                <p className="mt-1 text-xs">
                  Thank you for reaching out. Ny Harena will reply directly to your inbox.
                </p>
              </div>
            )}

            {status === 'fallback' && (
              <div
                role="status"
                className="mt-5 rounded-xl border-2 border-[#71463B] bg-[#FCE8D5] p-4 text-sm text-[#3D231B]"
              >
                <p className="font-bold">Direct mail handoff ready</p>
                <p className="mt-1 text-xs text-[#664236]">
                  The message could not be sent automatically. Click below to send the same
                  message from your own mail app:
                </p>
                <a
                  href={buildMailtoHref()}
                  className="cat-btn-primary mt-3 inline-flex min-h-[40px] items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold"
                >
                  <EnvelopeSimple size={16} weight="bold" aria-hidden="true" />
                  Open Pre-filled Email to {PROFILE.email}
                </a>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              {/* Honeypot: hidden from people and screen readers, bots fill it */}
              <input
                type="text"
                name="_honey"
                value={honey}
                onChange={(e) => setHoney(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
              />
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-xs font-bold uppercase tracking-wider text-[#3D231B]"
                  >
                    Your Name *
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    placeholder="Alex Rivera"
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border-2 border-[#71463B]/35 bg-[#FFFDFB] px-3.5 py-2.5 text-sm text-[#3D231B] placeholder:text-[#B38370] focus:border-[#71463B] focus:outline-none"
                  />
                  {errors.name && (
                    <p id="contact-name-error" className="mt-1 text-xs font-semibold text-[#B91C1C]">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-xs font-bold uppercase tracking-wider text-[#3D231B]"
                  >
                    Your Email *
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    placeholder="alex@company.com"
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border-2 border-[#71463B]/35 bg-[#FFFDFB] px-3.5 py-2.5 text-sm text-[#3D231B] placeholder:text-[#B38370] focus:border-[#71463B] focus:outline-none"
                  />
                  {errors.email && (
                    <p id="contact-email-error" className="mt-1 text-xs font-semibold text-[#B91C1C]">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-topic"
                  className="block font-mono text-xs font-bold uppercase tracking-wider text-[#3D231B]"
                >
                  Topic
                </label>
                <select
                  id="contact-topic"
                  name="topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="mt-1.5 min-h-[44px] w-full rounded-xl border-2 border-[#71463B]/35 bg-[#FFFDFB] px-3.5 py-2.5 text-sm text-[#3D231B] focus:border-[#71463B] focus:outline-none"
                >
                  <option>Engineering Role / Internship</option>
                  <option>Project Collaboration</option>
                  <option>0xTsoa Linux Registry (Public)</option>
                  <option>ZeroOS | ZeroAI Research</option>
                  <option>General Message</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-xs font-bold uppercase tracking-wider text-[#3D231B]"
                >
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  placeholder="Tell me about the project, role, or engineering challenge..."
                  className="mt-1.5 w-full rounded-xl border-2 border-[#71463B]/35 bg-[#FFFDFB] px-3.5 py-2.5 text-sm text-[#3D231B] placeholder:text-[#B38370] focus:border-[#71463B] focus:outline-none"
                />
                {errors.message && (
                  <p id="contact-message-error" className="mt-1 text-xs font-semibold text-[#B91C1C]">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-2.5 pt-1 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="cat-btn-primary inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold disabled:opacity-60 sm:w-auto sm:px-6"
                >
                  <PaperPlaneTilt size={18} weight="bold" aria-hidden="true" />
                  <span>{status === 'sending' ? 'Sending...' : 'Send Message'}</span>
                </button>
                <a
                  href={buildMailtoHref()}
                  className="cat-btn-secondary inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold sm:w-auto"
                >
                  <EnvelopeSimple size={16} weight="bold" aria-hidden="true" />
                  <span>Or Open Mail App</span>
                </a>
              </div>
            </form>
          </div>

          {/* All 6 Verified Social & Developer Channels */}
          <div className="flex min-w-0 flex-col gap-3 sm:gap-3.5 lg:col-span-5">
            {CONTACTS.map((c) => {
              const Icon = SOCIAL_ICONS[c.id] ?? EnvelopeSimple;
              const isCopied = copiedId === c.id;
              return (
                <div
                  key={c.id}
                  className="contact-social-anim cat-card flex w-full min-w-0 items-center justify-between gap-2.5 rounded-2xl p-3.5 sm:gap-3 sm:p-4"
                >
                  <div className="flex min-w-0 flex-1 items-center gap-3 sm:gap-3.5">
                    <div
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-[#71463B] bg-[#FCE8D5] text-[#3D231B] sm:h-11 sm:w-11"
                      aria-hidden="true"
                    >
                      <Icon size={20} weight="duotone" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#8F5A4B] sm:text-[11px]">
                        {c.label}
                      </p>
                      <p className="truncate font-display text-sm font-bold text-[#3D231B]">
                        {c.handle}
                      </p>
                      <p className="truncate text-[11px] text-[#664236] sm:text-xs">{c.detail}</p>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-1.5">
                    {c.copyValue && (
                      <button
                        type="button"
                        onClick={() => handleCopy(c.id, c.copyValue!)}
                        aria-label={`Copy ${c.label}: ${c.copyValue}`}
                        className="inline-flex h-9 cursor-pointer items-center gap-1 rounded-lg border-2 border-[#71463B]/40 bg-[#EBF4F3] px-2 font-mono text-[11px] font-semibold text-[#3D231B] transition-colors hover:border-[#71463B] hover:bg-[#F2BD91] sm:h-10 sm:px-2.5 sm:text-xs"
                      >
                        {isCopied ? (
                          <>
                            <Check size={13} weight="bold" aria-hidden="true" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy size={13} weight="bold" aria-hidden="true" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    )}
                    {c.href && (
                      <a
                        href={c.href}
                        target={c.href.startsWith('http') ? '_blank' : undefined}
                        rel={c.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                        aria-label={`Open ${c.label} (${c.handle})`}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border-2 border-[#71463B] bg-[#71463B] text-[#FFFDFB] transition-colors hover:bg-[#3D231B] sm:h-10 sm:w-10"
                      >
                        <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
