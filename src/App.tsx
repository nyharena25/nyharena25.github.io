import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TerminalWindow } from '@phosphor-icons/react';
import { Navbar } from './components/Navbar';
import { FixedBackdrop3D } from './components/FixedBackdrop3D';
import { HeroStage } from './components/HeroStage';
import { PersoBento } from './components/PersoBento';
import { ProjectShowcase } from './components/ProjectShowcase';
import { ProjectLightbox } from './components/ProjectLightbox';
import { SkillsMatrix } from './components/SkillsMatrix';
import { ContactSection } from './components/ContactSection';
import { PixelCatSprite } from './components/PixelCat';
import { PROFILE, PROJECTS, type ProjectItem } from './data/portfolio';

gsap.registerPlugin(ScrollTrigger);

/** Reading-progress hairline. Writes its width directly, so scrolling never re-renders the page. */
function ScrollProgress() {
  const barRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      const pct = max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0;
      if (barRef.current) barRef.current.style.width = `${pct}%`;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);
  return (
    <div
      ref={barRef}
      className="pointer-events-none fixed left-0 top-0 z-50 h-[2.5px] w-0 bg-gradient-to-r from-[#D6885E] via-[#F2BD91] to-[#9ACBC4] transition-[width] duration-75"
      aria-hidden="true"
    />
  );
}

export function App() {
  const [lightbox, setLightbox] = useState<{ project: ProjectItem; index: number } | null>(null);
  const [heroReplayKey, setHeroReplayKey] = useState(1);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const wasBelowHeroRef = useRef(false);

  // Track scroll progress and trigger Hero assembly replay when scrolling bottom-up back to the top
  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY > 560) {
        wasBelowHeroRef.current = true;
      } else if (wasBelowHeroRef.current && window.scrollY < 160) {
        wasBelowHeroRef.current = false;
        setHeroReplayKey((k) => k + 1);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // 1. Slow, easy-to-catch HERO ASSEMBLY TIMELINE (plays on page open and bottom-up scroll replay)
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        const heroTl = gsap.timeline({ defaults: { ease: 'power2.out' } });

        heroTl
          .from('.nav-assemble', { y: -36, duration: 0.75, clearProps: 'transform' }, 0)
          .from(
            '.hero-wordmark-assemble',
            { scale: 1.1, y: -22, duration: 1.05, ease: 'expo.out', clearProps: 'transform' },
            0.12
          )
          .from('.hero-copy-assemble', { y: 34, duration: 0.9, clearProps: 'transform' }, 0.55)
          .from(
            '.hero-marquee-assemble',
            { scaleX: 0.35, duration: 0.9, ease: 'expo.out', clearProps: 'transform' },
            0.85
          )
          .from(
            '.cat-drop-card',
            {
              y: -165,
              opacity: 0,
              duration: 1.05,
              ease: 'bounce.out',
              clearProps: 'transform,opacity',
            },
            1.85
          )
          .from(
            '.cat-drop-marquee',
            {
              y: -185,
              opacity: 0,
              duration: 1.12,
              ease: 'bounce.out',
              clearProps: 'transform,opacity',
            },
            2.12
          );
      }, rootRef);
      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [heroReplayKey]);

  // 2. Distinct scroll-triggered entrance animations for every section below the hero
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        // SECTION 01 (PERSO BENTO): Split-Curtain Horizontal Convergence
        gsap.from('.about-slide-left', {
          x: -52,
          duration: 0.85,
          stagger: 0.16,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: { trigger: '#about', start: 'top 84%', once: true },
        });
        gsap.from('.about-slide-right', {
          x: 52,
          duration: 0.85,
          stagger: 0.16,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: { trigger: '#about', start: 'top 84%', once: true },
        });

        // SECTION 03 (SKILLS): animated inside SkillsMatrix.tsx

        // SECTION 04 (CONTACT): Skew-Slide + Elastic Zoom + Lift + Right Fan-In
        gsap.from('.contact-heading-anim', {
          x: -44,
          skewX: 4,
          duration: 0.75,
          ease: 'expo.out',
          clearProps: 'transform',
          scrollTrigger: { trigger: '#contact', start: 'top 82%', once: true },
        });
        gsap.from('.contact-cat-anim', {
          scale: 0.84,
          y: 22,
          duration: 0.8,
          ease: 'elastic.out(1, 0.65)',
          clearProps: 'transform',
          scrollTrigger: { trigger: '#contact', start: 'top 82%', once: true },
        });
        gsap.from('.contact-form-anim', {
          y: 42,
          duration: 0.72,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: { trigger: '.contact-form-anim', start: 'top 86%', once: true },
        });
        gsap.from('.contact-social-anim', {
          x: 48,
          duration: 0.58,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: { trigger: '.contact-form-anim', start: 'top 86%', once: true },
        });
      }, rootRef);
      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <div id="top" ref={rootRef} className="relative min-h-screen text-[#3D231B]">
      {/* Fixed 3D studio backdrop that stays locked while every section moves over it */}
      <FixedBackdrop3D />

      {/* Subtle professional reading progress hairline (scrollbars hidden) */}
      <ScrollProgress />

      {/* Foreground Moving Layer */}
      <div className="relative z-10">
        <Navbar />
        <div className="h-[64px]" aria-hidden="true" />

        <main>
          {/* HERO STAGE: Slow assembly on open & bottom-up scroll + Fixed Portrait + Two Hero Cats */}
          <HeroStage replayKey={heroReplayKey} />

          {/* SECTION 01: Interactive Perso Bento */}
          <PersoBento />

          {/* SECTION 02: Serious Roasted-Espresso Single-Project Competence Dossier with Two Presenter Cats */}
          <ProjectShowcase
            projects={PROJECTS}
            onOpenLightbox={(project, index) => setLightbox({ project, index })}
          />

          {/* SECTION 03: Skills Matrix */}
          <SkillsMatrix />

          {/* SECTION 04: Bold Direct Contact Finale + Interactive 3D Cat Head */}
          <ContactSection />
        </main>

        {/* GIANT OUTLINED FOOTER WORDMARK + SLEEPING PIXEL CAT */}
        <footer className="footer-wordmark-wrap overflow-hidden border-t-2 border-[#71463B] bg-[#3D231B] pb-8 pt-10 text-[#FCE8D5]">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
            <div className="flex items-center gap-3.5">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border-2 border-[#F2BD91] bg-[#FFFDFB]">
                <PixelCatSprite pose="sleep" size={40} />
              </div>
              <div>
                <p className="font-display text-base font-bold text-[#FFFDFB]">{PROFILE.fullName}</p>
                <p className="font-mono text-xs text-[#F2BD91]">
                  {PROFILE.nationality} Engineer · Systems, Full-Stack &amp; Local AI
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 font-mono text-xs text-[#EBF4F3]">
              <a
                href="https://0xtsoa.dev"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#F2BD91]"
              >
                <TerminalWindow size={15} aria-hidden="true" />
                0xTsoa (Public)
              </a>
              <a
                href="https://github.com/nyharena25/ZeroAI"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#F2BD91]"
              >
                ZeroOS | ZeroAI (In Dev)
              </a>
              <a href={`mailto:${PROFILE.email}`} className="hover:text-[#F2BD91]">
                {PROFILE.email}
              </a>
            </div>
          </div>

          <div
            className="mt-8 select-none overflow-hidden border-t border-[#F2BD91]/20 pt-4"
            aria-hidden="true"
          >
            <div className="animate-footer-marquee flex items-center">
              {[0, 1, 2, 3].map((idx) => (
                <span
                  key={idx}
                  className="font-condensed stroke-wordmark inline-flex items-center whitespace-nowrap text-[clamp(2.8rem,7.5vw,7.8rem)] uppercase leading-none tracking-wider"
                >
                  <span className="px-6">{PROFILE.fullName}</span>
                  <span className="inline-block h-3 w-3 rotate-45 border-2 border-[#F2BD91]/60" />
                </span>
              ))}
            </div>
          </div>
        </footer>
      </div>

      {/* FULLSCREEN SCREENSHOT LIGHTBOX */}
      {lightbox && (
        <ProjectLightbox
          projectTitle={lightbox.project.title}
          screenshots={lightbox.project.screenshots}
          activeIndex={lightbox.index}
          onSelect={(index) => setLightbox((prev) => (prev ? { ...prev, index } : null))}
          onClose={() => setLightbox(null)}
        />
      )}
    </div>
  );
}
