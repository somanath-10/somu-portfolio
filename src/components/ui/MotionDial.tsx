import type { Ref } from "react";

// Fine graduations and a polished rim keep the needle readable at navbar size.
export default function MotionDial({ needle }: { needle?: Ref<SVGGElement> }) {
  return (
    <svg viewBox="0 0 40 40" className="motion-dial" aria-hidden="true" fill="none">
      <circle cx="20" cy="20" r="19.5" fill="#737479" stroke="#111" />
      <path d="M1 20a19 19 0 0 1 38 0" stroke="#deddd7" strokeWidth="1.5" />
      <circle cx="20" cy="20" r="17.5" fill="#121214" stroke="#38393c" strokeWidth="1.5" />
      <path d="M4 20a16 16 0 0 1 32 0" stroke="#050505" strokeWidth="1.5" />
      <g className="motion-scale" strokeLinecap="round">
        {Array.from({ length: 17 }, (_, i) => (
          <path key={i} transform={`rotate(${i * 14 - 112} 20 21)`}
            d={i % 2 ? "M20 6.5v1.6" : "M20 6.5v3.4"} strokeWidth={i % 2 ? 1 : 1.8}
            stroke={i >= 14 ? "#ff8951" : i > 3 ? "var(--accent)" : "#f5f2e7"} />
        ))}
      </g>
      <g className="motion-needle" ref={needle}>
        <path d="M19.4 7h1.2l1.1 18h-3.4Z" fill="currentColor" />
        <circle cx="20" cy="21" r="3.5" fill="#161719" stroke="#080809" />
        <circle cx="20" cy="21" r="2.2" fill="#d1d2ce" />
        <circle cx="20" cy="21" r="1" fill="#57595d" />
      </g>
      <path d="M16 30h8" stroke="#494a4a" strokeWidth="3" strokeLinecap="round" />
      <path d="M17 30h6" className="motion-light" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
