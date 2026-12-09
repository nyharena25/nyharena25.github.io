import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Cpu,
  TerminalWindow,
  Devices,
  Database,
  CloudCheck,
  Brain,
} from '@phosphor-icons/react';
import { PROJECTS, SKILL_GROUPS } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

const ICON_MAP: Record<string, typeof Cpu> = {
  languages: Cpu,
  'systems-os': TerminalWindow,
  'fullstack-mobile': Devices,
  'backend-data': Database,
  devops: CloudCheck,
  'ai-verification': Brain,
};

/** "Ek-Ambulance (SAHAYAK-EMS)" -> "Ek-Ambulance" */
const PROJECT_LABEL: Record<string, string> = Object.fromEntries(
  PROJECTS.map((p) => [p.id, p.title.replace(/\s*\(.*\)\s*$/, '')])
);

const TOTAL_TOOLS = SKILL_GROUPS.reduce((n, g) => n + g.items.length, 0);

// Dev-only guard: a typo in a skill's `projects` list would silently drop that project from the card.
if (import.meta.env.DEV) {
  for (const g of SKILL_GROUPS)
    for (const item of g.items)
      for (const id of item.projects ?? [])
        if (!(id in PROJECT_LABEL))
          console.warn(`[skills] "${item.name}" in "${g.title}" points to unknown project id "${id}"`);
}

type Hover = { groupId: string; projects: string[] } | null;

export function SkillsMatrix() {
  const sectionRef = useRef<HTMLElement>(null);
  const [hover, setHover] = useState<Hover>(null);

  // Unique shipped projects per group, in PROJECTS order.
  const groupProjects = useMemo(
    () =>
      Object.fromEntries(
        SKILL_GROUPS.map((g) => {
          const used = new Set(g.items.flatMap((i) => i.projects ?? []));
          return [g.id, PROJECTS.filter((p) => used.has(p.id)).map((p) => p.id)];
        })
      ),
    []
  );

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        // Header: typed eyebrow -> heading lines rise out of a mask -> intro + legend.
        gsap
          .timeline({
            defaults: { ease: 'power3.out' },
            scrollTrigger: { trigger: '.sk-header', start: 'top 85%', once: true },
          })
          .from('.sk-eyebrow', {
            clipPath: 'inset(0 100% 0 0)',
            duration: 0.7,
            ease: 'steps(24)',
            clearProps: 'clipPath',
          })
          .from(
            '.sk-line',
            { yPercent: 110, duration: 0.8, stagger: 0.12, ease: 'expo.out', clearProps: 'transform' },
            0.2
          )
          .from('.sk-intro', { y: 18, opacity: 0, duration: 0.6, clearProps: 'all' }, 0.55)
          .from(
            '.sk-legend > *',
            { y: 10, opacity: 0, duration: 0.45, stagger: 0.07, clearProps: 'all' },
            0.7
          );

        // Hide cards until their batch fires (only when motion is allowed).
        gsap.set('.sk-card', { opacity: 0 });

        // Cards: each one "files in" as it enters, then stamps its stripe, chips and footer.
        ScrollTrigger.batch('.sk-card', {
          start: 'top 88%',
          once: true,
          onEnter: (cards) => {
            cards.forEach((card, i) => {
              const tl = gsap.timeline({ delay: i * 0.12, defaults: { ease: 'power3.out' } });
              tl.fromTo(
                card,
                { y: 46, opacity: 0, rotation: i % 2 ? 1.2 : -1.2 },
                {
                  y: 0,
                  opacity: 1,
                  rotation: 0,
                  duration: 0.7,
                  ease: 'back.out(1.4)',
                  clearProps: 'transform,opacity',
                }
              )
                .from(card.querySelector('.sk-stripe'), { scaleX: 0, duration: 0.5, clearProps: 'transform' }, 0.25)
                .from(card.querySelector('.sk-index'), { y: 14, opacity: 0, duration: 0.4, clearProps: 'all' }, 0.3)
                .from(
                  card.querySelectorAll('.sk-chip'),
                  { scale: 0.6, opacity: 0, duration: 0.35, stagger: 0.035, ease: 'back.out(2)', clearProps: 'all' },
                  0.38
                )
                .from(card.querySelector('.sk-rule'), { scaleX: 0, duration: 0.5, clearProps: 'transform' }, 0.6)
                .from(
                  card.querySelectorAll('.sk-ship'),
                  { x: -10, opacity: 0, duration: 0.3, stagger: 0.05, clearProps: 'all' },
                  0.7
                );
            });
          },
        });
      }, sectionRef);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="skills"
      aria-labelledby="skills-heading"
      className="skills-audit scroll-mt-28 overflow-x-clip py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="sk-header grid gap-8 md:grid-cols-[1.2fr_1fr] md:items-end">
          <div>
            <p className="sk-eyebrow inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#8F5A4B]">
              <span className="sk-caret" aria-hidden="true" />
              03 / Skills &amp; Tooling Audit
            </p>
            <h2
              id="skills-heading"
              className="mt-3 font-condensed text-5xl uppercase leading-[0.92] tracking-wide text-[#3D231B] sm:text-7xl"
            >
              <span className="block overflow-hidden pb-1">
                <span className="sk-line block">Production Stack</span>
              </span>
              <span className="block overflow-hidden pb-1">
                <span className="sk-line block text-[#D6885E]">&amp; Tooling.</span>
              </span>
            </h2>
          </div>

          <p className="sk-intro max-w-[60ch] text-[15px] leading-relaxed text-[#664236]">
            Every tool below comes from a project I shipped: immutable Fedora{' '}
            <code className="rounded bg-[#EBF4F3] px-1.5 py-0.5 font-mono text-xs text-[#3D231B]">
              bootc
            </code>{' '}
            images, Rust and Bevy crates, a PostGIS ambulance-dispatch engine, and a full Grafana
            monitoring stack.<span className="hidden md:inline"> Hover a tool to see where I used it.</span>
          </p>
        </div>

        {/* Legend / audit summary */}
        <div className="sk-legend mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-y-2 border-dashed border-[#71463B]/25 py-3 font-mono text-xs text-[#664236]">
          <span className="inline-flex items-center gap-2">
            <span className="sk-chip-core inline-block h-3 w-5 rounded" aria-hidden="true" />
            Core, used daily
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="sk-chip-std inline-block h-3 w-5 rounded" aria-hidden="true" />
            Shipped with
          </span>
          <span className="font-semibold uppercase tracking-[0.14em] text-[#3D231B] sm:ml-auto">
            {TOTAL_TOOLS} tools · {SKILL_GROUPS.length} areas · {PROJECTS.length} projects
          </span>
        </div>

        {/* Audit sheets */}
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" role="list">
          {SKILL_GROUPS.map((group, gi) => {
            const Icon = ICON_MAP[group.id] ?? Cpu;
            const shipped = groupProjects[group.id];
            const active = hover?.groupId === group.id ? hover.projects : null;
            return (
              <li
                key={group.id}
                className="sk-card relative flex flex-col rounded-2xl p-6"
                style={{ '--sk-accent': group.accentHex } as React.CSSProperties}
              >
                <span className="sk-stripe" aria-hidden="true" />

                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div
                      className="sk-icon flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-2 border-[#71463B] bg-[#FCE8D5] text-[#3D231B]"
                      aria-hidden="true"
                    >
                      <Icon size={22} weight="duotone" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-bold leading-tight text-[#3D231B]">
                        {group.title}
                      </h3>
                      <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8F5A4B]">
                        {shipped.length} {shipped.length === 1 ? 'project' : 'projects'}
                      </p>
                    </div>
                  </div>
                  <span className="sk-index font-condensed text-4xl leading-none" aria-hidden="true">
                    {String(gi + 1).padStart(2, '0')}
                  </span>
                </div>

                <p className="mt-3 text-sm leading-snug text-[#5A3A2F]">{group.subtitle}</p>

                <ul className="mt-5 flex flex-wrap gap-1.5" role="list" aria-label={`${group.title} tools`}>
                  {group.items.map((item) => (
                    <li
                      key={item.name}
                      className={`sk-chip rounded-lg px-2.5 py-1 font-mono text-xs font-semibold ${
                        item.core ? 'sk-chip-core' : 'sk-chip-std'
                      }`}
                      onMouseEnter={() =>
                        setHover({ groupId: group.id, projects: item.projects ?? [] })
                      }
                      onMouseLeave={() => setHover(null)}
                    >
                      {item.name}
                      {item.core && <span className="sr-only"> (core)</span>}
                    </li>
                  ))}
                </ul>

                {shipped.length > 0 && (
                  <div className="mt-auto pt-5">
                    <div className="sk-rule mb-3" aria-hidden="true" />
                    <p className="mb-2 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#8F5A4B]">
                      Shipped in
                    </p>
                    <ul className="flex flex-wrap gap-1.5" role="list">
                      {shipped.map((id) => (
                        <li
                          key={id}
                          className="sk-ship rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
                          data-state={active ? (active.includes(id) ? 'on' : 'off') : undefined}
                        >
                          {PROJECT_LABEL[id]}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
