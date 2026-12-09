import { useEffect, useState } from 'react';

interface FeatherPenWriterProps {
  text: string;
  /** Incrementing playKey replays the feather-pen writing cleanly */
  playKey?: number;
  /** Delay before the quill touches the page (ms) */
  delayMs?: number;
  /** Milliseconds per character (higher = slower, easier to watch) */
  charSpeedMs?: number;
  className?: string;
}

/**
 * Animated warm ginger-and-espresso Feather Quill Pen that writes text
 * character-by-character without layout shift (reserves exact final space).
 */
export function FeatherPenWriter({
  text,
  playKey = 1,
  delayMs = 200,
  charSpeedMs = 28,
  className = '',
}: FeatherPenWriterProps) {
  const [count, setCount] = useState(text.length);
  const [writing, setWriting] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || playKey === 0) {
      setCount(text.length);
      setWriting(false);
      return;
    }

    setCount(0);
    setWriting(false);

    let intervalId = 0;
    let hideTimer = 0;
    const startTimer = window.setTimeout(() => {
      setWriting(true);
      let current = 0;
      intervalId = window.setInterval(() => {
        current += 1;
        setCount(current);
        if (current >= text.length) {
          window.clearInterval(intervalId);
          hideTimer = window.setTimeout(() => setWriting(false), 380);
        }
      }, charSpeedMs);
    }, delayMs);

    return () => {
      window.clearTimeout(startTimer);
      window.clearTimeout(hideTimer);
      window.clearInterval(intervalId);
    };
  }, [text, playKey, delayMs, charSpeedMs]);

  return (
    <span className={`relative inline-block w-full ${className}`}>
      {/* Invisible full text preserves exact height so layout never shifts */}
      <span className="invisible block select-none" aria-hidden="true">
        {text}
      </span>

      {/* Live ink text with gliding SVG Feather Quill nib */}
      <span className="absolute inset-0 block">
        <span>{text.slice(0, count)}</span>
        {writing && (
          <span
            className="pointer-events-none relative inline-block h-4 w-0 align-baseline"
            aria-hidden="true"
          >
            <svg
              width="30"
              height="30"
              viewBox="0 0 32 32"
              fill="none"
              className="absolute -bottom-0.5 -left-1 drop-shadow-sm"
              style={{
                transformOrigin: '3px 29px',
                animation: 'quill-bob 0.28s ease-in-out infinite alternate',
              }}
            >
              {/* Feather plume in warm apricot, terracotta & espresso */}
              <path
                d="M27 4C20 5 13 11 9 19L6 26L13 23C21 19 27 12 27 4Z"
                fill="#F2BD91"
                stroke="#71463B"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              <path
                d="M25 6C19 9 14 14 10 21"
                stroke="#D6885E"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              {/* Little feather notches */}
              <path d="M18 9L21 12" stroke="#71463B" strokeWidth="1.2" strokeLinecap="round" />
              <path d="M13 14L17 17" stroke="#71463B" strokeWidth="1.2" strokeLinecap="round" />
              {/* Nib tip touching the ink */}
              <path
                d="M6 26L3 29L8 27"
                fill="#3D231B"
                stroke="#3D231B"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        )}
      </span>
    </span>
  );
}
