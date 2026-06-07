// ornaments.jsx — botanical line-art decorations (stroke-only, currentColor).
// All take optional {className, style}. Scale/opacity is controlled by the
// parent via CSS var --bloom (set from the floral-size tweak).

function Sprig({ className, style }) {
  return (
    <svg viewBox="0 0 60 120" fill="none" className={className} style={style}
         stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" aria-hidden="true">
      <path d="M30 118 C30 90 30 60 30 12" />
      <path d="M30 96 C20 92 12 84 10 72 C22 72 28 80 30 90" />
      <path d="M30 80 C40 76 48 68 50 56 C38 56 32 64 30 74" />
      <path d="M30 62 C20 58 12 50 10 38 C22 38 28 46 30 56" />
      <path d="M30 46 C40 42 48 34 50 22 C38 22 32 30 30 40" />
      <path d="M30 12 C28 8 30 4 30 2 C30 4 32 8 30 12" />
    </svg>
  );
}

function Bloom({ className, style }) {
  return (
    <svg viewBox="0 0 80 80" fill="none" className={className} style={style}
         stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" aria-hidden="true">
      <circle cx="40" cy="40" r="7" />
      {[0, 60, 120, 180, 240, 300].map((deg) => (
        <ellipse key={deg} cx="40" cy="18" rx="8.5" ry="15"
          transform={`rotate(${deg} 40 40)`} />
      ))}
    </svg>
  );
}

function Branch({ className, style }) {
  // a gently arcing horizontal branch with small leaves — for dividers / headers
  return (
    <svg viewBox="0 0 240 40" fill="none" className={className} style={style}
         stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" aria-hidden="true">
      <path d="M4 22 C70 8 170 8 236 22" />
      <path d="M70 13 C66 5 58 2 50 3 C54 11 62 14 70 13" />
      <path d="M120 10 C120 2 126 -2 134 -2 C132 6 126 10 120 10" />
      <path d="M170 13 C174 5 182 2 190 3 C186 11 178 14 170 13" />
      <circle cx="100" cy="11" r="2.4" />
      <circle cx="150" cy="11" r="2.4" />
    </svg>
  );
}

function CornerVine({ className, style }) {
  return (
    <svg viewBox="0 0 160 160" fill="none" className={className} style={style}
         stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" aria-hidden="true">
      <path d="M2 2 C40 6 70 24 92 56 C112 86 128 118 156 158" />
      <path d="M40 18 C30 10 24 2 22 -4 C34 0 42 8 46 20 C44 22 42 21 40 18" />
      <path d="M70 44 C84 38 94 30 98 20 C90 30 78 36 66 38 C66 41 68 43 70 44" />
      <path d="M96 78 C86 70 80 62 78 56 C90 60 98 68 102 80 C100 82 98 81 96 78" />
      <path d="M120 116 C134 110 144 102 148 92 C140 102 128 108 116 110 C116 113 118 115 120 116" />
      <circle cx="58" cy="30" r="2.2" />
      <circle cx="86" cy="62" r="2.2" />
      <circle cx="110" cy="98" r="2.2" />
    </svg>
  );
}

function Wreath({ className, style }) {
  // circular botanical frame for the confirmation moment
  const leaves = [];
  const N = 28;
  for (let i = 0; i < N; i++) {
    const a = (i / N) * Math.PI * 2;
    const cx = 90 + Math.cos(a) * 70;
    const cy = 90 + Math.sin(a) * 70;
    const deg = (a * 180) / Math.PI + 90;
    leaves.push(
      <ellipse key={i} cx={cx} cy={cy} rx="4.5" ry="11"
        transform={`rotate(${deg} ${cx} ${cy})`} />
    );
  }
  return (
    <svg viewBox="0 0 180 180" fill="none" className={className} style={style}
         stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" aria-hidden="true">
      <circle cx="90" cy="90" r="70" strokeOpacity="0.25" strokeDasharray="2 5" />
      {leaves}
    </svg>
  );
}

Object.assign(window, { Sprig, Bloom, Branch, CornerVine, Wreath });
