import React, { useState } from 'react';
import { SlideHeader } from '../SlideChrome';

export const Slide7AsymptoticNotations: React.FC = () => {
  const notations = [
    {
      symbol: 'O',
      name: 'Big O Notation',
      role: 'Asymptotic Upper Bound',
      formula: '0 ≤ f(n) ≤ c · g(n)  for n ≥ n₀',
      description: 'Guarantees f(n) grows no faster than c · g(n) beyond threshold n₀.',
      svg: (
        <svg viewBox="0 0 260 150" className="w-full h-36" role="img" aria-label="Big O upper bound graph">
          <line x1="26" y1="126" x2="244" y2="126" stroke="#344C43" strokeWidth="1.4" />
          <line x1="26" y1="16" x2="26" y2="126" stroke="#344C43" strokeWidth="1.4" />
          <line x1="86" y1="22" x2="86" y2="126" stroke="#5C635E" strokeDasharray="3 3" strokeWidth="1.1" />
          <text x="86" y="140" textAnchor="middle" fontSize="10" fill="#5C635E" className="font-mono">n₀</text>
          {/* c*g(n) upper bound */}
          <path d="M 28 108 C 90 90, 150 54, 236 22" fill="none" stroke="#C96F50" strokeWidth="2.2" strokeDasharray="5 3" />
          {/* f(n) crossing below c*g(n) after n0 */}
          <path d="M 28 96 C 55 82, 72 95, 86 90 C 120 79, 172 62, 236 44" fill="none" stroke="#344C43" strokeWidth="2.5" />
          <text x="206" y="18" fontSize="10" fill="#C96F50" fontWeight="600" className="font-mono">c·g(n)</text>
          <text x="212" y="62" fontSize="10" fill="#344C43" fontWeight="600" className="font-mono">f(n)</text>
        </svg>
      ),
    },
    {
      symbol: 'Ω',
      name: 'Big Omega Notation',
      role: 'Asymptotic Lower Bound',
      formula: '0 ≤ c · g(n) ≤ f(n)  for n ≥ n₀',
      description: 'Guarantees f(n) grows at least as fast as c · g(n) beyond threshold n₀.',
      svg: (
        <svg viewBox="0 0 260 150" className="w-full h-36" role="img" aria-label="Big Omega lower bound graph">
          <line x1="26" y1="126" x2="244" y2="126" stroke="#344C43" strokeWidth="1.4" />
          <line x1="26" y1="16" x2="26" y2="126" stroke="#344C43" strokeWidth="1.4" />
          <line x1="86" y1="22" x2="86" y2="126" stroke="#5C635E" strokeDasharray="3 3" strokeWidth="1.1" />
          <text x="86" y="140" textAnchor="middle" fontSize="10" fill="#5C635E" className="font-mono">n₀</text>
          {/* f(n) above c*g(n) after n0 */}
          <path d="M 28 112 C 58 106, 74 88, 86 82 C 130 62, 180 42, 236 22" fill="none" stroke="#344C43" strokeWidth="2.5" />
          {/* c*g(n) lower bound */}
          <path d="M 28 102 C 74 96, 140 82, 236 58" fill="none" stroke="#E7A66A" strokeWidth="2.4" strokeDasharray="5 3" />
          <text x="212" y="18" fontSize="10" fill="#344C43" fontWeight="600" className="font-mono">f(n)</text>
          <text x="206" y="74" fontSize="10" fill="#C96F50" fontWeight="600" className="font-mono">c·g(n)</text>
        </svg>
      ),
    },
    {
      symbol: 'Θ',
      name: 'Big Theta Notation',
      role: 'Asymptotically Tight Bound',
      formula: 'c₁·g(n) ≤ f(n) ≤ c₂·g(n)  for n ≥ n₀',
      description: 'Sandwiches f(n) tightly between upper and lower constant multiples of g(n).',
      svg: (
        <svg viewBox="0 0 260 150" className="w-full h-36" role="img" aria-label="Big Theta tight bound graph">
          <line x1="26" y1="126" x2="244" y2="126" stroke="#344C43" strokeWidth="1.4" />
          <line x1="26" y1="16" x2="26" y2="126" stroke="#344C43" strokeWidth="1.4" />
          <line x1="86" y1="22" x2="86" y2="126" stroke="#5C635E" strokeDasharray="3 3" strokeWidth="1.1" />
          <text x="86" y="140" textAnchor="middle" fontSize="10" fill="#5C635E" className="font-mono">n₀</text>
          {/* c2*g(n) */}
          <path d="M 28 104 C 95 82, 160 50, 236 20" fill="none" stroke="#C96F50" strokeWidth="2" strokeDasharray="5 3" />
          {/* f(n) sandwiched */}
          <path d="M 28 95 C 58 84, 72 92, 86 85 C 135 66, 185 52, 236 38" fill="none" stroke="#344C43" strokeWidth="2.6" />
          {/* c1*g(n) */}
          <path d="M 28 114 C 95 104, 160 80, 236 58" fill="none" stroke="#A9B59A" strokeWidth="2.2" strokeDasharray="5 3" />
          <text x="202" y="16" fontSize="9.5" fill="#C96F50" fontWeight="600" className="font-mono">c₂·g(n)</text>
          <text x="210" y="34" fontSize="9.5" fill="#344C43" fontWeight="600" className="font-mono">f(n)</text>
          <text x="202" y="72" fontSize="9.5" fill="#5C635E" fontWeight="600" className="font-mono">c₁·g(n)</text>
        </svg>
      ),
    },
  ];

  return (
    <div className="h-full flex flex-col">
      <SlideHeader
        slideNumber={7}
        title="Understanding Asymptotic Notations"
        subtitle="Mathematical bounds on function growth as input size approaches infinity"
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 flex-1 items-stretch">
        {notations.map((item) => (
          <div
            key={item.symbol}
            className="bg-[#FCF8F1] border border-[#344C43]/15 rounded-xl p-5 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="font-display text-3xl font-bold text-[#C96F50]">
                  {item.symbol}
                </span>
                <span className="text-xs font-semibold text-[#5C635E]">
                  {item.role}
                </span>
              </div>
              <h2 className="font-display text-lg font-bold text-[#344C43] mb-3">
                {item.name}
              </h2>

              <div className="bg-[#F7F0E5] border border-[#344C43]/10 rounded-lg p-2.5 mb-3">
                {item.svg}
              </div>
            </div>

            <div className="space-y-2">
              <div className="font-mono text-xs bg-[#EFE5D4] text-[#344C43] px-3 py-1.5 rounded-md font-medium">
                {item.formula}
              </div>
              <p className="text-sm text-[#292E2B] leading-relaxed">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 bg-[#EFE5D4] border border-[#344C43]/15 rounded-lg px-4 py-2.5 text-xs sm:text-sm text-[#292E2B] flex flex-wrap items-center justify-between gap-2">
        <span>
          <strong className="text-[#344C43]">Academic Distinction:</strong> Big O (<span className="font-mono">O</span>) is an asymptotic <em>upper bound</em> on growth — it can describe best-case, average-case, or worst-case functions.
        </span>
      </div>
    </div>
  );
};

interface CurveDef {
  id: string;
  label: string;
  color: string;
  fn: (n: number) => number;
  strokeDash?: string;
}

const CURVES: CurveDef[] = [
  { id: '2n', label: 'O(2ⁿ)', color: '#C96F50', fn: (n) => Math.pow(2, n) },
  { id: 'n2', label: 'O(n²)', color: '#E7A66A', fn: (n) => n * n },
  { id: 'nlogn', label: 'O(n log₂ n)', color: '#344C43', fn: (n) => n * Math.log2(Math.max(1, n)) },
  { id: 'n', label: 'O(n)', color: '#5C635E', fn: (n) => n },
  { id: 'logn', label: 'O(log₂ n)', color: '#8C9B7C', fn: (n) => Math.log2(Math.max(1, n)) },
  { id: '1', label: 'O(1)', color: '#292E2B', fn: () => 1, strokeDash: '4 3' },
];

export const Slide9BigOGraph: React.FC = () => {
  const [inspectN, setInspectN] = useState<number>(10);

  // Coordinate system: n in [1..18], y in [0..140]
  const width = 680;
  const height = 340;
  const padL = 56;
  const padR = 24;
  const padT = 22;
  const padB = 42;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;
  const maxN = 16;
  const maxY = 140;

  const toX = (n: number) => padL + ((n - 1) / (maxN - 1)) * plotW;
  const toY = (val: number) => {
    const clamped = Math.min(val, maxY);
    return padT + plotH - (clamped / maxY) * plotH;
  };

  const buildPath = (fn: (n: number) => number) => {
    const pts: string[] = [];
    for (let i = 0; i <= 60; i++) {
      const nVal = 1 + (i / 60) * (maxN - 1);
      const yVal = fn(nVal);
      if (yVal <= maxY * 1.15) {
        const x = toX(nVal);
        const y = Math.max(padT - 4, toY(yVal));
        pts.push(`${pts.length === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
      }
    }
    return pts.join(' ');
  };

  const crosshairX = toX(inspectN);

  return (
    <div className="h-full flex flex-col">
      <SlideHeader
        slideNumber={9}
        title="Understanding Big O Through Graphs"
        subtitle="Comparing how operations T(n) grow across asymptotic classes"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 flex-1 items-stretch">
        {/* Dominant Graph Canvas */}
        <div className="lg:col-span-8 bg-[#FCF8F1] border border-[#344C43]/15 rounded-xl p-5 flex flex-col justify-between">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
            <span className="text-xs font-semibold text-[#344C43]">
              Operations T(n) vs. Input Size n (1 ≤ n ≤ {maxN})
            </span>
            <div className="flex items-center gap-3">
              <label htmlFor="graph-n-slider" className="text-xs text-[#5C635E]">
                Inspect <span className="font-mono text-[#C96F50]">n</span>:
              </label>
              <input
                id="graph-n-slider"
                type="range"
                min={1}
                max={16}
                value={inspectN}
                onChange={(e) => setInspectN(Number(e.target.value))}
                className="w-28 sm:w-36 accent-[#C96F50] cursor-pointer"
              />
              <span className="font-mono text-xs font-bold text-[#344C43] tabular-nums w-8">
                n={inspectN}
              </span>
            </div>
          </div>

          <svg
            viewBox={`0 0 ${width} ${height}`}
            className="w-full h-auto my-auto"
            role="img"
            aria-label="Mathematically scaled Big O growth curve comparison chart"
          >
            {/* Grid lines */}
            {[0, 35, 70, 105, 140].map((tick) => {
              const y = toY(tick);
              return (
                <g key={tick}>
                  <line x1={padL} y1={y} x2={width - padR} y2={y} stroke="#344C43" strokeOpacity="0.1" />
                  <text x={padL - 8} y={y + 4} textAnchor="end" fontSize="10" fill="#5C635E" className="font-mono">
                    {tick}
                  </text>
                </g>
              );
            })}
            {[1, 4, 8, 12, 16].map((tick) => {
              const x = toX(tick);
              return (
                <g key={tick}>
                  <line x1={x} y1={padT} x2={x} y2={height - padB} stroke="#344C43" strokeOpacity="0.08" />
                  <text x={x} y={height - padB + 16} textAnchor="middle" fontSize="10" fill="#5C635E" className="font-mono">
                    {tick}
                  </text>
                </g>
              );
            })}

            {/* Axes */}
            <line x1={padL} y1={padT} x2={padL} y2={height - padB} stroke="#344C43" strokeWidth="1.5" />
            <line x1={padL} y1={height - padB} x2={width - padR} y2={height - padB} stroke="#344C43" strokeWidth="1.5" />

            {/* Axis labels */}
            <text x={width / 2} y={height - 6} textAnchor="middle" fontSize="11" fill="#344C43" fontWeight="600">
              Input Size (n)
            </text>
            <text
              x={16}
              y={height / 2}
              textAnchor="middle"
              fontSize="11"
              fill="#344C43"
              fontWeight="600"
              transform={`rotate(-90 16 ${height / 2})`}
            >
              Operations T(n)
            </text>

            {/* Crosshair */}
            <line
              x1={crosshairX}
              y1={padT}
              x2={crosshairX}
              y2={height - padB}
              stroke="#C96F50"
              strokeWidth="1.2"
              strokeDasharray="4 3"
            />

            {/* Curves */}
            {CURVES.map((c) => (
              <path
                key={c.id}
                d={buildPath(c.fn)}
                fill="none"
                stroke={c.color}
                strokeWidth="2.6"
                strokeDasharray={c.strokeDash}
                strokeLinecap="round"
              />
            ))}

            {/* Points on crosshair */}
            {CURVES.map((c) => {
              const val = c.fn(inspectN);
              if (val > maxY) return null;
              return (
                <circle
                  key={`pt-${c.id}`}
                  cx={crosshairX}
                  cy={toY(val)}
                  r="4.5"
                  fill={c.color}
                  stroke="#FCF8F1"
                  strokeWidth="1.5"
                />
              );
            })}

            {/* Direct curve end labels */}
            <text x={toX(7.6)} y={padT + 14} fontSize="11" fill="#C96F50" fontWeight="700" className="font-mono">O(2ⁿ)</text>
            <text x={toX(12.2)} y={padT + 14} fontSize="11" fill="#E7A66A" fontWeight="700" className="font-mono">O(n²)</text>
            <text x={width - padR - 64} y={toY(16 * Math.log2(16)) - 8} fontSize="11" fill="#344C43" fontWeight="700" className="font-mono">O(n log n)</text>
            <text x={width - padR - 36} y={toY(16) - 8} fontSize="11" fill="#5C635E" fontWeight="700" className="font-mono">O(n)</text>
            <text x={width - padR - 54} y={toY(Math.log2(16)) - 8} fontSize="11" fill="#5C635E" fontWeight="700" className="font-mono">O(log n)</text>
          </svg>
        </div>

        {/* Right Live Readout Table */}
        <div className="lg:col-span-4 bg-[#FCF8F1] border border-[#344C43]/15 rounded-xl p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-[#344C43]/10 pb-2.5 mb-3">
              <h2 className="font-display text-base font-bold text-[#344C43]">
                Exact Count at n = {inspectN}
              </h2>
              <span className="font-mono text-xs text-[#C96F50] font-semibold">Live Values</span>
            </div>

            <div className="space-y-2.5">
              {CURVES.map((c) => {
                const raw = c.fn(inspectN);
                const formatted = raw >= 1000 ? raw.toLocaleString(undefined, { maximumFractionDigits: 0 }) : raw.toFixed(raw % 1 === 0 ? 0 : 1);
                return (
                  <div
                    key={c.id}
                    className="flex items-center justify-between py-2 px-3 rounded-lg bg-[#F7F0E5] border border-[#344C43]/10"
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className="w-3 h-3 rounded-xs shrink-0"
                        style={{ backgroundColor: c.color }}
                      />
                      <span className="font-mono text-sm font-semibold text-[#344C43]">
                        {c.label}
                      </span>
                    </div>
                    <span className="font-mono text-sm font-bold text-[#292E2B] tabular-nums">
                      {formatted} ops
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-[#344C43]/10 text-xs text-[#5C635E] leading-relaxed flex flex-col gap-2">
            <span>
              Even at just <span className="font-mono text-[#344C43] font-semibold">n = 16</span>, <span className="font-mono text-[#C96F50]">O(2ⁿ)</span> already requires <span className="font-mono font-semibold text-[#C96F50]">65,536</span> steps while <span className="font-mono text-[#344C43]">O(log n)</span> needs only <span className="font-mono font-semibold">4</span>.
            </span>
            <span className="font-mono text-[#344C43] self-end">End of Presenter 3</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export const Slide8ComplexityClasses: React.FC = () => {
  const classes = [
    {
      notation: 'O(1)',
      name: 'Constant',
      ops1000: '1',
      barPct: 3,
      example: 'Array index access, Hash table lookup',
      color: '#344C43',
      verdict: 'Ideal',
    },
    {
      notation: 'O(log n)',
      name: 'Logarithmic',
      ops1000: '~10',
      barPct: 9,
      example: 'Binary search on sorted data, B-Tree lookup',
      color: '#5A7668',
      verdict: 'Excellent',
    },
    {
      notation: 'O(n)',
      name: 'Linear',
      ops1000: '1,000',
      barPct: 24,
      example: 'Linear scan, finding min/max element',
      color: '#A9B59A',
      verdict: 'Good',
    },
    {
      notation: 'O(n log n)',
      name: 'Linearithmic',
      ops1000: '~10,000',
      barPct: 44,
      example: 'Merge Sort, efficient comparison sorting',
      color: '#E7A66A',
      verdict: 'Fair',
    },
    {
      notation: 'O(n²)',
      name: 'Quadratic',
      ops1000: '1,000,000',
      barPct: 72,
      example: 'Insertion Sort, Selection Sort, nested pair loops',
      color: '#D48358',
      verdict: 'Slow at scale',
    },
    {
      notation: 'O(2ⁿ)',
      name: 'Exponential',
      ops1000: '> 10³⁰⁰',
      barPct: 100,
      example: 'Brute-force subsets, naive recursive Fibonacci',
      color: '#C96F50',
      verdict: 'Intractable',
    },
  ];

  return (
    <div className="h-full flex flex-col">
      <SlideHeader
        slideNumber={8}
        title="Common Time Complexity Classes"
        subtitle="Comparing growth rates and operation counts at n = 1,000 items"
      />

      <div className="bg-[#FCF8F1] border border-[#344C43]/15 rounded-xl p-5 flex-1 flex flex-col justify-between">
        <div className="grid grid-cols-12 text-xs font-semibold text-[#5C635E] border-b border-[#344C43]/15 pb-2.5 mb-2 px-2">
          <div className="col-span-3 sm:col-span-2">Class</div>
          <div className="col-span-4 sm:col-span-4">Relative Growth Scale</div>
          <div className="col-span-2 text-right pr-3">Ops (n=1,000)</div>
          <div className="col-span-3 sm:col-span-4">Typical Software Example</div>
        </div>

        <div className="space-y-2.5 my-auto">
          {classes.map((c) => (
            <div
              key={c.notation}
              className="grid grid-cols-12 items-center bg-[#F7F0E5] border border-[#344C43]/10 rounded-lg px-3 py-2.5 gap-2"
            >
              <div className="col-span-3 sm:col-span-2">
                <div className="font-mono text-sm sm:text-base font-bold text-[#344C43]">
                  {c.notation}
                </div>
                <div className="text-[11px] text-[#5C635E]">{c.name}</div>
              </div>

              <div className="col-span-4 sm:col-span-4 flex items-center gap-3">
                <div className="flex-1 h-3.5 bg-[#EFE5D4] rounded-sm overflow-hidden">
                  <div
                    className="h-full rounded-sm"
                    style={{ width: `${c.barPct}%`, backgroundColor: c.color }}
                  />
                </div>
                <span className="hidden md:inline text-[11px] font-medium text-[#5C635E] w-20 shrink-0">
                  {c.verdict}
                </span>
              </div>

              <div className="col-span-2 text-right pr-3 font-mono text-xs sm:text-sm font-semibold text-[#292E2B] tabular-nums">
                {c.ops1000}
              </div>

              <div className="col-span-3 sm:col-span-4 text-xs sm:text-sm text-[#292E2B]">
                {c.example}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-3 pt-2.5 border-t border-[#344C43]/10 flex flex-wrap items-center justify-between gap-2 text-xs text-[#5C635E]">
          <span>Note: Bar widths use a visual log-compressed scale so all six classes remain legible together.</span>
          <span className="font-mono text-[#344C43]">Next: Asymptotic Graphs (Slide 09)</span>
        </div>
      </div>
    </div>
  );
};
