import { useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  Cat,
  CookingPot,
  Cube,
  FilmSlate,
  GlobeHemisphereEast,
  Headphones,
  SneakerMove,
  Sparkle,
} from '@phosphor-icons/react';
import { HOBBIES, PROFILE } from '../data/portfolio';
import { CursorBorderDraw } from './CursorBorderDraw';
import { FeatherPenWriter } from './FeatherPenWriter';
import { PixelCatSprite } from './PixelCat';

type StoryPhase =
  | 'idle'
  | 'mischief-door-in'
  | 'mischief-walk-in'
  | 'knock-letters'
  | 'mischief-walk-out'
  | 'fixer-sigh'
  | 'fixer-mood'
  | 'fixer-walk-out-desk'
  | 'fixer-door-in-card'
  | 'fixer-walk-in-card'
  | 'fixer-repair'
  | 'fixer-walk-out-card'
  | 'fixer-door-in-desk'
  | 'fixer-walk-in-desk';

type FixerMood = 'angry' | 'exhausted';

const HOBBY_ICONS: Record<string, typeof Cat> = {
  marathon: SneakerMove,
  '3d-vroid': Cube,
  anime: FilmSlate,
  manhwa: BookOpen,
  cats: Cat,
  music: Headphones,
  cooking: CookingPot,
};

const CRAFT_HIGHLIGHTS = [
  {
    title: 'Modern Full-Stack Web Dev',
    detail:
      'Building fast, type-safe interfaces and static or interactive web platforms with React, Astro, TypeScript, Tailwind CSS, and Three.js.',
  },
  {
    title: 'Local-First AI Systems',
    detail:
      'Running private bilingual models on consumer GPUs with Ollama, Rust agent tooling, and strict local privacy boundaries.',
  },
  {
    title: 'Native Linux Desktop Shells',
    detail:
      'Writing custom desktop shells in GNOME GJS and KDE QML instead of stopping at themes.',
  },
  {
    title: 'Database-First Safety',
    detail:
      'Keeping business logic inside PostgreSQL Row-Level Security and PostGIS spatial functions.',
  },
];

const ABOUT_TEXT =
  "Born in Madagascar, now studying Computer Science in India. I think in Malagasy, work in English, and fall back to French when I'm stuck, which is why ZeroAI speaks more than one language. Like the cat on this page, I knock systems apart on purpose. Unlike the cat, I put them back together cleaner.";

/**
 * Tiny arched pixel wooden door that smoothly opens when a cat enters or leaves a Bento card
 * and disappears cleanly once the cat has passed through.
 */
function MagicPixelDoor({ open, side = 'right' }: { open: boolean; side?: 'left' | 'right' }) {
  return (
    <div
      className={`pointer-events-none absolute bottom-3 z-20 flex flex-col items-center transition-all duration-300 ${
        side === 'left' ? 'left-3' : 'right-3'
      }`}
      style={{
        opacity: open ? 1 : 0,
        transform: open ? 'scale(1)' : 'scale(0.4)',
      }}
      aria-hidden="true"
    >
      <svg
        width="34"
        height="44"
        viewBox="0 0 17 22"
        shapeRendering="crispEdges"
        className="pixelated drop-shadow-sm"
      >
        <rect x="3" y="1" width="11" height="2" fill="#71463B" />
        <rect x="2" y="3" width="13" height="19" fill="#71463B" />
        <rect x="4" y="3" width="9" height="18" fill="#FCE8D5" />
        <rect x="5" y="4" width="7" height="17" fill="#3D231B" />
        <rect x="11" y="4" width="3" height="17" fill="#D6885E" />
        <rect x="12" y="12" width="1" height="1" fill="#F2BD91" />
      </svg>
    </div>
  );
}

/**
 * Pixel-art Laptop Cat with animated walk stride, typing screen flicker,
 * angry pixel mark, and exact "I'm ok!" favicon resting pose.
 */
function LaptopPixelCat({
  mode,
  mood,
  walkFrame,
  flipX = false,
}: {
  mode: 'pause' | 'sigh' | 'mood' | 'walk' | 'typing';
  mood: FixerMood;
  walkFrame: 0 | 1;
  flipX?: boolean;
}) {
  if (mode === 'pause') {
    return (
      <div className="relative inline-flex items-end gap-1.5" aria-hidden="true">
        <span className="font-pixel animate-zzz absolute -top-4 right-1 text-[9px] font-bold text-[#8F5A4B]">
          zZz
        </span>
        <div className="relative h-14 w-16 overflow-hidden rounded-xl border-2 border-[#71463B] bg-[#FFFDFB] p-0.5 shadow-[2px_2px_0px_0px_#F2BD91]">
          <img
            src={PROFILE.catMascot}
            alt=""
            className="h-full w-full scale-110 object-contain"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="relative inline-flex items-end gap-1" aria-hidden="true">
      {mode === 'mood' && mood === 'angry' && (
        <svg
          width="14"
          height="14"
          viewBox="0 0 7 7"
          shapeRendering="crispEdges"
          className="pixelated absolute -right-1 -top-3"
          aria-hidden="true"
        >
          <rect x="2" y="0" width="1" height="2" fill="#B91C1C" />
          <rect x="4" y="0" width="1" height="2" fill="#B91C1C" />
          <rect x="0" y="2" width="2" height="1" fill="#B91C1C" />
          <rect x="5" y="2" width="2" height="1" fill="#B91C1C" />
          <rect x="0" y="4" width="2" height="1" fill="#B91C1C" />
          <rect x="5" y="4" width="2" height="1" fill="#B91C1C" />
          <rect x="2" y="5" width="1" height="2" fill="#B91C1C" />
          <rect x="4" y="5" width="1" height="2" fill="#B91C1C" />
        </svg>
      )}

      <PixelCatSprite
        pose={mode === 'walk' ? (walkFrame === 0 ? 'walk1' : 'walk2') : 'sit'}
        flipX={flipX}
        size={46}
      />

      <svg
        width="26"
        height="20"
        viewBox="0 0 13 10"
        shapeRendering="crispEdges"
        className="pixelated -ml-1 mb-0.5"
      >
        <rect x="1" y="1" width="8" height="6" fill="#71463B" />
        <rect x="2" y="2" width="6" height="4" fill={mode === 'typing' ? '#D5E8E5' : '#C3BEB3'} />
        {mode === 'typing' && (
          <>
            <rect x="3" y="3" width={walkFrame === 0 ? '4' : '2'} height="1" fill="#255C46" />
            <rect x="3" y="5" width={walkFrame === 0 ? '2' : '5'} height="1" fill="#D6885E" />
          </>
        )}
        <rect x="0" y="7" width="12" height="2" fill="#71463B" />
        <rect x="1" y="7" width="10" height="1" fill="#C3BEB3" />
      </svg>
    </div>
  );
}

function PlayableHeading({
  text,
  fallenSet,
  className = '',
}: {
  text: string;
  fallenSet: Set<number>;
  className?: string;
}) {
  return (
    <h3
      className={`font-condensed text-3xl uppercase leading-none tracking-wide text-[#3D231B] sm:text-4xl ${className}`}
    >
      {text.split('').map((ch, idx) => {
        const isFallen = fallenSet.has(idx);
        const tiltDeg = idx % 2 === 0 ? -24 : 28;
        const dropPx = idx % 2 === 0 ? 32 : 26;
        return (
          <span
            key={`${idx}-${ch}`}
            className="inline-block transition-all duration-700"
            style={{
              transform: isFallen
                ? `translate3d(${idx % 2 === 0 ? -4 : 5}px, ${dropPx}px, 0) rotate(${tiltDeg}deg)`
                : 'translate3d(0, 0, 0) rotate(0deg)',
              color: isFallen ? '#D6885E' : undefined,
              transitionTimingFunction: isFallen
                ? 'cubic-bezier(0.55, 0.06, 0.68, 0.19)'
                : 'cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            {ch === ' ' ? '\u00A0' : ch}
          </span>
        );
      })}
    </h3>
  );
}

const TARGET_FALLEN_LETTERS: Record<number, number[]> = {
  0: [3, 6],
  1: [2, 5],
  2: [1, 4],
};

export function PersoBento() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [playKey, setPlayKey] = useState(0);
  const [inView, setInView] = useState(false);

  const [targetCard, setTargetCard] = useState<0 | 1 | 2>(0);
  const [phase, setPhase] = useState<StoryPhase>('idle');
  const [fixerMood, setFixerMood] = useState<FixerMood>('exhausted');
  const [walkFrame, setWalkFrame] = useState<0 | 1>(0);
  const [fallenByCard, setFallenByCard] = useState<Record<number, Set<number>>>({
    0: new Set(),
    1: new Set(),
    2: new Set(),
  });

  // Smooth, natural paw stride animation ticker (alternates walk1 <-> walk2 while cats walk or type)
  useEffect(() => {
    const isMovingOrTyping =
      phase === 'mischief-walk-in' ||
      phase === 'mischief-walk-out' ||
      phase === 'fixer-walk-out-desk' ||
      phase === 'fixer-door-in-card' ||
      phase === 'fixer-walk-in-card' ||
      phase === 'fixer-repair' ||
      phase === 'fixer-walk-out-card' ||
      phase === 'fixer-door-in-desk' ||
      phase === 'fixer-walk-in-desk';

    if (!isMovingOrTyping) return;
    const id = window.setInterval(() => {
      setWalkFrame((f) => (f === 0 ? 1 : 0));
    }, 180);
    return () => window.clearInterval(id);
  }, [phase]);

  // Replay border drawing and feather pen when scrolling into Section 01
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries[0]?.isIntersecting ?? false;
        setInView(visible);
        if (visible) {
          setPlayKey((k) => k + 1);
        }
      },
      { threshold: 0.16 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Smooth step-by-step two-cat Bento loop with disappearing doors
  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const timers: number[] = [];
    const schedule = (ms: number, fn: () => void) => {
      timers.push(window.setTimeout(fn, ms));
    };

    const runCycle = (cardIdx: 0 | 1 | 2, mood: FixerMood) => {
      setTargetCard(cardIdx);
      setFixerMood(mood);
      setPhase('idle');

      // 1. Magic door pops open on left wall of target card
      schedule(2400, () => setPhase('mischief-door-in'));
      // 2. Playful cat walks smoothly out of the door toward the center (door disappears once cat walks in)
      schedule(3000, () => setPhase('mischief-walk-in'));
      // 3. Playful cat hops and bats 2 letters loose
      schedule(4700, () => {
        setPhase('knock-letters');
        setFallenByCard((prev) => ({
          ...prev,
          [cardIdx]: new Set(TARGET_FALLEN_LETTERS[cardIdx]),
        }));
      });
      // 4. Right escape door opens and playful cat runs smoothly into it to hide (door disappears right after)
      schedule(6300, () => setPhase('mischief-walk-out'));
      // 5. Laptop cat wakes up at Desk and ALWAYS sighs first
      schedule(8100, () => setPhase('fixer-sigh'));
      // 6. Shows angry or exhausted mood
      schedule(9800, () => setPhase('fixer-mood'));
      // 7. Desk door opens and Laptop cat walks smoothly out carrying laptop
      schedule(11400, () => setPhase('fixer-walk-out-desk'));
      // 8. Target card door opens at 88%, cat steps out and walks smoothly to 48%
      schedule(13000, () => setPhase('fixer-door-in-card'));
      schedule(13250, () => setPhase('fixer-walk-in-card'));
      // 9. Laptop cat sits, types on laptop, and snaps fallen letters smoothly back into place
      schedule(15000, () => {
        setPhase('fixer-repair');
        schedule(1150, () => {
          setFallenByCard((prev) => ({
            ...prev,
            [cardIdx]: new Set(),
          }));
        });
      });
      // 10. Target card door opens and Laptop cat walks smoothly out from 48% -> 88%
      schedule(17400, () => setPhase('fixer-walk-out-card'));
      // 11. Desk door opens at 12%, Laptop cat steps in and walks smoothly back to 84%
      schedule(19000, () => setPhase('fixer-door-in-desk'));
      schedule(19250, () => setPhase('fixer-walk-in-desk'));
      schedule(20900, () => {
        const nextCard = ((cardIdx + 1) % 3) as 0 | 1 | 2;
        const nextMood: FixerMood = mood === 'exhausted' ? 'angry' : 'exhausted';
        runCycle(nextCard, nextMood);
      });
    };

    runCycle(0, 'exhausted');

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [inView]);

  // Smooth door states: doors open while cat passes, then disappear immediately
  const mischiefDoorLeft = (card: number) =>
    targetCard === card && phase === 'mischief-door-in';
  const mischiefDoorRight = (card: number) =>
    targetCard === card && phase === 'mischief-walk-out';
  const fixerDoorOnCard = (card: number) =>
    targetCard === card &&
    (phase === 'fixer-door-in-card' ||
      phase === 'fixer-walk-in-card' ||
      phase === 'fixer-walk-out-card');
  const fixerDoorOnDesk =
    phase === 'fixer-walk-out-desk' ||
    phase === 'fixer-door-in-desk' ||
    phase === 'fixer-walk-in-desk';

  const mischiefVisibleInCard = (card: number) =>
    targetCard === card &&
    (phase === 'mischief-door-in' ||
      phase === 'mischief-walk-in' ||
      phase === 'knock-letters' ||
      phase === 'mischief-walk-out');

  const fixerVisibleInCard = (card: number) =>
    targetCard === card &&
    (phase === 'fixer-door-in-card' ||
      phase === 'fixer-walk-in-card' ||
      phase === 'fixer-repair' ||
      phase === 'fixer-walk-out-card');

  const fixerVisibleAtDesk =
    phase === 'idle' ||
    phase === 'mischief-door-in' ||
    phase === 'mischief-walk-in' ||
    phase === 'knock-letters' ||
    phase === 'mischief-walk-out' ||
    phase === 'fixer-sigh' ||
    phase === 'fixer-mood' ||
    phase === 'fixer-walk-out-desk' ||
    phase === 'fixer-door-in-desk' ||
    phase === 'fixer-walk-in-desk';

  const renderCardVisitors = (card: 0 | 1 | 2) => {
    const mischiefX =
      phase === 'mischief-door-in'
        ? '8%'
        : phase === 'mischief-walk-in' || phase === 'knock-letters'
        ? '44%'
        : '88%';
    const mischiefOpacity = phase === 'mischief-door-in' ? 0.35 : 1;

    const fixerX =
      phase === 'fixer-door-in-card' || phase === 'fixer-walk-out-card'
        ? '88%'
        : '48%';

    return (
      <>
        <MagicPixelDoor open={mischiefDoorLeft(card)} side="left" />
        <MagicPixelDoor open={mischiefDoorRight(card) || fixerDoorOnCard(card)} side="right" />

        {/* Mischievous playful cat walking smoothly with alternating paws */}
        {mischiefVisibleInCard(card) && (
          <div
            className="pointer-events-none absolute bottom-3 z-30 flex flex-col items-center"
            style={{
              left: mischiefX,
              opacity: mischiefOpacity,
              transform: `translate3d(-50%, ${phase === 'knock-letters' ? '-14px' : '0px'}, 0)`,
              transition:
                'left 1450ms linear, transform 320ms cubic-bezier(0.22, 1, 0.36, 1), opacity 350ms ease',
            }}
            aria-hidden="true"
          >
            <span className="font-pixel mb-0.5 rounded border border-[#71463B] bg-[#FFFDFB] px-1.5 py-0.5 text-[9px] font-bold text-[#3D231B]">
              {phase === 'mischief-door-in' || phase === 'mischief-walk-in'
                ? 'ooh, letters!'
                : phase === 'knock-letters'
                ? 'boop! hehe'
                : 'oops! hide!'}
            </span>
            <PixelCatSprite
              pose={
                phase === 'knock-letters'
                  ? 'hop'
                  : walkFrame === 0
                  ? 'walk1'
                  : 'walk2'
              }
              size={44}
            />
          </div>
        )}

        {/* Laptop-fixing cat smoothly walking in, repairing, and walking back out */}
        {fixerVisibleInCard(card) && (
          <div
            className="pointer-events-none absolute bottom-3 z-30 flex flex-col items-center"
            style={{
              left: fixerX,
              transform: 'translate3d(-50%, 0, 0)',
              transition: 'left 1450ms linear',
            }}
            aria-hidden="true"
          >
            <span className="font-pixel mb-0.5 rounded border border-[#71463B] bg-[#FCE8D5] px-2 py-0.5 text-[9px] font-bold text-[#3D231B]">
              {phase === 'fixer-walk-in-card'
                ? fixerMood === 'angry'
                  ? 'coming!! >:('
                  : 'on my way...'
                : phase === 'fixer-repair'
                ? '*tap tap* fixing...'
                : 'done... back to nap'}
            </span>
            <LaptopPixelCat
              mode={phase === 'fixer-repair' ? 'typing' : 'walk'}
              mood={fixerMood}
              walkFrame={walkFrame}
              flipX={phase !== 'fixer-walk-out-card'}
            />
          </div>
        )}
      </>
    );
  };

  return (
    <section id="about" ref={sectionRef} className="scroll-mt-24 overflow-x-clip py-16 sm:py-22">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#8F5A4B]">
              01 / Perso
            </p>
            <h2 className="mt-1 font-condensed text-4xl uppercase leading-[0.94] tracking-wide text-[#3D231B] sm:text-6xl">
              Beyond The <span className="text-[#D6885E]">Terminal.</span>
            </h2>
          </div>
        </div>

        {/* 4 Interconnected Bento Cards with border drawn by "perso" cursor */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* LEFT STACK: About Me & Languages + Compact Laptop Cat Strip right below it */}
          <div className="about-slide-left flex min-w-0 flex-col gap-5 lg:col-span-7">
            <CursorBorderDraw
              cursorLabel="perso"
              cursorColor="#71463B"
              borderColor="#71463B"
              strokeWidth={2}
              borderRadius={16}
              playKey={playKey}
              delayMs={150}
              durationMs={1650}
              restCorner="top-right"
              className="flex-1 rounded-2xl bg-gradient-to-br from-[#FCE8D5]/92 via-[#FFFDFB]/95 to-[#EBF4F3]/90 shadow-[6px_6px_0px_0px_rgba(113,70,59,0.16)] backdrop-blur-md"
            >
              <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl p-6 pb-16 sm:p-8 sm:pb-16">
                <div>
                  <div className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-[#8F5A4B]">
                    <GlobeHemisphereEast size={16} weight="duotone" aria-hidden="true" />
                    <span>Story &amp; Languages</span>
                  </div>
                  <div className="mt-2">
                    <PlayableHeading text="ABOUT ME" fallenSet={fallenByCard[0]} />
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#664236] sm:text-base">
                    <FeatherPenWriter
                      text={ABOUT_TEXT}
                      playKey={playKey}
                      delayMs={550}
                      charSpeedMs={20}
                    />
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {PROFILE.languages.map((lang) => (
                    <span
                      key={lang}
                      className="rounded-xl border border-[#71463B]/30 bg-[#FFFDFB] px-3.5 py-1.5 font-mono text-xs font-bold text-[#3D231B]"
                    >
                      {lang}
                    </span>
                  ))}
                </div>

                {renderCardVisitors(0)}
              </div>
            </CursorBorderDraw>

            {/* BENTO 3: Compact Laptop Cat Resting Strip right below ABOUT ME */}
            <div className="relative overflow-hidden rounded-2xl border-2 border-[#71463B] bg-[#FFFDFB]/95 px-5 py-3.5 shadow-[5px_5px_0px_0px_rgba(113,70,59,0.14)]">
              <div className="relative flex min-h-[68px] items-end justify-between">
                <div className="font-mono text-xs font-semibold text-[#664236]">
                  {phase === 'fixer-sigh' ? (
                    <span className="font-pixel text-[#71463B]">*sigh*...</span>
                  ) : phase === 'fixer-mood' ? (
                    <span
                      className={`font-pixel font-bold ${
                        fixerMood === 'angry' ? 'text-[#B91C1C]' : 'text-[#8F5A4B]'
                      }`}
                    >
                      {fixerMood === 'angry' ? 'again?! >:(' : 'so exhausted... -_-'}
                    </span>
                  ) : !fixerVisibleAtDesk ? (
                    <span className="font-pixel text-[#8F5A4B]">out fixing letters...</span>
                  ) : (
                    <span className="font-pixel text-[#71463B]">status: resting</span>
                  )}
                </div>

                {fixerVisibleAtDesk && (
                  <div
                    className="absolute bottom-0 z-30"
                    style={{
                      left:
                        phase === 'fixer-walk-out-desk' || phase === 'fixer-door-in-desk'
                          ? '12%'
                          : '88%',
                      transform: 'translate3d(-50%, 0, 0)',
                      transition:
                        phase === 'fixer-door-in-desk' ? 'none' : 'left 1350ms linear',
                    }}
                  >
                    <LaptopPixelCat
                      mode={
                        phase === 'fixer-sigh'
                          ? 'sigh'
                          : phase === 'fixer-mood'
                          ? 'mood'
                          : phase === 'fixer-walk-out-desk' ||
                            phase === 'fixer-door-in-desk' ||
                            phase === 'fixer-walk-in-desk'
                          ? 'walk'
                          : 'pause'
                      }
                      mood={fixerMood}
                      walkFrame={walkFrame}
                      flipX={phase === 'fixer-walk-out-desk'}
                    />
                  </div>
                )}
              </div>

              <MagicPixelDoor open={fixerDoorOnDesk} side="left" />
            </div>
          </div>

          {/* RIGHT COLUMN: Under The Hood filling full matching height */}
          <div className="about-slide-right min-w-0 lg:col-span-5">
            <CursorBorderDraw
              cursorLabel="perso"
              cursorColor="#D6885E"
              borderColor="#71463B"
              strokeWidth={2}
              borderRadius={16}
              playKey={playKey}
              delayMs={450}
              durationMs={1500}
              restCorner="top-right"
              className="h-full rounded-2xl bg-[#EBF4F3]/92 shadow-[5px_5px_0px_0px_rgba(113,70,59,0.14)] backdrop-blur-md"
            >
              <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl p-6 pb-16">
                <div>
                  <div className="flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#8F5A4B]">
                    <Sparkle size={14} weight="duotone" aria-hidden="true" />
                    <span>What I Enjoy Building Most</span>
                  </div>
                  <div className="mt-1.5">
                    <PlayableHeading text="UNDER THE HOOD" fallenSet={fallenByCard[2]} />
                  </div>

                  <ul className="mt-4 space-y-2.5">
                    {CRAFT_HIGHLIGHTS.map((item) => (
                      <li
                        key={item.title}
                        className="rounded-xl border border-[#71463B]/20 bg-[#FFFDFB]/92 px-3.5 py-2.5"
                      >
                        <p className="font-display text-sm font-bold text-[#3D231B]">{item.title}</p>
                        <p className="mt-0.5 text-xs leading-relaxed text-[#664236]">
                          {item.detail}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>

                {renderCardVisitors(2)}
              </div>
            </CursorBorderDraw>
          </div>

          {/* BENTO 1: Hobbies (Full-Width Clean Grid including 3D Modeling & VRoid + UTOP 2019 Marathon) */}
          <div className="about-slide-left min-w-0 lg:col-span-12">
            <div className="cat-card relative overflow-hidden rounded-2xl p-6 pb-16 sm:p-7 sm:pb-16">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#8F5A4B]">
                  Off The Keyboard
                </p>
                <span className="rounded-full border border-[#71463B]/25 bg-[#FCE8D5] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#3D231B]">
                  UTOP Madagascar 2019 Finisher
                </span>
              </div>
              <div className="mt-1.5">
                <PlayableHeading text="HOBBIES" fallenSet={fallenByCard[1]} />
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {HOBBIES.map((hobby) => {
                  const Icon = HOBBY_ICONS[hobby.id] ?? Cat;
                  return (
                    <div
                      key={hobby.id}
                      className="rounded-xl border border-[#71463B]/20 bg-[#FFF8F0]/90 p-3.5 transition-colors hover:border-[#D6885E]"
                    >
                      <div className="flex items-center gap-2 text-[#3D231B]">
                        <Icon
                          size={17}
                          weight="duotone"
                          aria-hidden="true"
                          className="text-[#D6885E]"
                        />
                        <p className="font-display text-sm font-bold">{hobby.title}</p>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#664236]">{hobby.note}</p>
                    </div>
                  );
                })}
              </div>

              {renderCardVisitors(1)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
