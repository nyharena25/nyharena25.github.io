import { useEffect, useRef, useState } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  CheckCircle,
  EnvelopeSimple,
  Flag,
  GithubLogo,
  GitlabLogoSimple,
  LinkedinLogo,
  Quotes,
  Translate,
  Wrench,
} from '@phosphor-icons/react';
import { PROFILE, PROJECTS } from '../data/portfolio';
import { FigmaCursor } from './FigmaCursor';
import { RoamingPixelCat } from './PixelCat';
import { CursorBorderDraw } from './CursorBorderDraw';
import { FeatherPenWriter } from './FeatherPenWriter';

const MARQUEE_STACK = [
  'TYPESCRIPT',
  'RUST (2024)',
  'PYTHON',
  'POSTGRESQL 17',
  'POSTGIS',
  'REACT NATIVE',
  'ASTRO 7',
  'FEDORA BOOTC',
  'QT / QML',
  'GNOME SHELL',
  'DOCKER',
  'TERRAFORM',
  'PROMETHEUS',
  'GRAFANA',
  'THREE.JS',
  'LOCAL AI',
];

const CORE_STRENGTHS = [
  'Linux & OS Craft',
  'Full-Stack & Mobile',
  'DevOps & Pipelines',
  'Local AI Systems',
];

interface HeroStageProps {
  /** Increments on page open and when scrolling bottom-up back into hero */
  replayKey: number;
}

export function HeroStage({ replayKey }: HeroStageProps) {
  const [rightRevealed, setRightRevealed] = useState(false);
  const [leftRevealed, setLeftRevealed] = useState(false);
  const timerRef = useRef<number[]>([]);

  useEffect(() => {
    timerRef.current.forEach((id) => window.clearTimeout(id));
    timerRef.current = [];

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setLeftRevealed(true);
      setRightRevealed(true);
      return;
    }

    setLeftRevealed(false);
    setRightRevealed(false);

    // Slow, easy-to-catch reveal: borders draw first, then letters rise smoothly bottom-up
    const t1 = window.setTimeout(() => setLeftRevealed(true), 700);
    const t2 = window.setTimeout(() => setRightRevealed(true), 950);
    timerRef.current = [t1, t2];

    return () => {
      timerRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, [replayKey]);

  return (
    <section
      id="hero-stage"
      className="relative flex min-h-[min(calc(100vh-76px),920px)] flex-col justify-between overflow-hidden pt-4 sm:pt-8"
    >
      {/* Main Studio Stage */}
      <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 pb-6 sm:px-6 lg:px-8">
        {/* Giant Full-Bleed Condensed PORTFOLIO Wordmark */}
        <div
          className="hero-wordmark-assemble pointer-events-none absolute inset-x-0 top-1 flex select-none justify-center overflow-hidden sm:top-2 lg:top-0"
          aria-hidden="true"
        >
          <span className="font-condensed bg-gradient-to-b from-[#D6885E] via-[#71463B] to-[#3D231B]/85 bg-clip-text text-[clamp(5.2rem,21vw,18.2rem)] leading-[0.86] tracking-[0.02em] text-transparent opacity-90">
            PORTFOLIO
          </span>
        </div>

        {/* 3-Column Composition: Left Drawn Box + Feather Pen | Center FIXED Portrait | Right 0xTsoa Drawn Card */}
        <div className="relative z-10 mt-14 grid items-end gap-8 sm:mt-16 lg:mt-14 lg:grid-cols-12 lg:gap-6">
          {/* LEFT COLUMN: Box border drawn live by "nyharena" cursor (no "selecting", no "340 x 156") */}
          <div className="order-2 flex min-w-0 flex-col gap-4 lg:order-1 lg:col-span-4 lg:pb-6">
            <CursorBorderDraw
              cursorLabel="nyharena"
              cursorColor="#D6885E"
              borderColor="#71463B"
              strokeWidth={2}
              borderRadius={20}
              playKey={replayKey}
              delayMs={180}
              durationMs={1600}
              restCorner="top-right"
              className="rounded-[20px] bg-gradient-to-br from-[#FFFDFB] via-[#FFF8F0] to-[#FCE8D5]/70 shadow-[6px_6px_0px_0px_rgba(113,70,59,0.16)]"
            >
              <div className="overflow-hidden rounded-[20px] p-5">
                <div
                  className="transition-all duration-700 ease-out"
                  style={{
                    transform: leftRevealed ? 'translateY(0px)' : 'translateY(26px)',
                    opacity: leftRevealed ? 1 : 0,
                  }}
                >
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-[#D6885E]" aria-hidden="true" />
                    <p className="font-display text-sm font-bold italic text-[#8F5A4B]">
                      Hello, I&rsquo;m
                    </p>
                  </div>
                  <h1 className="mt-1.5 font-condensed text-[clamp(2rem,3.1vw,2.75rem)] uppercase leading-[0.95] tracking-wide text-[#3D231B]">
                    <span className="block">{PROFILE.firstName}</span>
                    <span className="block text-[#71463B]">{PROFILE.lastName}</span>
                  </h1>
                  <div className="mt-3 flex items-center gap-2 border-t border-[#71463B]/15 pt-2.5">
                    <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#B8623D]">
                      {PROFILE.role}
                    </p>
                  </div>
                </div>
              </div>
            </CursorBorderDraw>

            {/* Concise natural intro + spoken languages + strengths + Feather Pen writing */}
            <div className="hero-copy-assemble flex flex-col gap-3.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#71463B] bg-[#FCE8D5] px-3 py-1 font-mono text-xs font-bold text-[#3D231B]">
                  <Flag size={13} weight="duotone" aria-hidden="true" />
                  {PROFILE.nationality}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#71463B]/35 bg-[#EBF4F3]/95 px-3 py-1 font-mono text-[11px] font-semibold text-[#3D231B]">
                  <Translate size={13} weight="duotone" aria-hidden="true" className="text-[#71463B]" />
                  French · English · Malagasy
                </span>
              </div>

              {/* CSE intro written smoothly by the Feather Quill Pen */}
              <p className="text-sm leading-relaxed text-[#664236]">
                <FeatherPenWriter
                  text="CSE student building practical software across Linux desktops, full-stack and mobile apps, automated DevOps pipelines, and local AI."
                  playKey={replayKey}
                  delayMs={1150}
                  charSpeedMs={26}
                />
              </p>

              {/* 4 Scannable Strength Pillars */}
              <div className="flex flex-wrap gap-1.5" aria-label="Core strengths">
                {CORE_STRENGTHS.map((strength) => (
                  <span
                    key={strength}
                    className="rounded-lg border border-[#71463B]/30 bg-[#FFFDFB]/95 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#3D231B]"
                  >
                    {strength}
                  </span>
                ))}
              </div>

              {/* Verbatim Meditations Quote (no "I'm good" header, no dashes, written by Feather Pen) */}
              <blockquote className="rounded-xl border-l-4 border-[#D6885E] bg-[#FFFDFB]/92 px-3.5 py-3 shadow-xs">
                <div className="flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#8F5A4B]">
                  <Quotes size={13} weight="fill" aria-hidden="true" className="text-[#D6885E]" />
                  <span>Marcus Aurelius, Meditations (Book IV, 49)</span>
                </div>
                <p className="mt-1.5 text-xs italic leading-relaxed text-[#3D231B]">
                  <FeatherPenWriter
                    text='"Be like a promontory against which the waves are always breaking. It stands fast, and stills the waters that rage around it."'
                    playKey={replayKey}
                    delayMs={2450}
                    charSpeedMs={26}
                  />
                </p>
              </blockquote>

              <div className="flex flex-wrap items-center gap-2.5 pt-0.5">
                <a
                  href="#projects"
                  className="cat-btn-primary inline-flex min-h-[44px] items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold"
                >
                  <span>See Shipped Work</span>
                  <ArrowDownRight size={17} weight="bold" aria-hidden="true" />
                </a>
                <a
                  href="#contact"
                  className="cat-btn-secondary inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold"
                >
                  <EnvelopeSimple size={17} weight="bold" aria-hidden="true" />
                  <span>Get in Touch</span>
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold text-[#664236]">
                <a
                  href="https://github.com/nyharena25"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-[#71463B]/25 bg-[#FFFDFB]/90 px-2.5 py-1 hover:border-[#71463B] hover:text-[#3D231B]"
                >
                  <GithubLogo size={14} weight="duotone" aria-hidden="true" />
                  nyharena25
                </a>
                <a
                  href="https://gitlab.com/nyharena25"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-[#71463B]/25 bg-[#FFFDFB]/90 px-2.5 py-1 hover:border-[#71463B] hover:text-[#3D231B]"
                >
                  <GitlabLogoSimple size={14} weight="duotone" aria-hidden="true" />
                  ID 33366015
                </a>
                <a
                  href="https://www.linkedin.com/in/rnyharena-dev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-[#71463B]/25 bg-[#FFFDFB]/90 px-2.5 py-1 hover:border-[#71463B] hover:text-[#3D231B]"
                >
                  <LinkedinLogo size={14} weight="duotone" aria-hidden="true" />
                  rnyharena-dev
                </a>
              </div>
            </div>
          </div>

          {/* CENTER COLUMN: Strictly FIXED Portrait (never moves) */}
          <div className="relative order-1 flex min-w-0 flex-col items-center justify-end lg:order-2 lg:col-span-4">
            <div
              className="pointer-events-none absolute bottom-10 h-72 w-72 rounded-full bg-gradient-to-tr from-[#F2BD91]/70 via-[#FCE8D5]/60 to-[#EBF4F3]/50 blur-3xl sm:h-80 sm:w-80"
              aria-hidden="true"
            />

            <FigmaCursor
              label="Malagasy Dev"
              color="#71463B"
              className="cursor-drift-b absolute right-4 top-20 z-20 hidden sm:inline-flex"
            />

            <div className="relative z-10 w-full max-w-[340px] sm:max-w-[390px] lg:max-w-[430px]">
              <img
                src={PROFILE.cutoutPortrait}
                alt={`Portrait of ${PROFILE.fullName}`}
                className="mx-auto w-full select-none object-contain drop-shadow-[0_24px_34px_rgba(61,35,27,0.28)]"
                draggable={false}
              />
            </div>

            <div
              className="pointer-events-none -mt-5 h-6 w-56 rounded-full bg-[#3D231B]/20 blur-xl"
              aria-hidden="true"
            />
          </div>

          {/* RIGHT COLUMN: Border drawn by "0xTsoa" mouse cursor + letters rising bottom-up */}
          <div className="order-3 flex min-w-0 flex-col gap-4 lg:col-span-4 lg:pb-6">
            <div className="relative">
              {/* Cat #1: Falls onto card after assembly, strolls slowly, jumps away when approached */}
              <div className="absolute -top-12 left-0 right-0 z-30">
                <RoamingPixelCat
                  initialX={76}
                  initialDir={-1}
                  minX={12}
                  maxX={88}
                  size={48}
                  speed={0.075}
                  fleeRadius={105}
                  introSpeech="I'm ok!"
                  dropClassName="cat-drop-card"
                />
              </div>

              <CursorBorderDraw
                cursorLabel="0xTsoa"
                cursorColor="#255C46"
                borderColor="#71463B"
                strokeWidth={2}
                borderRadius={16}
                playKey={replayKey}
                delayMs={420}
                durationMs={1750}
                restCorner="top-right"
                className="rounded-2xl bg-[#FFFDFB]/94 shadow-[5px_5px_0px_0px_rgba(113,70,59,0.16)] backdrop-blur-md"
              >
                <div className="overflow-hidden rounded-2xl p-5">
                  <div
                    className="transition-all duration-700 ease-out"
                    style={{
                      transform: rightRevealed ? 'translateY(0px)' : 'translateY(34px)',
                      opacity: rightRevealed ? 1 : 0,
                    }}
                  >
                    <div className="flex items-center justify-between border-b border-[#71463B]/15 pb-2.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#8F5A4B]">
                      <span>Currently Shipping</span>
                      <span>Madagascar · India</span>
                    </div>

                    <div className="mt-3.5 space-y-2.5">
                      <a
                        href="https://0xtsoa.dev"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between gap-3 rounded-xl border-2 border-[#71463B]/35 bg-[#EBF4F3] p-3 transition-colors hover:border-[#71463B] hover:bg-[#D5E8E5]"
                      >
                        <div className="flex items-center gap-2.5">
                          <CheckCircle
                            size={20}
                            weight="fill"
                            aria-hidden="true"
                            className="text-[#255C46]"
                          />
                          <div>
                            <p className="font-display text-sm font-bold text-[#3D231B]">
                              0xTsoa Linux Registry
                            </p>
                            <p className="font-mono text-[11px] font-semibold text-[#174231]">
                              PUBLIC · 0xtsoa.dev
                            </p>
                          </div>
                        </div>
                        <ArrowUpRight
                          size={15}
                          weight="bold"
                          aria-hidden="true"
                          className="text-[#71463B]"
                        />
                      </a>

                      <a
                        href="#projects"
                        className="flex items-center justify-between gap-3 rounded-xl border-2 border-[#71463B]/35 bg-[#FCE8D5] p-3 transition-colors hover:border-[#71463B] hover:bg-[#F2BD91]/70"
                      >
                        <div className="flex items-center gap-2.5">
                          <Wrench
                            size={20}
                            weight="duotone"
                            aria-hidden="true"
                            className="text-[#71463B]"
                          />
                          <div>
                            <p className="font-display text-sm font-bold text-[#3D231B]">
                              ZeroOS | ZeroAI
                            </p>
                            <p className="font-mono text-[11px] font-semibold text-[#71463B]">
                              IN DEVELOPMENT · Rust + bootc
                            </p>
                          </div>
                        </div>
                        <ArrowUpRight
                          size={15}
                          weight="bold"
                          aria-hidden="true"
                          className="text-[#71463B]"
                        />
                      </a>
                    </div>
                  </div>
                </div>
              </CursorBorderDraw>
            </div>

            {/* 3 KPI Tiles rising cleanly bottom-up */}
            <div className="grid grid-cols-3 gap-2.5">
              {[
                { val: String(PROJECTS.length), label: 'Projects', color: 'text-[#3D231B]', delay: 120 },
                { val: '173+', label: '0xTsoa Setups', color: 'text-[#71463B]', delay: 240 },
                { val: '64', label: 'PostGIS RPCs', color: 'text-[#D6885E]', delay: 360 },
              ].map((kpi) => (
                <div key={kpi.label} className="cat-card overflow-hidden rounded-xl p-3.5 text-center">
                  <div
                    className="transition-all duration-700 ease-out"
                    style={{
                      transitionDelay: `${kpi.delay}ms`,
                      transform: rightRevealed ? 'translateY(0px)' : 'translateY(26px)',
                      opacity: rightRevealed ? 1 : 0,
                    }}
                  >
                    <p className={`font-condensed text-3xl tracking-wide ${kpi.color}`}>
                      {kpi.val}
                    </p>
                    <p className="mt-0.5 font-mono text-[10px] font-semibold uppercase text-[#664236]">
                      {kpi.label}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Cat #2 falling & patrolling across the Infinite Tech Marquee */}
      <div className="relative z-20 mt-4 w-full">
        <RoamingPixelCat
          initialX={18}
          initialDir={1}
          minX={5}
          maxX={95}
          size={58}
          speed={0.045}
          fleeRadius={120}
          introSpeech="I'm good!"
          dropClassName="cat-drop-marquee"
        />
        <div
          className="hero-marquee-assemble overflow-hidden border-y-2 border-[#3D231B] bg-[#3D231B] py-3 text-[#FFFDFB]"
          aria-label="Core engineering technologies"
        >
          <div className="animate-marquee">
            {[...MARQUEE_STACK, ...MARQUEE_STACK].map((item, idx) => (
              <span
                key={`${item}-${idx}`}
                className="mx-5 inline-flex items-center gap-5 font-condensed text-lg tracking-wider text-[#FFFDFB] sm:text-xl"
              >
                <span>{item}</span>
                <span
                  className="inline-block h-2 w-2 rotate-45 bg-[#F2BD91]"
                  aria-hidden="true"
                />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
