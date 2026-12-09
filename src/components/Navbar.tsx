import { useEffect, useRef, useState } from 'react';
import { List, X, ArrowUpRight } from '@phosphor-icons/react';
import { PROFILE } from '../data/portfolio';

const NAV_ITEMS = [
  { id: 'about', label: 'About', href: '#about' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

/**
 * Integrated architectural navigation rail that blends organically into the
 * portfolio canvas instead of a separate full-width header bar.
 * In the Projects section it hides on scroll down, shows on scroll up,
 * and stays completely hidden while stepping through the full-page Linux project windows.
 */
export function Navbar() {
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('');
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastScrollYRef = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const delta = y - lastScrollYRef.current;
      lastScrollYRef.current = y;

      setScrolled(y > 36);

      const scrollPos = y + 220;
      let current = '';
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollPos) {
          current = item.id;
        }
      }
      setActiveId(current);

      const projectsEl = document.getElementById('projects');
      const stackEl = document.getElementById('projects-stack');

      if (stackEl) {
        const stackRect = stackEl.getBoundingClientRect();
        // Completely hide topbar while inside the full-page Linux project window stack
        const insideStack = stackRect.top <= 40 && stackRect.bottom >= window.innerHeight * 0.5;
        if (insideStack) {
          setHidden(true);
          setOpen(false);
          return;
        }
      }

      if (projectsEl) {
        const projRect = projectsEl.getBoundingClientRect();
        const insideProjects = projRect.top <= 80 && projRect.bottom >= 80;
        if (insideProjects) {
          if (delta > 3) {
            setHidden(true);
            setOpen(false);
          } else if (delta < -3) {
            setHidden(false);
          }
          return;
        }
      }

      setHidden(false);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`nav-assemble fixed inset-x-0 top-0 z-40 px-4 pt-3 transition-all duration-300 ease-out sm:px-6 lg:px-8 ${
        hidden ? 'pointer-events-none -translate-y-[130%] opacity-0' : 'translate-y-0 opacity-100'
      }`}
      aria-hidden={hidden || undefined}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
        {/* Left: Cat Profile Avatar blending organically into the page canvas */}
        <a
          href="#top"
          className={`group inline-flex min-h-[44px] items-center gap-2.5 rounded-full py-1 pl-1 pr-3.5 transition-all duration-300 ${
            scrolled
              ? 'border border-[#71463B]/25 bg-[#FFFDFB]/85 shadow-sm backdrop-blur-md'
              : 'bg-transparent'
          }`}
        >
          <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border-2 border-[#71463B] bg-[#FFFDFB] shadow-[2px_2px_0px_0px_#F2BD91] transition-transform duration-200 group-hover:scale-105">
            <img
              src={PROFILE.catMascot}
              alt="Ny Harena profile cat avatar"
              className="h-full w-full scale-125 object-cover"
            />
          </span>
          <div className="flex flex-col leading-tight">
            <span className="font-display text-sm font-extrabold tracking-tight text-[#3D231B]">
              {PROFILE.firstName}
            </span>
            <span className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold text-[#8F5A4B]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#255C46]" aria-hidden="true" />
              I&apos;m good
            </span>
          </div>
        </a>

        {/* Center: Floating Studio Navigation Capsule woven into the canvas */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 rounded-full border border-[#71463B]/25 bg-[#FFFDFB]/80 p-1 shadow-[0_6px_20px_rgba(113,70,59,0.08)] backdrop-blur-md md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`inline-flex min-h-[36px] items-center rounded-full px-4 py-1.5 font-mono text-xs font-semibold transition-all duration-200 ${
                  isActive
                    ? 'bg-[#71463B] text-[#FFFDFB] shadow-xs'
                    : 'text-[#664236] hover:bg-[#FCE8D5]/75 hover:text-[#3D231B]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right: Minimal Organic Action Pill */}
        <div className="hidden items-center gap-2 md:flex">
          <a
            href="https://0xtsoa.dev"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#71463B]/25 bg-[#EBF4F3]/85 px-3.5 py-1.5 font-mono text-[11px] font-bold text-[#3D231B] backdrop-blur-md transition-colors hover:border-[#71463B] hover:bg-[#FCE8D5]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#255C46]" aria-hidden="true" />
            <span>0xTsoa</span>
          </a>
          <a
            href="#contact"
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border-2 border-[#3D231B] bg-[#71463B] px-4 py-1.5 font-mono text-xs font-bold text-[#FFFDFB] shadow-[2px_2px_0px_0px_#F2BD91] transition-all hover:-translate-y-0.5 hover:bg-[#3D231B]"
          >
            <span>Say Hi</span>
            <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
          </a>
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border-2 border-[#71463B] bg-[#FFFDFB]/90 text-[#3D231B] shadow-sm backdrop-blur-md md:hidden"
        >
          {open ? (
            <X size={20} weight="bold" aria-hidden="true" />
          ) : (
            <List size={20} weight="bold" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Floating Drawer */}
      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="mx-auto mt-2 max-w-7xl rounded-2xl border-2 border-[#71463B] bg-[#FFFDFB]/95 p-3 shadow-lg backdrop-blur-md md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex min-h-[44px] items-center rounded-xl px-3.5 py-2 font-mono text-sm font-semibold text-[#3D231B] hover:bg-[#EBF4F3]"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="cat-btn-primary mt-1.5 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold"
            >
              <span>Say Hi</span>
              <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
