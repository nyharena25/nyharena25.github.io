import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle,
  Code,
  Flask,
  GitBranch,
  Globe,
  MagnifyingGlassPlus,
  ShieldCheck,
  TerminalWindow,
  Wrench,
} from '@phosphor-icons/react';
import type { ProjectItem } from '../data/portfolio';

const DESKTOP_QUERY = '(min-width: 1024px)';

/** True on lg+ screens, where the pinned scroll-stack runs. Phones/tablets get a plain scrolling list. */
function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(() => window.matchMedia(DESKTOP_QUERY).matches);
  useEffect(() => {
    const mq = window.matchMedia(DESKTOP_QUERY);
    const onChange = () => setIsDesktop(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  return isDesktop;
}

interface ProjectShowcaseProps {
  projects: ProjectItem[];
  onOpenLightbox: (project: ProjectItem, shotIndex: number) => void;
}

const INTRO_LEAD_BOLD = "I don't stop at the surface.";
const INTRO_LEAD_REST =
  ' Most of what I build sits close to the system: Linux desktops, databases, build pipelines, real-time 3D. The goal is the same each time: make it reproducible, make it safe, and leave it cleaner than I found it.';
const INTRO_FULL_LEAD = `${INTRO_LEAD_BOLD}${INTRO_LEAD_REST}`;

const INTRO_HOW_BOLD = 'How I work:';
const INTRO_HOW_REST =
  ' static-first when possible, schemas before data, everything pinned and testable, and a written log of what broke and why.';
const INTRO_FULL_HOW = `${INTRO_HOW_BOLD}${INTRO_HOW_REST}`;

const WORK_MAP_ROWS = [
  {
    area: 'Systems & OS',
    covers:
      'Linux desktop shells (Ny-Flow), the 0xTsoa registry and zerotsoa CLI/TUI, and the ZeroOS immutable desktop',
    tools: ['GJS', 'QML', 'TypeScript', 'Astro', 'Zod', 'bootc'],
  },
  {
    area: 'Full-Stack & Mobile',
    covers:
      'Ek-Ambulance dispatch (PBL-3) and SewaSync (SIH 2026) with real-time concurrency rules enforced in the database',
    tools: ['Next.js 16', 'React Native', 'Supabase', 'PostgreSQL RLS', 'PostGIS'],
  },
  {
    area: 'DevOps & Cloud',
    covers:
      'Happy Monitor (Internship) local LLM GPU observability, gated CI/CD pipelines, deploys, and infrastructure as code',
    tools: ['Docker', 'GitHub Actions', 'Trivy', 'Terraform', 'Prometheus', 'Grafana'],
  },
  {
    area: 'AI & Tools',
    covers:
      'ZeroAI (Malagasy, French, English) with 3D avatars, AI Carbon Footprint Manager (PBL-2), and Merge Auditor',
    tools: ['Rust', 'Bevy', 'Blender', 'VRM', 'LangChain', 'FastAPI', 'Node.js'],
  },
] as const;

/**
 * Pixel Ginger Cat #1 (Presenter Cat):
 * Wears a navy-and-sky striped tie and holds a gently waving presenter pointer stick
 * as if walking an audience through the project screenshot.
 */
function PresenterTieCat() {
  return (
    <div className="relative inline-flex shrink-0 items-end" aria-hidden="true">
      <svg
        width="68"
        height="58"
        viewBox="0 0 24 21"
        shapeRendering="crispEdges"
        className="pixelated drop-shadow-[0_4px_10px_rgba(0,0,0,0.45)]"
      >
        <g
          style={{
            transformOrigin: '15px 12px',
            animation: 'pointer-wave 2.2s ease-in-out infinite',
          }}
        >
          <rect x="15" y="10" width="2" height="1" fill="#F2BD91" />
          <rect x="16" y="9" width="2" height="1" fill="#D6885E" />
          <rect x="17" y="8" width="2" height="1" fill="#D6885E" />
          <rect x="18" y="7" width="2" height="1" fill="#D6885E" />
          <rect x="19" y="6" width="2" height="1" fill="#F2BD91" />
          <rect x="20" y="5" width="2" height="1" fill="#EBF4F3" />
          <rect x="21" y="4" width="2" height="1" fill="#FFFDFB" />
        </g>

        <rect x="4" y="2" width="2" height="2" fill="#3D231B" />
        <rect x="10" y="2" width="2" height="2" fill="#3D231B" />
        <rect x="5" y="3" width="1" height="1" fill="#D6885E" />
        <rect x="11" y="3" width="1" height="1" fill="#D6885E" />

        <rect x="3" y="4" width="10" height="6" fill="#3D231B" />
        <rect x="4" y="4" width="8" height="5" fill="#F2BD91" />
        <rect x="7" y="4" width="2" height="1" fill="#D6885E" />
        <rect x="5" y="6" width="1" height="1" fill="#1E110D" />
        <rect x="10" y="6" width="1" height="1" fill="#1E110D" />
        <rect x="7" y="7" width="2" height="1" fill="#FFFDFB" />
        <rect x="8" y="7" width="1" height="1" fill="#D6885E" />

        <rect x="4" y="10" width="8" height="7" fill="#3D231B" />
        <rect x="5" y="10" width="6" height="6" fill="#F2BD91" />
        <rect x="6" y="10" width="4" height="1" fill="#FFFDFB" />
        <rect x="7" y="10" width="2" height="5" fill="#1E3A5F" />
        <rect x="7" y="11" width="1" height="1" fill="#93C5FD" />
        <rect x="8" y="13" width="1" height="1" fill="#93C5FD" />
        <rect x="7" y="15" width="2" height="1" fill="#1E3A5F" />

        <rect x="11" y="11" width="4" height="2" fill="#3D231B" />
        <rect x="11" y="11" width="3" height="1" fill="#F2BD91" />
        <rect x="13" y="11" width="2" height="1" fill="#FFFDFB" />

        <rect x="1" y="13" width="3" height="2" fill="#3D231B" />
        <rect x="2" y="14" width="2" height="1" fill="#D6885E" />
        <rect x="0" y="11" width="2" height="3" fill="#3D231B" />
        <rect x="1" y="11" width="1" height="2" fill="#F2BD91" />

        <rect x="5" y="17" width="2" height="3" fill="#3D231B" />
        <rect x="5" y="19" width="2" height="1" fill="#FFFDFB" />
        <rect x="9" y="17" width="2" height="3" fill="#3D231B" />
        <rect x="9" y="19" width="2" height="1" fill="#FFFDFB" />
      </svg>
    </div>
  );
}

/**
 * Pixel Ginger Cat #2 (Analyst Cat):
 * Wears oversized round glasses with ice-mint lens glint and sits beside its glowing laptop
 * auditing metrics and stack details.
 */
function GlassesLaptopCat() {
  // Laptop screen code flicker. Local state, so only this small drawing re-renders.
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => setTick((t) => t + 1), 650);
    return () => window.clearInterval(id);
  }, []);
  return (
    <div
      className="relative inline-flex shrink-0 items-end gap-1"
      style={{ animation: 'cat-breathe 2.6s ease-in-out infinite' }}
      aria-hidden="true"
    >
      <svg
        width="78"
        height="54"
        viewBox="0 0 26 18"
        shapeRendering="crispEdges"
        className="pixelated drop-shadow-[0_4px_10px_rgba(0,0,0,0.45)]"
      >
        <rect x="1" y="11" width="3" height="2" fill="#3D231B" />
        <rect x="0" y="9" width="2" height="3" fill="#3D231B" />
        <rect x="1" y="9" width="1" height="2" fill="#D6885E" />

        <rect x="5" y="1" width="2" height="2" fill="#3D231B" />
        <rect x="11" y="1" width="2" height="2" fill="#3D231B" />
        <rect x="6" y="2" width="1" height="1" fill="#D6885E" />
        <rect x="12" y="2" width="1" height="1" fill="#D6885E" />

        <rect x="4" y="3" width="10" height="6" fill="#3D231B" />
        <rect x="5" y="3" width="8" height="5" fill="#F2BD91" />
        <rect x="8" y="3" width="2" height="1" fill="#D6885E" />

        <rect x="4" y="4" width="4" height="4" fill="#1E110D" />
        <rect x="5" y="5" width="2" height="2" fill="#EBF4F3" />
        <rect x="5" y="5" width="1" height="1" fill="#FFFDFB" />
        <rect x="8" y="5" width="2" height="1" fill="#1E110D" />
        <rect x="10" y="4" width="4" height="4" fill="#1E110D" />
        <rect x="11" y="5" width="2" height="2" fill="#EBF4F3" />
        <rect x="11" y="5" width="1" height="1" fill="#FFFDFB" />
        <rect x="8" y="7" width="2" height="1" fill="#D6885E" />

        <rect x="4" y="9" width="9" height="7" fill="#3D231B" />
        <rect x="5" y="9" width="7" height="6" fill="#F2BD91" />
        <rect x="6" y="10" width="1" height="2" fill="#D6885E" />
        <rect x="8" y="11" width="1" height="2" fill="#D6885E" />
        <rect x="11" y="13" width="3" height="2" fill="#FFFDFB" />

        <rect x="15" y="7" width="9" height="7" fill="#1E110D" />
        <rect x="16" y="8" width="7" height="5" fill="#2A3F3D" />
        <rect x="17" y="9" width={tick % 2 === 0 ? '4' : '2'} height="1" fill="#9ACBC4" />
        <rect x="17" y="11" width={tick % 2 === 0 ? '2' : '5'} height="1" fill="#F2BD91" />
        <rect x="13" y="14" width="12" height="2" fill="#C3BEB3" />
        <rect x="13" y="15" width="12" height="1" fill="#71463B" />
      </svg>
    </div>
  );
}

/**
 * Single full-page Linux desktop window representing one shipped project.
 */
function LinuxProjectWindow({
  project,
  index,
  total,
  onOpenLightbox,
  onJumpToIndex,
}: {
  project: ProjectItem;
  index: number;
  total: number;
  onOpenLightbox: (project: ProjectItem, shotIndex: number) => void;
  onJumpToIndex: (targetIndex: number) => void;
}) {
  const [shotIndex, setShotIndex] = useState(0);
  const currentShot = project.screenshots[shotIndex] ?? project.screenshots[0];
  const isPublic = project.status === 'public';
  const isInDev = project.status === 'in-development';

  return (
    <article className="flex w-full lg:h-[min(92dvh,810px)] max-w-[1320px] min-w-0 flex-col overflow-hidden rounded-2xl border-2 border-[#F2BD91]/40 bg-[#22130F] shadow-[0_28px_80px_rgba(0,0,0,0.72),0_0_0_1px_rgba(242,189,145,0.12)]">
      {/* LINUX WINDOW TITLEBAR */}
      <header className="flex h-10 shrink-0 items-center justify-between gap-2 border-b border-[#F2BD91]/20 bg-[#170C09] px-3 sm:h-11 sm:gap-3 sm:px-4">
        {/* Left: Linux WM Controls + Shell Path */}
        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
          <div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full border border-[#3D231B] bg-[#D6885E] sm:h-3 sm:w-3" />
            <span className="h-2.5 w-2.5 rounded-full border border-[#3D231B] bg-[#F2BD91] sm:h-3 sm:w-3" />
            <span className="h-2.5 w-2.5 rounded-full border border-[#3D231B] bg-[#9ACBC4] sm:h-3 sm:w-3" />
          </div>
          <div className="flex min-w-0 items-center gap-1.5 font-mono text-[11px] text-[#F3E2D4]/85">
            <TerminalWindow size={14} weight="bold" className="shrink-0 text-[#F2BD91]" aria-hidden="true" />
            <span className="truncate">
              <span className="hidden sm:inline">nyharena@zeroos:~/shipped/</span>
              <span className="font-bold text-[#FFFDFB]">{project.windowSlug}</span>
            </span>
          </div>
        </div>

        {/* Right: Milestone Badge + Status Pill + Window Counter */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <span className="hidden rounded-md border border-[#F2BD91]/50 bg-[#F2BD91]/15 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#F2BD91] md:inline-flex">
            {project.milestone}
          </span>
          <span
            className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full border px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wide sm:px-2.5 sm:text-[10px] ${
              isInDev
                ? 'border-[#F2BD91] bg-[#F2BD91]/18 text-[#F2BD91]'
                : isPublic
                ? 'border-[#9ACBC4] bg-[#9ACBC4]/18 text-[#D8F3EF]'
                : 'border-[#F3E2D4]/30 bg-[#281712] text-[#F3E2D4]'
            }`}
          >
            {isInDev ? (
              <Wrench size={10} weight="bold" aria-hidden="true" />
            ) : isPublic ? (
              <CheckCircle size={10} weight="fill" aria-hidden="true" />
            ) : (
              <Flask size={10} weight="bold" aria-hidden="true" />
            )}
            {project.statusLabel}
          </span>
          <span className="whitespace-nowrap rounded-md border border-[#F2BD91]/30 bg-[#281712] px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#F2BD91] sm:px-2">
            {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </span>
        </div>
      </header>

      {/* LINUX WINDOW WORKSPACE BODY (Clean vertical stack on mobile, tiled 12-col bento on desktop) */}
      <div className="flex min-h-0 min-w-0 w-full flex-1 flex-col gap-3 p-2.5 sm:p-4 lg:grid lg:grid-cols-12 lg:gap-3.5 lg:overflow-hidden">
        {/* LEFT TILED PANE (7 cols): Screenshot Viewport + Presenter Cat with Tie & Stick */}
        <div className="flex w-full min-w-0 shrink-0 flex-col justify-between rounded-xl border border-[#F2BD91]/20 bg-[#2A1812]/95 p-2.5 sm:p-3 lg:col-span-7 lg:min-h-0 lg:shrink">
          {/* Sub-pane Header Bar */}
          <div className="mb-2 flex items-center justify-between gap-2 border-b border-[#F2BD91]/12 pb-2">
            <div className="flex min-w-0 items-center gap-1.5 font-mono text-[10px] sm:gap-2 sm:text-[11px]">
              <span className="shrink-0 rounded bg-[#170C09] px-1.5 py-0.5 font-bold text-[#9ACBC4] sm:px-2">
                VIEWPORT
              </span>
              <span className="truncate text-[#F3E2D4]/80">
                {project.category} · {project.year}
              </span>
            </div>
            {project.screenshots.length > 1 && (
              <div className="flex shrink-0 items-center gap-1">
                {project.screenshots.map((shot, i) => (
                  <button
                    key={shot.src}
                    type="button"
                    onClick={() => setShotIndex(i)}
                    aria-pressed={i === shotIndex}
                    className={`h-7 w-7 cursor-pointer rounded-md border font-mono text-[11px] font-bold transition-colors ${
                      i === shotIndex
                        ? 'border-[#F2BD91] bg-[#F2BD91] text-[#1D110D]'
                        : 'border-[#F2BD91]/30 bg-[#170C09] text-[#F3E2D4] hover:border-[#F2BD91]'
                    }`}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Crisp Framed Screenshot Display */}
          {currentShot && (
            <button
              type="button"
              onClick={() => onOpenLightbox(project, shotIndex)}
              className="group relative flex aspect-[16/10] w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg border border-[#F2BD91]/25 bg-[#120A07] text-left focus-visible:outline-offset-4 lg:aspect-auto lg:min-h-[230px] lg:flex-1"
              aria-label={`Inspect full screen screenshot for ${project.title}: ${currentShot.caption}`}
            >
              <img
                src={currentShot.src}
                alt={currentShot.alt}
                loading={index === 0 ? 'eager' : 'lazy'}
                decoding="async"
                className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.015]"
              />
              <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-lg border border-[#F2BD91]/60 bg-[#170C09]/92 px-2 py-1 font-mono text-[10px] font-semibold text-[#FFFDFB] backdrop-blur-sm transition-colors group-hover:bg-[#F2BD91] group-hover:text-[#170C09] sm:bottom-2.5 sm:right-2.5 sm:px-2.5 sm:text-[11px]">
                <MagnifyingGlassPlus size={13} weight="bold" aria-hidden="true" />
                Inspect
              </span>
            </button>
          )}

          {/* Presenter Cat Rail (Cat with Tie & Pointer Stick presenting this window) */}
          <div className="mt-2.5 flex items-end justify-between gap-2.5 border-t border-[#F2BD91]/15 pt-2.5">
            <div className="flex min-w-0 flex-1 items-end gap-2.5 sm:gap-3">
              <div className="shrink-0 origin-bottom-left scale-[0.82] sm:scale-100">
                <PresenterTieCat />
              </div>
              <div className="min-w-0 flex-1 pb-0.5">
                <span className="font-pixel inline-block max-w-full break-words rounded-md border border-[#F2BD91]/45 bg-[#170C09] px-2 py-1 text-[9px] font-bold leading-snug text-[#F2BD91] sm:px-2.5 sm:text-[10px]">
                  {project.presenterNote}
                </span>
                {currentShot && (
                  <p className="mt-1 line-clamp-1 font-mono text-[10px] text-[#F3E2D4]/80 sm:text-[11px]">
                    {currentShot.caption}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT TILED PANE (5 cols): Competence Dossier + Glasses-Laptop Analyst Cat */}
        <div className="flex w-full min-w-0 shrink-0 flex-col gap-3 lg:col-span-5 lg:min-h-0 lg:shrink">
          {/* Top Dossier Tile */}
          <div className="flex w-full min-w-0 flex-col justify-between rounded-xl border border-[#F2BD91]/20 bg-[#2A1812]/95 p-3 sm:p-3.5 lg:min-h-0 lg:flex-1 lg:overflow-hidden">
            <div className="min-w-0">
              {/* Proven Competence Banner */}
              <div className="flex items-center justify-between gap-2.5 rounded-lg border border-[#9ACBC4]/30 bg-[#170C09] px-2.5 py-1.5 sm:gap-3 sm:px-3 sm:py-2">
                <div className="min-w-0">
                  <p className="inline-flex items-center gap-1 font-mono text-[9px] font-bold uppercase tracking-wider text-[#9ACBC4] sm:text-[10px]">
                    <ShieldCheck size={12} weight="fill" aria-hidden="true" />
                    Proven Competence
                  </p>
                  <p className="mt-0.5 break-words text-[11px] font-bold leading-snug text-[#FFFDFB] sm:text-xs">
                    {project.competence}
                  </p>
                </div>
                <div className="shrink-0 border-l border-[#F2BD91]/20 pl-2.5 text-right sm:pl-3">
                  <p className="font-condensed text-xl leading-none text-[#F2BD91] sm:text-2xl">
                    {project.impactMetric}
                  </p>
                  <p className="mt-0.5 font-mono text-[8px] uppercase text-[#F3E2D4]/80 sm:text-[9px]">
                    {project.impactLabel}
                  </p>
                </div>
              </div>

              <div className="mt-2 flex flex-wrap items-center gap-2 sm:mt-2.5">
                <h3 className="font-display text-xl font-extrabold tracking-tight text-[#FFFDFB] sm:text-[22px] sm:leading-tight">
                  {project.title}
                </h3>
                <span className="inline-flex rounded-md border border-[#F2BD91]/45 bg-[#170C09] px-2 py-0.5 font-mono text-[9px] font-bold uppercase text-[#F2BD91] md:hidden">
                  {project.milestone}
                </span>
              </div>
              <p className="mt-0.5 font-mono text-[10.5px] font-semibold text-[#F2BD91] sm:text-[11px]">
                {project.subtitle}
              </p>
              <p className="mt-1.5 text-xs leading-[1.45] text-[#F3E2D4]/90 sm:text-[12.5px]">
                {project.summary}
              </p>

              <ul className="mt-2 space-y-1">
                {project.highlights.slice(0, 3).map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-[11.5px] leading-snug text-[#FFFDFB]/90"
                  >
                    <span
                      className="mt-1.5 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-[#F2BD91]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Stack + Exact Repo Links */}
            <div className="mt-2.5 shrink-0 space-y-2">
              <div className="flex flex-wrap gap-1" aria-label="Technologies used">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded border border-[#F2BD91]/25 bg-[#170C09] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#FCE8D5]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-1.5 border-t border-[#F2BD91]/15 pt-2">
                {project.repos.map((repo) => {
                  const isLive = repo.platform === 'live';
                  return (
                    <a
                      key={repo.url}
                      href={repo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex min-h-[30px] items-center gap-1.5 rounded-lg px-2.5 py-1 font-mono text-[11px] font-bold transition-colors ${
                        isLive
                          ? 'border-2 border-[#F2BD91] bg-[#F2BD91] text-[#170C09] hover:bg-[#FCE8D5]'
                          : 'border border-[#F2BD91]/40 bg-[#170C09] text-[#FFFDFB] hover:border-[#F2BD91] hover:bg-[#3A221A]'
                      }`}
                    >
                      {repo.platform === 'live' ? (
                        <Globe size={13} weight="bold" aria-hidden="true" />
                      ) : repo.platform === 'gitlab' ? (
                        <GitBranch size={13} weight="bold" aria-hidden="true" />
                      ) : (
                        <Code size={13} weight="bold" aria-hidden="true" />
                      )}
                      <span>{repo.label}</span>
                      <ArrowUpRight size={11} weight="bold" aria-hidden="true" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Bottom Technical Brief Tile (Analyst Cat with Big Glasses & Laptop) */}
          <div className="flex w-full min-w-0 shrink-0 items-center justify-between gap-2.5 rounded-xl border border-[#F2BD91]/20 bg-[#2A1812]/95 px-3 py-2.5 sm:gap-3 sm:px-4">
            <div className="min-w-0 flex-1">
              <p className="truncate font-mono text-[10px] font-bold uppercase tracking-wider text-[#9ACBC4]">
                Technical Brief · {project.milestone}
              </p>
              <p className="mt-0.5 font-pixel text-[10px] text-[#F2BD91] sm:text-[11px]">
                {project.stack.length} tools · {project.repos.length}{' '}
                {project.repos.length === 1 ? 'repo' : 'links'} verified
              </p>
              <p className="mt-0.5 font-mono text-[10px] text-[#F3E2D4]/75">
                {index < total - 1
                  ? 'Scroll down for next window, scroll up to rewind.'
                  : 'Last window. Keep scrolling for full skills matrix.'}
              </p>
            </div>
            <div className="shrink-0 origin-right scale-[0.84] sm:scale-100">
              <GlassesLaptopCat />
            </div>
          </div>
        </div>
      </div>

      {/* LINUX WINDOW STATUS BAR */}
      <footer className="flex h-10 shrink-0 items-center justify-between gap-2 border-t border-[#F2BD91]/20 bg-[#170C09] px-3 font-mono text-[10px] text-[#F3E2D4]/80 sm:px-4">
        <div className="flex shrink-0 items-center gap-2">
          <span className="whitespace-nowrap rounded bg-[#9ACBC4]/20 px-1.5 py-0.5 font-bold text-[#9ACBC4]">
            ZERO-WM
          </span>
          <span className="hidden whitespace-nowrap md:inline">
            WORKSPACE {String(index + 1).padStart(2, '0')} OF {String(total).padStart(2, '0')}
          </span>
        </div>

        {/* Mobile Compact Progress Indicator (< sm) */}
        <div className="flex min-w-0 flex-1 items-center justify-center gap-2 sm:hidden">
          <div className="h-1.5 w-20 overflow-hidden rounded-full bg-[#2A1812]">
            <div
              className="h-full rounded-full bg-[#F2BD91]"
              style={{ width: `${((index + 1) / total) * 100}%` }}
            />
          </div>
          <span className="whitespace-nowrap font-mono text-[10px] font-bold text-[#F2BD91]">
            {String(index + 1).padStart(2, '0')}/{String(total).padStart(2, '0')}
          </span>
        </div>

        {/* Desktop/Tablet Direct Workspace Pills (01..08) */}
        <div
          className="hidden items-center gap-1 sm:flex"
          role="group"
          aria-label="Jump to project window"
        >
          {Array.from({ length: total }).map((_, i) => {
            const active = i === index;
            return (
              <button
                key={i}
                type="button"
                onClick={() => onJumpToIndex(i)}
                aria-label={`Jump to project ${i + 1}`}
                aria-current={active ? 'true' : undefined}
                className={`h-6 cursor-pointer rounded border px-1.5 font-mono text-[10px] font-bold transition-all ${
                  active
                    ? 'border-[#F2BD91] bg-[#F2BD91] text-[#170C09]'
                    : 'border-[#F2BD91]/25 bg-[#24140F] text-[#F3E2D4]/70 hover:border-[#F2BD91]/70 hover:text-[#FFFDFB]'
                }`}
              >
                {String(i + 1).padStart(2, '0')}
              </button>
            );
          })}
        </div>

        {/* Compact Window Stepper */}
        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            disabled={index === 0}
            onClick={() => onJumpToIndex(Math.max(0, index - 1))}
            className="inline-flex h-7 cursor-pointer items-center gap-1 rounded border border-[#F2BD91]/30 bg-[#24140F] px-2 text-[10px] font-bold text-[#FFFDFB] transition-colors hover:border-[#F2BD91] disabled:cursor-not-allowed disabled:opacity-35 sm:h-6"
            aria-label="Previous project window"
          >
            <ArrowLeft size={11} weight="bold" aria-hidden="true" />
            <span className="hidden md:inline">Prev</span>
          </button>
          <button
            type="button"
            disabled={index === total - 1}
            onClick={() => onJumpToIndex(Math.min(total - 1, index + 1))}
            className="inline-flex h-7 cursor-pointer items-center gap-1 rounded border border-[#F2BD91] bg-[#F2BD91] px-2 text-[10px] font-bold text-[#170C09] transition-colors hover:bg-[#FCE8D5] disabled:cursor-not-allowed disabled:opacity-35 sm:h-6"
            aria-label="Next project window"
          >
            <span className="hidden md:inline">Next</span>
            <ArrowRight size={11} weight="bold" aria-hidden="true" />
          </button>
        </div>
      </footer>
    </article>
  );
}

export function ProjectShowcase({ projects, onOpenLightbox }: ProjectShowcaseProps) {
  const introRef = useRef<HTMLDivElement | null>(null);
  const stackTrackRef = useRef<HTMLDivElement | null>(null);
  const windowRefs = useRef<Array<HTMLDivElement | null>>([]);
  const [introStarted, setIntroStarted] = useState(false);
  const [typedLeadCount, setTypedLeadCount] = useState(0);
  const [typedHowCount, setTypedHowCount] = useState(0);
  const isDesktop = useIsDesktop();

  // Trigger typing animation when the intro screen enters the viewport
  useEffect(() => {
    const el = introRef.current;
    if (!el) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setIntroStarted(true);
      setTypedLeadCount(INTRO_FULL_LEAD.length);
      setTypedHowCount(INTRO_FULL_HOW.length);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIntroStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Fast AI-streaming typing cadence (~3 chars every 14ms => ~1.7s total, crisp and effortlessly readable)
  useEffect(() => {
    if (!introStarted) return;

    const totalLen = INTRO_FULL_LEAD.length + INTRO_FULL_HOW.length;
    let cursor = 0;

    const timer = window.setInterval(() => {
      cursor = Math.min(totalLen, cursor + 3);
      if (cursor <= INTRO_FULL_LEAD.length) {
        setTypedLeadCount(cursor);
      } else {
        setTypedLeadCount(INTRO_FULL_LEAD.length);
        setTypedHowCount(Math.min(INTRO_FULL_HOW.length, cursor - INTRO_FULL_LEAD.length));
      }
      if (cursor >= totalLen) {
        window.clearInterval(timer);
      }
    }, 14);

    return () => window.clearInterval(timer);
  }, [introStarted]);

  // Pure, silky mouse-driven scroll-scrubbing Linux window stack (never fights or yanks the wheel):
  // - 160vh per project + 28% sharp-focus plateau so each window sits crisp and steady without jumping.
  // - Scroll down: current window scales gently bigger & subtly visible behind while next window glides up on top.
  // - Scroll up: smooth exact inverse sliding the top window back down matching your mouse speed.
  useEffect(() => {
    const trackEl = stackTrackRef.current;
    if (!isDesktop || !trackEl || projects.length === 0) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const totalTransitions = Math.max(1, projects.length - 1);
    const DWELL = 0.28;

    const computeTargetProgress = () => {
      const rect = trackEl.getBoundingClientRect();
      const maxScroll = Math.max(1, trackEl.offsetHeight - window.innerHeight);
      const rawFraction = Math.min(1, Math.max(0, -rect.top / maxScroll));
      const rawStep = rawFraction * totalTransitions;

      if (rawStep >= totalTransitions) return totalTransitions;
      const baseIndex = Math.floor(rawStep);
      const local = rawStep - baseIndex;
      if (local <= DWELL) return baseIndex;
      return baseIndex + (local - DWELL) / (1 - DWELL);
    };

    let currentProgress = computeTargetProgress();
    let rafId = 0;

    const applyTransforms = (p: number) => {
      for (let i = 0; i < projects.length; i++) {
        const node = windowRefs.current[i];
        if (!node) continue;

        const delta = p - i;

        if (prefersReduced) {
          const isCurrent = Math.round(p) === i;
          node.style.transform = 'translate3d(0, 0, 0) scale(1)';
          node.style.opacity = isCurrent ? '1' : '0';
          node.style.filter = 'none';
          node.style.pointerEvents = isCurrent ? 'auto' : 'none';
          node.style.visibility = isCurrent ? 'visible' : 'hidden';
          continue;
        }

        if (delta <= -1.02) {
          node.style.transform = 'translate3d(0, 108%, 0) scale(0.97)';
          node.style.opacity = '0';
          node.style.filter = 'none';
          node.style.pointerEvents = 'none';
          node.style.visibility = 'hidden';
        } else if (delta < 0) {
          // Glides UP smoothly on scroll down, slides DOWN smoothly per mouse speed on scroll up
          const enter = Math.min(1, Math.max(0, 1 + delta));
          const yPct = (1 - enter) * 104;
          const scale = 0.97 + 0.03 * enter;
          const opacity = Math.min(1, enter * 2.6);
          node.style.transform = `translate3d(0, ${yPct.toFixed(2)}%, 0) scale(${scale.toFixed(4)})`;
          node.style.opacity = opacity.toFixed(3);
          node.style.filter = 'none';
          node.style.pointerEvents = enter > 0.65 ? 'auto' : 'none';
          node.style.visibility = 'visible';
        } else if (delta < 1.05) {
          // Razor-sharp at 0, then scales gently bigger and subtly visible behind the incoming window
          const leave = Math.min(1, Math.max(0, delta));
          const scale = 1 + leave * 0.11;
          const opacity = Math.max(0.2, 1 - leave * 0.8);
          const blurNorm = Math.max(0, (leave - 0.16) / 0.84);
          const blurPx = blurNorm * 2.0;
          const brightness = 1 - leave * 0.28;
          node.style.transform = `translate3d(0, 0, 0) scale(${scale.toFixed(4)})`;
          node.style.opacity = opacity.toFixed(3);
          node.style.filter =
            blurNorm > 0.01
              ? `blur(${blurPx.toFixed(2)}px) brightness(${brightness.toFixed(2)})`
              : leave > 0.02
              ? `brightness(${brightness.toFixed(2)})`
              : 'none';
          node.style.pointerEvents = leave < 0.3 ? 'auto' : 'none';
          node.style.visibility = 'visible';
        } else if (delta < 1.45) {
          const tail = (delta - 1.05) / 0.4;
          const opacity = Math.max(0, 0.2 * (1 - tail));
          const scale = 1.11 + tail * 0.03;
          node.style.transform = `translate3d(0, 0, 0) scale(${scale.toFixed(4)})`;
          node.style.opacity = opacity.toFixed(3);
          node.style.filter = 'blur(2.2px) brightness(0.68)';
          node.style.pointerEvents = 'none';
          node.style.visibility = opacity > 0.01 ? 'visible' : 'hidden';
        } else {
          node.style.opacity = '0';
          node.style.pointerEvents = 'none';
          node.style.visibility = 'hidden';
        }
      }
    };

    applyTransforms(currentProgress);

    const tick = () => {
      const target = computeTargetProgress();
      const diff = target - currentProgress;

      if (prefersReduced || Math.abs(diff) < 0.0006) {
        currentProgress = target;
      } else {
        currentProgress += diff * 0.15;
      }

      applyTransforms(currentProgress);

      if (Math.abs(target - currentProgress) >= 0.0006) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [projects.length, isDesktop]);

  const scrollToWindowIndex = useCallback(
    (targetIdx: number) => {
      if (!isDesktop) {
        windowRefs.current[targetIdx]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
      const trackEl = stackTrackRef.current;
      if (!trackEl || projects.length <= 1) return;
      const totalTransitions = projects.length - 1;
      const clamped = Math.min(totalTransitions, Math.max(0, targetIdx));
      const trackTop = window.scrollY + trackEl.getBoundingClientRect().top;
      const maxScroll = Math.max(1, trackEl.offsetHeight - window.innerHeight);

      // Land squarely in the crisp sharp-focus dwell zone of targetIdx
      const rawStep =
        clamped === 0 ? 0.06 : clamped === totalTransitions ? totalTransitions : clamped + 0.12;
      const destinationY = trackTop + (rawStep / totalTransitions) * maxScroll;
      window.scrollTo({ top: destinationY, behavior: 'smooth' });
    },
    [projects.length, isDesktop]
  );

  // Split typed lead and how-I-work slices cleanly across bold and normal spans
  const leadBoldSlice = INTRO_LEAD_BOLD.slice(0, Math.min(typedLeadCount, INTRO_LEAD_BOLD.length));
  const leadRestSlice =
    typedLeadCount > INTRO_LEAD_BOLD.length
      ? INTRO_LEAD_REST.slice(0, typedLeadCount - INTRO_LEAD_BOLD.length)
      : '';
  const leadDone = typedLeadCount >= INTRO_FULL_LEAD.length;

  const howBoldSlice = INTRO_HOW_BOLD.slice(0, Math.min(typedHowCount, INTRO_HOW_BOLD.length));
  const howRestSlice =
    typedHowCount > INTRO_HOW_BOLD.length
      ? INTRO_HOW_REST.slice(0, typedHowCount - INTRO_HOW_BOLD.length)
      : '';
  const typingDone = leadDone && typedHowCount >= INTRO_FULL_HOW.length;

  return (
    <section
      id="projects"
      className="relative overflow-x-clip border-y-2 border-[#F2BD91]/25 bg-[#1D110D] text-[#FFFDFB]"
    >
      {/* Ambient Roasted-Espresso Glow & Subtle Drafting Grid */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 18% 12%, rgba(242, 189, 145, 0.14) 0%, transparent 42%), radial-gradient(circle at 82% 88%, rgba(154, 203, 196, 0.1) 0%, transparent 42%)',
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundSize: '44px 44px',
          backgroundImage:
            'linear-gradient(to right, rgba(242, 189, 145, 0.09) 1px, transparent 1px), linear-gradient(to bottom, rgba(242, 189, 145, 0.09) 1px, transparent 1px)',
        }}
        aria-hidden="true"
      />

      {/* =====================================================================
          STAGE 1: FULL-SCREEN HIGH-VISIBILITY INTRODUCTION & WORK MAP
          (NO PROJECT WINDOWS VISIBLE YET)
          ===================================================================== */}
      <div
        ref={introRef}
        className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col justify-between px-4 pb-8 pt-20 sm:px-6 lg:px-8"
      >
        <div className="my-auto py-4">
          {/* Monumental Title on the Left + Illuminated Typed Introduction Card Next to It */}
          <div className="grid items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
            <div className="flex min-w-0 flex-col justify-between lg:col-span-5">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#F2BD91]/60 bg-[#2E1B14] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#F2BD91]">
                  <span className="h-2 w-2 rounded-full bg-[#9ACBC4]" aria-hidden="true" />
                  02 / Competence Dossier
                </span>
                <h2 className="mt-4 font-condensed text-[clamp(3.6rem,7vw,6.6rem)] uppercase leading-[0.88] tracking-wide text-[#FFFDFB] drop-shadow-[0_6px_24px_rgba(0,0,0,0.45)]">
                  THINGS
                  <span className="block">I&rsquo;VE</span>
                  <span className="block text-[#F2BD91]">SHIPPED.</span>
                </h2>
              </div>

              {/* High-Contrast Snapshot Pills anchoring the left column */}
              <div className="mt-6 flex flex-wrap gap-2">
                <span className="rounded-lg border border-[#F2BD91]/45 bg-[#2E1B14] px-3 py-1.5 font-mono text-xs font-bold text-[#FFFDFB]">
                  <span className="text-[#F2BD91]">{projects.length}</span> Projects
                </span>
                <span className="rounded-lg border border-[#9ACBC4]/45 bg-[#2E1B14] px-3 py-1.5 font-mono text-xs font-bold text-[#FFFDFB]">
                  <span className="text-[#9ACBC4]">4</span> Engineering Domains
                </span>
                <span className="rounded-lg border border-[#F2BD91]/35 bg-[#2E1B14] px-3 py-1.5 font-mono text-xs font-bold text-[#FCE8D5]">
                  Pinned &amp; Reproducible
                </span>
              </div>
            </div>

            {/* High-Contrast Typed Introduction Panel (right next to the big title) */}
            <div className="flex min-w-0 flex-col overflow-hidden rounded-2xl border-2 border-[#F2BD91]/55 bg-[#2D1A13] shadow-[0_20px_54px_rgba(0,0,0,0.52)] lg:col-span-7">
              <div className="flex items-center justify-between border-b border-[#F2BD91]/28 bg-[#180D0A] px-4 py-2.5">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#D6885E]" aria-hidden="true" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#F2BD91]" aria-hidden="true" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#9ACBC4]" aria-hidden="true" />
                  <span className="ml-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#F2BD91]">
                    README.md · Engineering Approach
                  </span>
                </div>
                <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#9ACBC4]">
                  {typingDone ? 'COMPLETE' : 'STREAMING...'}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                <p
                  className="min-h-[116px] text-lg font-medium leading-relaxed text-[#FFFDFB] sm:text-[20px]"
                  aria-label={INTRO_FULL_LEAD}
                >
                  <strong className="font-display font-extrabold text-[#F2BD91]">
                    {leadBoldSlice}
                  </strong>
                  <span>{leadRestSlice}</span>
                  {!leadDone && (
                    <span
                      className="animate-term-blink ml-0.5 inline-block h-[1.05em] w-[0.55ch] translate-y-[0.14em] bg-[#F2BD91]"
                      aria-hidden="true"
                    />
                  )}
                </p>

                <div
                  className="mt-5 min-h-[76px] rounded-xl border-2 border-[#9ACBC4]/45 bg-[#190E0B] px-4 py-3.5 font-mono text-sm leading-relaxed text-[#FFFDFB] sm:text-[15px]"
                  aria-label={INTRO_FULL_HOW}
                >
                  <strong className="font-bold text-[#9ACBC4]">{howBoldSlice}</strong>
                  <span>{howRestSlice}</span>
                  {leadDone && (
                    <span
                      className={`ml-0.5 inline-block h-[1em] w-[0.55ch] translate-y-[0.14em] bg-[#F2BD91] ${
                        typingDone ? 'animate-term-blink opacity-75' : 'animate-term-blink'
                      }`}
                      aria-hidden="true"
                    />
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* High-Visibility Structured Map of Everything Built So Far */}
          <div className="mt-7 overflow-hidden rounded-2xl border-2 border-[#F2BD91]/55 bg-[#2D1A13] shadow-[0_20px_54px_rgba(0,0,0,0.52)]">
            <div className="grid grid-cols-12 border-b-2 border-[#F2BD91]/40 bg-[#F2BD91] px-5 py-2.5 font-mono text-xs font-extrabold uppercase tracking-wider text-[#180D0A]">
              <div className="col-span-12 sm:col-span-3">Area</div>
              <div className="hidden sm:col-span-5 sm:block">What it covers</div>
              <div className="hidden sm:col-span-4 sm:block">Main tools</div>
            </div>

            <div className="divide-y divide-[#F2BD91]/25">
              {WORK_MAP_ROWS.map((row) => (
                <div
                  key={row.area}
                  className="grid grid-cols-12 items-center gap-y-2 px-5 py-3.5 transition-colors even:bg-[#24140F] hover:bg-[#3A2219]"
                >
                  <div className="col-span-12 flex items-center gap-2 font-display text-[15px] font-extrabold text-[#FFFDFB] sm:col-span-3">
                    <span>{row.area}</span>
                    <span className="rounded-md border border-[#F2BD91]/60 bg-[#180D0A] px-2 py-0.5 font-mono text-[11px] font-bold text-[#F2BD91]">
                      {projects.filter((p) => p.category === row.area).length}
                    </span>
                  </div>
                  <div className="col-span-12 pr-4 text-sm font-medium leading-snug text-[#FFFDFB]/95 sm:col-span-5 sm:text-[14.5px]">
                    {row.covers}
                  </div>
                  <div className="col-span-12 flex flex-wrap gap-1.5 sm:col-span-4">
                    {row.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-md border border-[#9ACBC4]/50 bg-[#170D0A] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#EBF4F3]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* High-Contrast Scroll Prompt (zero project cards visible yet) */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#F2BD91]/30 pt-4 font-mono text-xs">
          <span className="font-bold tracking-wider text-[#F2BD91]">
            {projects.length} LINUX PROJECT WINDOWS READY BELOW
          </span>
          <button
            type="button"
            onClick={() => scrollToWindowIndex(0)}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-[#F2BD91] bg-[#F2BD91] px-5 py-2 font-mono text-xs font-extrabold text-[#180D0A] shadow-[0_0_24px_rgba(242,189,145,0.3)] transition-colors hover:bg-[#FCE8D5]"
          >
            <span>Scroll down to inspect windows</span>
            <ArrowDown size={14} weight="bold" className="animate-bounce" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* =====================================================================
          STAGE 2: SCROLL-PINNED FULL-PAGE LINUX WINDOW STACK
          Title & Topbar are completely hidden here; all 8 projects must pass
          before reaching the next section.
          ===================================================================== */}
      {isDesktop ? (
        <div
          id="projects-stack"
          ref={stackTrackRef}
          className="relative z-10"
          style={{ height: `${projects.length * 160}vh` }}
        >
          <div className="sticky top-0 flex h-[100dvh] w-full items-center justify-center overflow-hidden px-2.5 py-2.5 sm:px-6 sm:py-4 lg:px-8">
            <div className="relative flex h-full w-full min-w-0 items-center justify-center">
              {projects.map((project, idx) => (
                <div
                  key={project.id}
                  ref={(el) => {
                    windowRefs.current[idx] = el;
                  }}
                  style={{
                    zIndex: 10 + idx,
                    willChange: 'transform, opacity, filter',
                    transform: idx === 0 ? 'translate3d(0, 0, 0) scale(1)' : 'translate3d(0, 108%, 0) scale(0.96)',
                    opacity: idx === 0 ? 1 : 0,
                    visibility: idx === 0 ? 'visible' : 'hidden',
                  }}
                  className="absolute inset-0 flex items-center justify-center"
                >
                  <LinuxProjectWindow
                    project={project}
                    index={idx}
                    total={projects.length}
                    onOpenLightbox={onOpenLightbox}
                    onJumpToIndex={scrollToWindowIndex}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        /* Phones & tablets: a normal scrolling list, so touch scrolling works anywhere on a card. */
        <div className="relative z-10 flex flex-col gap-6 px-2.5 py-6 sm:gap-8 sm:px-6">
          {projects.map((project, idx) => (
            <div
              key={project.id}
              ref={(el) => {
                windowRefs.current[idx] = el;
              }}
              className="scroll-mt-4"
            >
              <LinuxProjectWindow
                project={project}
                index={idx}
                total={projects.length}
                onOpenLightbox={onOpenLightbox}
                onJumpToIndex={scrollToWindowIndex}
              />
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
