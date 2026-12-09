interface FigmaCursorProps {
  label: string;
  sublabel?: string;
  color: string;
  textColor?: string;
  className?: string;
}

/**
 * Multiplayer Figma-style collaborator cursor badge (echoing the viral portfolio animation)
 * styled harmoniously in the warm ginger-espresso-mint palette.
 */
export function FigmaCursor({
  label,
  sublabel,
  color,
  textColor = '#FFFDFB',
  className = '',
}: FigmaCursorProps) {
  return (
    <div
      className={`pointer-events-none select-none inline-flex items-start gap-1 ${className}`}
      aria-hidden="true"
    >
      <svg
        width="16"
        height="18"
        viewBox="0 0 16 18"
        fill="none"
        className="shrink-0 drop-shadow-sm"
      >
        <path
          d="M1.2 1.2L14.2 8.2L8.4 9.9L5.8 15.8L1.2 1.2Z"
          fill={color}
          stroke="#3D231B"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
      </svg>
      <div className="mt-3 flex items-center gap-1.5">
        <span
          className="rounded-md border border-[#3D231B]/40 px-2 py-0.5 font-mono text-[10px] font-bold shadow-sm"
          style={{ backgroundColor: color, color: textColor }}
        >
          {label}
        </span>
        {sublabel && (
          <span className="font-mono text-[10px] font-medium text-[#664236]">{sublabel}</span>
        )}
      </div>
    </div>
  );
}
