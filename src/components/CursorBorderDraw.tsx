import { useEffect, useRef, useState, type ReactNode } from 'react';
import { FigmaCursor } from './FigmaCursor';

interface CursorBorderDrawProps {
  children: ReactNode;
  cursorLabel: string;
  cursorColor: string;
  borderColor?: string;
  strokeWidth?: number;
  borderRadius?: number;
  /** Incrementing playKey replays the live cursor border-drawing animation */
  playKey?: number;
  delayMs?: number;
  durationMs?: number;
  /** Where the cursor rests softly after finishing the border */
  restCorner?: 'top-right' | 'bottom-right' | 'top-left';
  className?: string;
}

/**
 * Draws a crisp SVG rounded-rectangle border around its children while a
 * live collaborator mouse cursor physically traces the exact border path.
 */
export function CursorBorderDraw({
  children,
  cursorLabel,
  cursorColor,
  borderColor = '#71463B',
  strokeWidth = 2,
  borderRadius = 16,
  playKey = 1,
  delayMs = 120,
  durationMs = 1550,
  restCorner = 'bottom-right',
  className = '',
}: CursorBorderDrawProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const [size, setSize] = useState({ w: 320, h: 180 });
  const [progress, setProgress] = useState(1);
  const [drawing, setDrawing] = useState(false);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const measure = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 10 && rect.height > 10) {
        setSize({ w: Math.round(rect.width), h: Math.round(rect.height) });
      }
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || playKey === 0) {
      setProgress(1);
      setDrawing(false);
      return;
    }

    setProgress(0);
    setDrawing(false);

    let rafId = 0;
    const timer = window.setTimeout(() => {
      setDrawing(true);
      const start = performance.now();

      const step = (now: number) => {
        const t = Math.min(1, (now - start) / durationMs);
        // Smooth ease-in-out cubic so it feels genuinely hand-drawn
        const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
        setProgress(eased);
        if (t < 1) {
          rafId = requestAnimationFrame(step);
        } else {
          setProgress(1);
          window.setTimeout(() => setDrawing(false), 320);
        }
      };

      rafId = requestAnimationFrame(step);
    }, delayMs);

    return () => {
      window.clearTimeout(timer);
      cancelAnimationFrame(rafId);
    };
  }, [playKey, delayMs, durationMs]);

  // Compute exact perimeter point along the rounded-rect path for cursor tracking
  const pad = strokeWidth / 2;
  const rw = Math.max(20, size.w - strokeWidth);
  const rh = Math.max(20, size.h - strokeWidth);
  const perimeter = 2 * (rw + rh);

  const getCursorPos = (p: number) => {
    const dist = p * perimeter;
    if (dist <= rw) {
      return { x: pad + dist, y: pad };
    }
    if (dist <= rw + rh) {
      return { x: pad + rw, y: pad + (dist - rw) };
    }
    if (dist <= 2 * rw + rh) {
      return { x: pad + rw - (dist - rw - rh), y: pad + rh };
    }
    return { x: pad, y: pad + rh - (dist - 2 * rw - rh) };
  };

  const activePos = getCursorPos(progress);
  const restPos =
    restCorner === 'top-right'
      ? { x: size.w - 68, y: -12 }
      : restCorner === 'top-left'
      ? { x: 14, y: -12 }
      : { x: size.w - 64, y: size.h - 4 };

  const cursorXY = drawing ? activePos : restPos;

  return (
    <div ref={wrapRef} className={`relative ${className}`}>
      {children}

      {/* Animated SVG border overlay traced live by the cursor */}
      <svg
        width={size.w}
        height={size.h}
        viewBox={`0 0 ${size.w} ${size.h}`}
        className="pointer-events-none absolute inset-0 z-20 max-w-full overflow-visible"
        aria-hidden="true"
      >
        <rect
          x={pad}
          y={pad}
          width={rw}
          height={rh}
          rx={borderRadius}
          ry={borderRadius}
          fill="none"
          stroke={borderColor}
          strokeWidth={strokeWidth}
          strokeDasharray={perimeter + 12}
          strokeDashoffset={(perimeter + 12) * (1 - progress)}
          strokeLinecap="round"
        />
      </svg>

      {/* Collaborator cursor visibly tracing the border */}
      <div
        className="pointer-events-none absolute left-0 top-0 z-40 hidden sm:block"
        style={{
          transform: `translate3d(${cursorXY.x}px, ${cursorXY.y}px, 0)`,
          transition: drawing ? 'none' : 'transform 520ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
        aria-hidden="true"
      >
        <FigmaCursor label={cursorLabel} color={cursorColor} />
      </div>
    </div>
  );
}
