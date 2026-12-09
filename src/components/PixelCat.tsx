import { useEffect, useRef, useState } from 'react';

type CatPose = 'walk1' | 'walk2' | 'sit' | 'sleep' | 'hop';

interface PixelCatSpriteProps {
  pose: CatPose;
  flipX?: boolean;
  size?: number;
  className?: string;
}

/**
 * Crisp 16x14 pixel-art Ginger Tabby Cat rendered in the exact "I'm ok!" cat palette:
 *   #71463B = espresso outline & eyes
 *   #F2BD91 = warm ginger fur
 *   #D6885E = terracotta tabby stripes
 *   #FFFDFB = white paws & muzzle
 */
export function PixelCatSprite({
  pose,
  flipX = false,
  size = 56,
  className = '',
}: PixelCatSpriteProps) {
  const isSleep = pose === 'sleep';
  const isWalk2 = pose === 'walk2';
  const isHop = pose === 'hop';
  const isSit = pose === 'sit';

  return (
    <svg
      width={size}
      height={Math.round(size * 0.875)}
      viewBox="0 0 16 14"
      shapeRendering="crispEdges"
      className={`pixelated select-none ${className}`}
      style={{
        transform: `${flipX ? 'scaleX(-1)' : ''}`,
      }}
      aria-hidden="true"
    >
      {isSleep ? (
        <>
          <rect x="3" y="5" width="2" height="1" fill="#71463B" />
          <rect x="6" y="5" width="2" height="1" fill="#71463B" />
          <rect x="2" y="6" width="11" height="1" fill="#71463B" />
          <rect x="1" y="7" width="13" height="5" fill="#71463B" />
          <rect x="2" y="12" width="11" height="1" fill="#71463B" />
          <rect x="3" y="6" width="1" height="1" fill="#F2BD91" />
          <rect x="7" y="6" width="1" height="1" fill="#F2BD91" />
          <rect x="2" y="7" width="11" height="5" fill="#F2BD91" />
          <rect x="5" y="7" width="1" height="2" fill="#D6885E" />
          <rect x="8" y="7" width="2" height="2" fill="#D6885E" />
          <rect x="11" y="8" width="2" height="1" fill="#D6885E" />
          <rect x="9" y="10" width="2" height="1" fill="#D6885E" />
          <rect x="3" y="9" width="2" height="1" fill="#71463B" />
          <rect x="6" y="9" width="1" height="1" fill="#71463B" />
          <rect x="5" y="10" width="1" height="1" fill="#D6885E" />
          <rect x="2" y="11" width="3" height="1" fill="#FFFDFB" />
          <rect x="11" y="11" width="2" height="1" fill="#FFFDFB" />
        </>
      ) : (
        <>
          {/* Tail */}
          {isWalk2 || isHop ? (
            <>
              <rect x="1" y="2" width="2" height="1" fill="#71463B" />
              <rect x="0" y="3" width="2" height="4" fill="#71463B" />
              <rect x="1" y="3" width="1" height="4" fill="#D6885E" />
              <rect x="1" y="7" width="2" height="2" fill="#71463B" />
              <rect x="2" y="7" width="1" height="1" fill="#F2BD91" />
            </>
          ) : (
            <>
              <rect x="1" y="5" width="2" height="1" fill="#71463B" />
              <rect x="0" y="6" width="3" height="2" fill="#71463B" />
              <rect x="1" y="6" width="1" height="1" fill="#D6885E" />
              <rect x="2" y="7" width="1" height="1" fill="#F2BD91" />
            </>
          )}

          {/* Ears */}
          <rect x="8" y="1" width="2" height="2" fill="#71463B" />
          <rect x="12" y="1" width="2" height="2" fill="#71463B" />
          <rect x="9" y="2" width="1" height="1" fill="#D6885E" />
          <rect x="13" y="2" width="1" height="1" fill="#D6885E" />

          {/* Head */}
          <rect x="7" y="3" width="8" height="5" fill="#71463B" />
          <rect x="8" y="3" width="6" height="4" fill="#F2BD91" />
          <rect x="10" y="3" width="2" height="1" fill="#D6885E" />

          {/* Eyes & muzzle */}
          <rect x="9" y="5" width="1" height="1" fill="#3D231B" />
          <rect x="13" y="5" width="1" height="1" fill="#3D231B" />
          <rect x="11" y="6" width="1" height="1" fill="#D6885E" />
          <rect x="10" y="6" width="1" height="1" fill="#FFFDFB" />
          <rect x="12" y="6" width="1" height="1" fill="#FFFDFB" />

          {/* Body */}
          <rect x="3" y="6" width="9" height="5" fill="#71463B" />
          <rect x="4" y="7" width="7" height="3" fill="#F2BD91" />
          <rect x="5" y="7" width="1" height="2" fill="#D6885E" />
          <rect x="7" y="7" width="1" height="2" fill="#D6885E" />
          <rect x="9" y="7" width="1" height="1" fill="#D6885E" />

          {/* Paws */}
          {isHop ? (
            <>
              {/* Mid-air stretched jump paws */}
              <rect x="2" y="9" width="2" height="3" fill="#71463B" />
              <rect x="2" y="11" width="2" height="1" fill="#FFFDFB" />
              <rect x="11" y="9" width="2" height="3" fill="#71463B" />
              <rect x="11" y="11" width="2" height="1" fill="#FFFDFB" />
            </>
          ) : isSit ? (
            <>
              <rect x="4" y="10" width="2" height="3" fill="#71463B" />
              <rect x="5" y="11" width="1" height="1" fill="#FFFDFB" />
              <rect x="9" y="10" width="2" height="3" fill="#71463B" />
              <rect x="10" y="11" width="1" height="1" fill="#FFFDFB" />
            </>
          ) : isWalk2 ? (
            <>
              <rect x="3" y="10" width="2" height="3" fill="#71463B" />
              <rect x="3" y="12" width="2" height="1" fill="#FFFDFB" />
              <rect x="6" y="10" width="2" height="2" fill="#71463B" />
              <rect x="9" y="10" width="2" height="2" fill="#71463B" />
              <rect x="11" y="10" width="2" height="3" fill="#71463B" />
              <rect x="11" y="12" width="2" height="1" fill="#FFFDFB" />
            </>
          ) : (
            <>
              <rect x="4" y="10" width="2" height="3" fill="#71463B" />
              <rect x="4" y="12" width="2" height="1" fill="#FFFDFB" />
              <rect x="7" y="10" width="2" height="2" fill="#71463B" />
              <rect x="10" y="10" width="2" height="3" fill="#71463B" />
              <rect x="10" y="12" width="2" height="1" fill="#FFFDFB" />
            </>
          )}
        </>
      )}
    </svg>
  );
}

const FLEE_QUIPS = ['eep!!', 'nyoom!', 'catch me!', 'nope~', "I'm good!"];

interface RoamingPixelCatProps {
  /** Initial horizontal position percentage along track (0-100) */
  initialX?: number;
  /** Initial walking direction */
  initialDir?: 1 | -1;
  /** Horizontal bounds in percent */
  minX?: number;
  maxX?: number;
  /** Sprite width in px */
  size?: number;
  /** Normal patrol speed (% per frame) */
  speed?: number;
  /** Proximity radius in px that triggers the startled run-away jump */
  fleeRadius?: number;
  /** Initial speech bubble shown right after landing */
  introSpeech?: string;
  /** Optional extra CSS class on the outer rail (e.g. for GSAP fall-in targeting) */
  dropClassName?: string;
}

/**
 * Interactive roaming Pixel Ginger Cat:
 * - Patrols smoothly back and forth along its rail (card edge or marquee).
 * - Detects when the mouse approaches within `fleeRadius` (or hovers) and
 *   immediately JUMPS into the air and dashes away in the opposite direction!
 * - Can be targeted by GSAP (`dropClassName`) to drop from above with bounce after hero assembly.
 */
export function RoamingPixelCat({
  initialX = 22,
  initialDir = 1,
  minX = 8,
  maxX = 90,
  size = 54,
  speed = 0.24,
  fleeRadius = 110,
  introSpeech = "I'm ok!",
  dropClassName = '',
}: RoamingPixelCatProps) {
  const railRef = useRef<HTMLDivElement | null>(null);
  const catBtnRef = useRef<HTMLButtonElement | null>(null);

  const posRef = useRef(initialX);
  const dirRef = useRef<1 | -1>(initialDir);
  const jumpYRef = useRef(0);
  const velYRef = useRef(0);
  const velXBoostRef = useRef(0);
  const lastFleeTimeRef = useRef(0);
  const quipCountRef = useRef(0);
  const strideDistRef = useRef(0);

  // Only pose/direction go through React (a few times a second). Position is written straight to the DOM.
  const [renderState, setRenderState] = useState({
    dir: initialDir as 1 | -1,
    pose: 'walk1' as CatPose,
  });
  const [speech, setSpeech] = useState<string | null>(introSpeech);

  useEffect(() => {
    const t = window.setTimeout(() => setSpeech(null), 4600);
    return () => window.clearTimeout(t);
  }, []);

  const triggerFleeJump = (awayDir: 1 | -1) => {
    const now = performance.now();
    if (now - lastFleeTimeRef.current < 650) return;
    lastFleeTimeRef.current = now;

    dirRef.current = awayDir;
    // Smooth parabolic leap + smoothly decaying scamper boost
    velYRef.current = 5.4;
    velXBoostRef.current = speed * 3.1;

    const msg = FLEE_QUIPS[quipCountRef.current % FLEE_QUIPS.length];
    quipCountRef.current++;
    setSpeech(msg);
    window.setTimeout(() => {
      setSpeech((cur) => (cur === msg ? null : cur));
    }, 1450);
  };

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    // Proximity detector: jump and scamper away whenever the mouse approaches the cat!
    const onPointerMove = (e: PointerEvent) => {
      const catEl = catBtnRef.current;
      if (!catEl) return;
      const rect = catEl.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = cx - e.clientX;
      const dy = cy - e.clientY;
      const dist = Math.hypot(dx, dy);

      if (dist < fleeRadius) {
        // Run away from cursor; if pinned near a wall, bounce back across!
        let awayDir: 1 | -1 = dx >= 0 ? 1 : -1;
        if (awayDir === 1 && posRef.current > maxX - 8) awayDir = -1;
        if (awayDir === -1 && posRef.current < minX + 8) awayDir = 1;
        triggerFleeJump(awayDir);
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });

    let lastTime = performance.now();
    let rafId = 0;

    const step = (now: number) => {
      rafId = requestAnimationFrame(step);
      // Delta-time normalized to 60fps so movement speed is identical on 60Hz, 120Hz, and 144Hz screens!
      const dt = Math.min(2.2, Math.max(0.25, (now - lastTime) / 16.667));
      lastTime = now;

      // Smoothly decay dash boost back down to relaxed strolling speed
      velXBoostRef.current *= Math.pow(0.93, dt);
      if (velXBoostRef.current < 0.002) velXBoostRef.current = 0;

      // Smooth parabolic gravity arc
      if (jumpYRef.current > 0 || velYRef.current !== 0) {
        jumpYRef.current += velYRef.current * dt;
        velYRef.current -= 0.34 * dt;
        if (jumpYRef.current <= 0) {
          jumpYRef.current = 0;
          velYRef.current = 0;
        }
      }

      const moveStep = (speed + velXBoostRef.current) * dt;
      let nextX = posRef.current + dirRef.current * moveStep;
      if (nextX >= maxX) {
        nextX = maxX;
        dirRef.current = -1;
      } else if (nextX <= minX) {
        nextX = minX;
        dirRef.current = 1;
      }
      posRef.current = nextX;
      strideDistRef.current += moveStep;

      // Distance-driven paw cadence so feet never slide or stutter
      const walkPose: CatPose =
        jumpYRef.current > 2
          ? 'hop'
          : Math.floor(strideDistRef.current / 1.45) % 2 === 0
          ? 'walk1'
          : 'walk2';

      const btn = catBtnRef.current;
      if (btn) {
        btn.style.left = `${posRef.current}%`;
        btn.style.transform = `translate3d(-50%, ${-jumpYRef.current}px, 0)`;
      }
      const dir = dirRef.current;
      setRenderState((prev) =>
        prev.pose === walkPose && prev.dir === dir ? prev : { dir, pose: walkPose }
      );
    };

    // Run the loop only while the cat is on screen
    const start = () => {
      if (rafId) return;
      lastTime = performance.now();
      rafId = requestAnimationFrame(step);
    };
    const stop = () => {
      cancelAnimationFrame(rafId);
      rafId = 0;
    };
    const io = new IntersectionObserver((entries) => {
      if (entries[0]?.isIntersecting) start();
      else stop();
    });
    if (railRef.current) io.observe(railRef.current);
    else start();

    return () => {
      stop();
      io.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, [fleeRadius, maxX, minX, speed]);

  return (
    <div
      ref={railRef}
      className={`pointer-events-none relative h-14 w-full overflow-visible ${dropClassName}`}
    >
      <button
        ref={catBtnRef}
        type="button"
        onClick={() => triggerFleeJump(dirRef.current === 1 ? -1 : 1)}
        aria-label="Playful pixel ginger cat that jumps away when approached"
        title="Approach or click to make me jump!"
        className="pointer-events-auto absolute bottom-0 flex cursor-pointer flex-col items-center focus-visible:outline-offset-4"
        style={{
          left: `${initialX}%`,
          transform: 'translate3d(-50%, 0px, 0)',
          willChange: 'transform, left',
        }}
      >
        {speech && (
          <span className="font-pixel mb-1 whitespace-nowrap rounded-md border-2 border-[#71463B] bg-[#FFFDFB] px-2 py-0.5 text-[10px] font-bold text-[#3D231B] shadow-[2px_2px_0px_0px_#F2BD91]">
            {speech}
          </span>
        )}
        <PixelCatSprite pose={renderState.pose} flipX={renderState.dir === -1} size={size} />
      </button>
    </div>
  );
}
