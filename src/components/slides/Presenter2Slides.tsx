import React, { useState } from 'react';
import { SlideHeader } from '../SlideChrome';

export const Slide4WhatIsComplexity: React.FC = () => {
  const [n, setN] = useState<number>(100);

  const linearOps = n;
  const logOps = Math.max(1, Math.ceil(Math.log2(n)));
  const quadOps = n * n;

  return (
    <div className="h-full flex flex-col">
      <SlideHeader
        slideNumber={4}
        title="What Is Algorithm Complexity?"
        subtitle="Evaluating resource growth as input size n increases"
      />

      {/* Interactive Input Pipeline Visual */}
      <div className="bg-[#FCF8F1] border border-[#344C43]/15 rounded-xl p-5 mb-5">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
          <div className="text-sm font-medium text-[#344C43]">
            Interactive Model · Select Input Size <span className="font-mono text-[#C96F50]">n</span>
          </div>
          <div className="flex items-center gap-1.5 bg-[#EFE5D4] p-1 rounded-lg">
            {[10, 100, 1000].map((val) => (
              <button
                key={val}
                type="button"
                onClick={() => setN(val)}
                className={`px-3 py-1 rounded-md text-xs font-mono font-medium transition-colors cursor-pointer ${
                  n === val
                    ? 'bg-[#344C43] text-[#F7F0E5]'
                    : 'text-[#344C43] hover:bg-[#FCF8F1]'
                }`}
              >
                n = {val.toLocaleString()}
              </button>
            ))}
          </div>
        </div>

        <svg viewBox="0 0 820 150" className="w-full h-auto max-h-[155px]" role="img" aria-label="Input size n flowing through algorithm into Time T(n) and Space S(n)">
          {/* Input box */}
          <rect x="16" y="34" width="190" height="82" rx="10" fill="#EFE5D4" stroke="#344C43" strokeWidth="1.5" />
          <text x="111" y="62" textAnchor="middle" fontSize="13" fill="#344C43" fontWeight="700">Input Data (n)</text>
          <text x="111" y="84" textAnchor="middle" fontSize="14" fill="#C96F50" fontWeight="700" className="font-mono">
            n = {n.toLocaleString()} items
          </text>
          <text x="111" y="102" textAnchor="middle" fontSize="10.5" fill="#5C635E">Array, graph, or records</text>

          {/* Arrow 1 */}
          <line x1="206" y1="75" x2="276" y2="75" stroke="#344C43" strokeWidth="2" />
          <polygon points="274,70 284,75 274,80" fill="#344C43" />

          {/* Algorithm box */}
          <rect x="286" y="24" width="210" height="102" rx="10" fill="#344C43" />
          <text x="391" y="56" textAnchor="middle" fontSize="14" fill="#F7F0E5" fontWeight="700">Algorithm</text>
          <text x="391" y="78" textAnchor="middle" fontSize="11.5" fill="#E7A66A" className="font-mono">Step-by-step logic</text>
          <text x="391" y="99" textAnchor="middle" fontSize="10.5" fill="#A9B59A">Hardware-independent count</text>

          {/* Branch arrows */}
          <path d="M 496 58 C 535 58, 535 42, 574 42" fill="none" stroke="#C96F50" strokeWidth="2" />
          <polygon points="572,37 582,42 572,47" fill="#C96F50" />
          <path d="M 496 92 C 535 92, 535 108, 574 108" fill="none" stroke="#344C43" strokeWidth="2" />
          <polygon points="572,103 582,108 572,113" fill="#344C43" />

          {/* Time T(n) */}
          <rect x="584" y="14" width="220" height="54" rx="8" fill="#F7F0E5" stroke="#C96F50" strokeWidth="1.6" />
          <text x="600" y="36" fontSize="12" fill="#C96F50" fontWeight="700">Time Complexity T(n)</text>
          <text x="600" y="54" fontSize="11" fill="#292E2B" className="font-mono">
            {logOps} vs {linearOps.toLocaleString()} vs {quadOps.toLocaleString()} ops
          </text>

          {/* Space S(n) */}
          <rect x="584" y="82" width="220" height="54" rx="8" fill="#F7F0E5" stroke="#344C43" strokeWidth="1.6" />
          <text x="600" y="104" fontSize="12" fill="#344C43" fontWeight="700">Space Complexity S(n)</text>
          <text x="600" y="122" fontSize="11" fill="#292E2B" className="font-mono">
            1 cell vs {n.toLocaleString()} memory cells
          </text>
        </svg>
      </div>

      {/* Three concise definitions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 flex-1">
        <div className="bg-[#FCF8F1] border border-[#344C43]/15 rounded-xl p-5 flex flex-col justify-between">
          <div>
            <div className="font-mono text-xs font-semibold text-[#C96F50] mb-1.5">01 · Input Size (n)</div>
            <h2 className="font-display text-lg font-bold text-[#344C43] mb-2">Scale of the Problem</h2>
            <p className="text-sm text-[#292E2B] leading-relaxed">
              Represents the number of elements processed — such as list length, database rows, or graph vertices.
            </p>
          </div>
          <div className="mt-3 pt-2.5 border-t border-[#344C43]/10 font-mono text-xs text-[#5C635E]">
            Measured independently of CPU model
          </div>
        </div>

        <div className="bg-[#FCF8F1] border border-[#344C43]/15 rounded-xl p-5 flex flex-col justify-between">
          <div>
            <div className="font-mono text-xs font-semibold text-[#C96F50] mb-1.5">02 · Time Complexity T(n)</div>
            <h2 className="font-display text-lg font-bold text-[#344C43] mb-2">Growth in Operations</h2>
            <p className="text-sm text-[#292E2B] leading-relaxed">
              Counts elementary operations (comparisons, assignments, arithmetic) rather than variable clock seconds.
            </p>
          </div>
          <div className="mt-3 pt-2.5 border-t border-[#344C43]/10 font-mono text-xs text-[#5C635E]">
            Focuses on rate of growth as n → ∞
          </div>
        </div>

        <div className="bg-[#FCF8F1] border border-[#344C43]/15 rounded-xl p-5 flex flex-col justify-between">
          <div>
            <div className="font-mono text-xs font-semibold text-[#C96F50] mb-1.5">03 · Space Complexity S(n)</div>
            <h2 className="font-display text-lg font-bold text-[#344C43] mb-2">Growth in Memory</h2>
            <p className="text-sm text-[#292E2B] leading-relaxed">
              Measures auxiliary working memory needed during execution: variables, data structures, and recursion stack.
            </p>
          </div>
          <div className="mt-3 pt-2.5 border-t border-[#344C43]/10 font-mono text-xs text-[#5C635E]">
            Critical for mobile & embedded systems
          </div>
        </div>
      </div>
    </div>
  );
};

export const Slide5TimeVsSpace: React.FC = () => {
  return (
    <div className="h-full flex flex-col">
      <SlideHeader
        slideNumber={5}
        title="Time Complexity vs. Space Complexity"
        subtitle="Comparing execution steps, working memory, and the classic tradeoff"
      />

      {/* Side-by-side comparison */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-5">
        <div className="bg-[#FCF8F1] border border-[#C96F50]/35 rounded-xl p-5">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-display text-xl font-bold text-[#344C43]">Time Complexity</h2>
            <span className="font-mono text-xs font-semibold text-[#C96F50]">CPU Operations</span>
          </div>
          <ul className="space-y-2.5 text-sm text-[#292E2B]">
            <li className="flex items-start gap-2.5">
              <span className="font-mono text-xs text-[#C96F50] mt-0.5">01</span>
              <span>Measures how total execution steps scale as input size <code className="font-mono">n</code> grows.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="font-mono text-xs text-[#C96F50] mt-0.5">02</span>
              <span>Driven by loops, recursive calls, and branching depth.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="font-mono text-xs text-[#C96F50] mt-0.5">03</span>
              <span>Directly impacts API latency, UI frame rate, and throughput.</span>
            </li>
          </ul>
        </div>

        <div className="bg-[#FCF8F1] border border-[#344C43]/25 rounded-xl p-5">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-display text-xl font-bold text-[#344C43]">Space Complexity</h2>
            <span className="font-mono text-xs font-semibold text-[#344C43]">RAM Allocation</span>
          </div>
          <ul className="space-y-2.5 text-sm text-[#292E2B]">
            <li className="flex items-start gap-2.5">
              <span className="font-mono text-xs text-[#344C43] mt-0.5">01</span>
              <span>Measures extra memory required beyond storing the input itself.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="font-mono text-xs text-[#344C43] mt-0.5">02</span>
              <span>Driven by auxiliary arrays, hash tables, caches, and call stacks.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="font-mono text-xs text-[#344C43] mt-0.5">03</span>
              <span>Directly impacts server RAM limits, cache hits, and stability.</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Simple Concrete Tradeoff Example */}
      <div className="bg-[#FCF8F1] border border-[#344C43]/15 rounded-xl p-5 flex-1 flex flex-col justify-between">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <h3 className="font-display text-base font-bold text-[#344C43]">
            Simple Example: Finding Duplicate Student IDs in an Unsorted List
          </h3>
          <span className="font-mono text-xs text-[#5C635E]">Time–Space Tradeoff</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-center">
          {/* Option A */}
          <div className="bg-[#F7F0E5] border border-[#344C43]/12 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-semibold text-[#344C43]">A. Compare Every Pair</span>
              <span className="font-mono text-xs text-[#C96F50] font-semibold">Time O(n²) · Space O(1)</span>
            </div>
            <svg viewBox="0 0 320 68" className="w-full h-16 mb-2" aria-label="Nested comparison using O(1) space">
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <rect key={i} x={14 + i * 48} y="24" width="38" height="28" rx="4" fill="#FCF8F1" stroke="#344C43" strokeWidth="1.2" />
              ))}
              <path d="M 33 24 Q 105 2 177 24" fill="none" stroke="#C96F50" strokeWidth="1.8" />
              <path d="M 33 24 Q 153 -4 273 24" fill="none" stroke="#C96F50" strokeWidth="1.4" strokeDasharray="3 2" />
              <text x="160" y="64" textAnchor="middle" fontSize="9.5" fill="#5C635E">Zero extra memory, repeated scans</text>
            </svg>
          </div>

          {/* Option B */}
          <div className="bg-[#F7F0E5] border border-[#344C43]/12 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-semibold text-[#344C43]">B. Store Seen IDs in a Hash Set</span>
              <span className="font-mono text-xs text-[#344C43] font-semibold">Time O(n) · Space O(n)</span>
            </div>
            <svg viewBox="0 0 320 68" className="w-full h-16 mb-2" aria-label="Hash set lookup using O(n) space for O(n) time">
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <rect key={i} x={14 + i * 32} y="16" width="24" height="22" rx="4" fill="#EFE5D4" stroke="#344C43" strokeWidth="1.2" />
              ))}
              <line x1="208" y1="27" x2="232" y2="27" stroke="#344C43" strokeWidth="1.8" />
              <polygon points="230,23 238,27 230,31" fill="#344C43" />
              <rect x="242" y="10" width="64" height="36" rx="6" fill="#344C43" />
              <text x="274" y="32" textAnchor="middle" fontSize="10" fill="#F7F0E5" fontWeight="600" className="font-mono">Set</text>
              <text x="160" y="64" textAnchor="middle" fontSize="9.5" fill="#5C635E">Trades O(n) memory for a single fast pass</text>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};

export const Slide6InputSizeGrowth: React.FC = () => {
  const [n, setN] = useState<number>(12);

  const linearSteps = n;
  const quadSteps = n * n;

  return (
    <div className="h-full flex flex-col">
      <SlideHeader
        slideNumber={6}
        title="How Input Size Changes Performance"
        subtitle="Visualizing linear O(n) work versus quadratic O(n²) work"
      />

      {/* Interactive Slider */}
      <div className="bg-[#FCF8F1] border border-[#344C43]/15 rounded-xl px-5 py-3.5 mb-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4 flex-1 min-w-[240px]">
          <label htmlFor="input-size-slider" className="text-sm font-semibold text-[#344C43] whitespace-nowrap">
            Number of elements (<span className="font-mono text-[#C96F50]">n</span>):
          </label>
          <input
            id="input-size-slider"
            type="range"
            min={4}
            max={24}
            value={n}
            onChange={(e) => setN(Number(e.target.value))}
            className="w-full max-w-xs accent-[#C96F50] cursor-pointer"
          />
          <span className="font-mono text-base font-bold text-[#344C43] tabular-nums w-10">
            {n}
          </span>
        </div>

        <div className="flex items-center gap-5 text-sm">
          <div>
            <span className="text-[#5C635E]">Single Pass: </span>
            <span className="font-mono font-bold text-[#344C43] tabular-nums">{linearSteps} ops</span>
          </div>
          <div className="text-[#5C635E]">·</div>
          <div>
            <span className="text-[#5C635E]">All-Pairs Grid: </span>
            <span className="font-mono font-bold text-[#C96F50] tabular-nums">{quadSteps} ops</span>
          </div>
        </div>
      </div>

      {/* Visual Matrix Comparison */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 flex-1 items-stretch">
        {/* Linear 1D Row */}
        <div className="bg-[#FCF8F1] border border-[#344C43]/15 rounded-xl p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <h2 className="font-display text-lg font-bold text-[#344C43]">
                Linear Growth: Check Once (n)
              </h2>
              <span className="font-mono text-sm font-semibold text-[#344C43] tabular-nums">
                {linearSteps} steps
              </span>
            </div>
            <p className="text-xs text-[#5C635E] mb-4">
              Example: Finding the maximum score by reading each student once.
            </p>
          </div>

          <div className="bg-[#F7F0E5] border border-[#344C43]/10 rounded-lg p-5 my-auto flex flex-col items-center justify-center min-h-[190px]">
            <div className="flex flex-wrap gap-1.5 justify-center max-w-md">
              {Array.from({ length: n }).map((_, idx) => (
                <div
                  key={idx}
                  className="w-5 h-5 rounded-sm bg-[#344C43] transition-transform"
                  title={`Step ${idx + 1}`}
                />
              ))}
            </div>
            <div className="font-mono text-xs text-[#5C635E] mt-4 tabular-nums">
              1 row × {n} items = {n} operations
            </div>
          </div>

          <div className="text-xs text-[#292E2B] mt-3 pt-2.5 border-t border-[#344C43]/10">
            Doubling <span className="font-mono">n</span> simply doubles the number of steps.
          </div>
        </div>

        {/* Quadratic 2D Matrix */}
        <div className="bg-[#FCF8F1] border border-[#C96F50]/35 rounded-xl p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <h2 className="font-display text-lg font-bold text-[#344C43]">
                Quadratic Growth: Nested Pairs (n²)
              </h2>
              <span className="font-mono text-sm font-semibold text-[#C96F50] tabular-nums">
                {quadSteps} steps
              </span>
            </div>
            <p className="text-xs text-[#5C635E] mb-4">
              Example: Comparing every student against every other student in nested loops.
            </p>
          </div>

          <div className="bg-[#F7F0E5] border border-[#344C43]/10 rounded-lg p-4 my-auto flex flex-col items-center justify-center min-h-[190px]">
            <div
              className="grid gap-[2px]"
              style={{
                gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))`,
              }}
            >
              {Array.from({ length: quadSteps }).map((_, idx) => (
                <div
                  key={idx}
                  className="rounded-[1px] bg-[#C96F50]/85"
                  style={{
                    width: n > 18 ? '6px' : n > 12 ? '8px' : '11px',
                    height: n > 18 ? '6px' : n > 12 ? '8px' : '11px',
                  }}
                />
              ))}
            </div>
            <div className="font-mono text-xs text-[#C96F50] mt-3 tabular-nums font-medium">
              {n} × {n} matrix = {quadSteps} operations ({Math.round(quadSteps / linearSteps)}× more work)
            </div>
          </div>

          <div className="text-xs text-[#292E2B] mt-3 pt-2.5 border-t border-[#344C43]/10">
            Doubling <span className="font-mono">n</span> multiplies total work by <span className="font-mono font-semibold text-[#C96F50]">4×</span>.
          </div>
        </div>
      </div>
    </div>
  );
};
