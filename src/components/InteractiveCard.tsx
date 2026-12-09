import { type PointerEvent, type ReactNode, useRef } from 'react';

interface InteractiveCardProps {
  children: ReactNode;
  className?: string;
  as?: 'div' | 'article';
}

export default function InteractiveCard({
  children,
  className = '',
  as = 'div',
}: InteractiveCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
    el.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
  };

  const Component = as;

  return (
    <Component
      ref={cardRef as never}
      onPointerMove={handlePointerMove}
      className={`group/card relative overflow-hidden rounded-xl border border-slate-700/55 bg-[#111726]/80 backdrop-blur-md transition-[transform,border-color,box-shadow,background-color] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-[#38BDF8]/45 hover:bg-[#131C30]/88 hover:shadow-[0_16px_38px_-14px_rgba(56,189,248,0.22)] ${className}`}
    >
      {/* Subtle pointer-tracking specular sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-xl opacity-0 transition-opacity duration-200 group-hover/card:opacity-100"
        style={{
          background:
            'radial-gradient(360px circle at var(--spot-x, 50%) var(--spot-y, 0%), rgba(56, 189, 248, 0.13), rgba(148, 122, 214, 0.05) 45%, transparent 72%)',
        }}
      />

      {/* Crisp top hairline accent sweep on hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-[#38BDF8]/70 to-transparent opacity-0 transition-opacity duration-200 group-hover/card:opacity-100"
      />

      <div className="relative z-10 h-full">{children}</div>
    </Component>
  );
}
