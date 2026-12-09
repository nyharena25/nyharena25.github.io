import { useEffect } from 'react';
import { X, CaretLeft, CaretRight } from '@phosphor-icons/react';
import type { ProjectScreenshot } from '../data/portfolio';

interface ProjectLightboxProps {
  projectTitle: string;
  screenshots: ProjectScreenshot[];
  activeIndex: number;
  onSelect: (index: number) => void;
  onClose: () => void;
}

export function ProjectLightbox({
  projectTitle,
  screenshots,
  activeIndex,
  onSelect,
  onClose,
}: ProjectLightboxProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && screenshots.length > 1) {
        onSelect((activeIndex + 1) % screenshots.length);
      }
      if (e.key === 'ArrowLeft' && screenshots.length > 1) {
        onSelect((activeIndex - 1 + screenshots.length) % screenshots.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIndex, screenshots.length, onSelect, onClose]);

  const current = screenshots[activeIndex];
  if (!current) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#3D231B]/80 p-4 backdrop-blur-sm sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={`${projectTitle} screenshot gallery`}
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border-2 border-[#F2BD91] bg-[#FFFDFB] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b-2 border-[#71463B]/20 bg-[#EBF4F3] px-5 py-3.5">
          <div>
            <p className="font-display text-base font-bold text-[#3D231B]">{projectTitle}</p>
            <p className="font-mono text-xs text-[#664236]">{current.caption}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close screenshot preview"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border-2 border-[#71463B] bg-[#FFFDFB] text-[#3D231B] hover:bg-[#F2BD91]"
          >
            <X size={20} weight="bold" aria-hidden="true" />
          </button>
        </div>

        <div className="relative flex flex-1 items-center justify-center overflow-auto bg-[#22140F] p-4">
          <img
            src={current.src}
            alt={current.alt}
            className="max-h-[70vh] w-auto max-w-full rounded-lg object-contain shadow-xl"
          />

          {screenshots.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => onSelect((activeIndex - 1 + screenshots.length) % screenshots.length)}
                aria-label="Previous screenshot"
                className="absolute left-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-2 border-[#71463B] bg-[#FFFDFB]/95 text-[#3D231B] shadow-md hover:bg-[#F2BD91]"
              >
                <CaretLeft size={20} weight="bold" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onSelect((activeIndex + 1) % screenshots.length)}
                aria-label="Next screenshot"
                className="absolute right-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-2 border-[#71463B] bg-[#FFFDFB]/95 text-[#3D231B] shadow-md hover:bg-[#F2BD91]"
              >
                <CaretRight size={20} weight="bold" aria-hidden="true" />
              </button>
            </>
          )}
        </div>

        {screenshots.length > 1 && (
          <div className="flex flex-wrap items-center justify-center gap-2 border-t border-[#71463B]/20 bg-[#FFF8F0] px-4 py-3">
            {screenshots.map((shot, idx) => (
              <button
                key={shot.src}
                type="button"
                onClick={() => onSelect(idx)}
                className={`min-h-[36px] cursor-pointer rounded-lg border px-3 py-1 font-mono text-xs font-semibold transition-colors ${
                  idx === activeIndex
                    ? 'border-[#3D231B] bg-[#71463B] text-[#FFFDFB]'
                    : 'border-[#71463B]/30 bg-[#FFFDFB] text-[#664236] hover:bg-[#FCE8D5]'
                }`}
              >
                {idx + 1}. {shot.caption.split(':')[0].trim()}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
