import React, { useState } from 'react';
import { COURSE_INFO, PRESENTERS } from '../../data/presentationData';
import { SlideHeader } from '../SlideChrome';

export const Slide1Title: React.FC = () => {
  return (
    <div className="h-full flex flex-col justify-between gap-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch flex-1">
        {/* Left editorial typography */}
        <div className="lg:col-span-7 flex flex-col justify-between py-2">
          <div>
            <div className="text-xs sm:text-sm font-medium text-[#C96F50] tracking-wide mb-3">
              {COURSE_INFO.courseCode} · {COURSE_INFO.courseName}
            </div>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.95rem] font-bold text-[#344C43] leading-[1.08] tracking-tight mb-4">
              Understanding Algorithm Complexity in Software Systems
            </h1>
            <p className="text-base sm:text-lg text-[#5C635E] max-w-xl leading-relaxed">
              From asymptotic bounds to scalable production engineering — analyzing how input growth shapes speed, memory, and reliability.
            </p>
          </div>

          {/* Academic attribution & 5-member roster */}
          <div className="mt-6 pt-5 border-t border-[#344C43]/15 space-y-4">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-1 text-sm text-[#292E2B]">
              <div>
                <span className="text-[#5C635E]">Instructor: </span>
                <span className="font-semibold text-[#344C43]">{COURSE_INFO.instructor}</span>
              </div>
              <div className="text-[#5C635E]">·</div>
              <div className="font-mono text-xs text-[#5C635E]">{COURSE_INFO.totalDuration}</div>
            </div>

            <div>
              <div className="text-xs font-semibold text-[#5C635E] tracking-wide mb-2">
                Group Members & Presenter Order
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-5 gap-2.5 items-stretch">
                {PRESENTERS.map((p) => (
                  <div
                    key={p.id}
                    className="bg-[#FCF8F1] border border-[#344C43]/14 rounded-lg px-2.5 py-2 flex flex-col justify-between"
                  >
                    <div>
                      <div className="font-mono text-[10.5px] font-semibold text-[#C96F50] tabular-nums whitespace-nowrap">
                        P{p.id} · {p.studentId}
                      </div>
                      <div className="text-xs font-semibold text-[#344C43] leading-snug mt-0.5">
                        {p.name}
                      </div>
                    </div>
                    <div className="text-[11px] text-[#5C635E] mt-1.5">
                      Slides {(p.id - 1) * 3 + 1}–{p.id * 3}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right abstract algorithmic lattice & complexity vector visual */}
        <div className="lg:col-span-5 bg-[#FCF8F1] border border-[#344C43]/15 rounded-xl p-5 flex flex-col justify-between relative overflow-hidden">
          <div className="flex items-center justify-between text-xs text-[#5C635E] z-10">
            <span className="font-mono text-[#344C43] font-medium">f(n) ∈ Θ(n log n)</span>
            <span className="font-mono tabular-nums">15 Slides</span>
          </div>

          <svg
            viewBox="0 0 420 380"
            className="w-full h-auto max-h-[340px] my-auto"
            role="img"
            aria-label="Abstract algorithmic binary tree and complexity growth curve illustration"
          >
            {/* Coordinate hairline grid */}
            <g stroke="#344C43" strokeOpacity="0.1" strokeWidth="1">
              {[60, 120, 180, 240, 300].map((y) => (
                <line key={`h-${y}`} x1="30" y1={y} x2="390" y2={y} />
              ))}
              {[90, 150, 210, 270, 330].map((x) => (
                <line key={`v-${x}`} x1={x} y1="30" x2={x} y2="340" />
              ))}
            </g>

            {/* Concentric decision rings */}
            <circle cx="210" cy="185" r="132" fill="none" stroke="#A9B59A" strokeWidth="1.2" strokeDasharray="5 5" />
            <circle cx="210" cy="185" r="88" fill="none" stroke="#E7A66A" strokeWidth="1.2" strokeOpacity="0.7" />

            {/* Growth curves passing through lattice */}
            <path
              d="M 42 318 C 120 315, 220 265, 368 58"
              fill="none"
              stroke="#C96F50"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            <path
              d="M 42 318 C 145 270, 245 225, 376 165"
              fill="none"
              stroke="#344C43"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <path
              d="M 42 318 C 130 245, 230 232, 376 226"
              fill="none"
              stroke="#A9B59A"
              strokeWidth="2"
              strokeLinecap="round"
            />

            {/* Divide-and-conquer binary tree overlay */}
            <g stroke="#344C43" strokeWidth="1.6" strokeOpacity="0.85">
              <line x1="210" y1="78" x2="132" y2="148" />
              <line x1="210" y1="78" x2="288" y2="148" />
              <line x1="132" y1="148" x2="92" y2="218" />
              <line x1="132" y1="148" x2="172" y2="218" />
              <line x1="288" y1="148" x2="248" y2="218" />
              <line x1="288" y1="148" x2="328" y2="218" />
            </g>

            {/* Tree & intersection nodes */}
            <circle cx="210" cy="78" r="11" fill="#C96F50" />
            <circle cx="210" cy="78" r="4" fill="#FCF8F1" />

            <circle cx="132" cy="148" r="9" fill="#344C43" />
            <circle cx="288" cy="148" r="9" fill="#E7A66A" />

            <circle cx="92" cy="218" r="7" fill="#A9B59A" stroke="#344C43" strokeWidth="1.5" />
            <circle cx="172" cy="218" r="7" fill="#FCF8F1" stroke="#344C43" strokeWidth="1.8" />
            <circle cx="248" cy="218" r="7" fill="#FCF8F1" stroke="#344C43" strokeWidth="1.8" />
            <circle cx="328" cy="218" r="7" fill="#C96F50" />

            {/* Subtle mathematical markers */}
            <g className="font-mono" fontSize="11" fill="#344C43">
              <text x="342" y="54" fill="#C96F50" fontWeight="600">O(n²)</text>
              <text x="336" y="156" fill="#344C43" fontWeight="600">O(n log n)</text>
              <text x="336" y="244" fill="#5C635E" fontWeight="600">O(log n)</text>
              <text x="197" y="56" fill="#344C43" fontWeight="600">n</text>
              <text x="108" y="142" fill="#5C635E">n/2</text>
              <text x="298" y="142" fill="#5C635E">n/2</text>
            </g>
          </svg>

          <div className="flex items-center justify-between text-xs text-[#5C635E] border-t border-[#344C43]/10 pt-3">
            <span>Warm Tech Editorial Deck</span>
            <span className="font-mono text-[#344C43]">Slide 01 / 15</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export const Slide2SoftwareProblem: React.FC = () => {
  const [scale, setScale] = useState<'100' | '1000' | '10000'>('10000');

  const scenarios = {
    '100': {
      nLabel: '100 records',
      fastSteps: 7,
      fastTime: '2 ms',
      fastStatus: 'Instant',
      slowSteps: 10000,
      slowTime: '18 ms',
      slowStatus: 'Feels fast',
      fastBar: 8,
      slowBar: 16,
    },
    '1000': {
      nLabel: '1,000 records',
      fastSteps: 10,
      fastTime: '4 ms',
      fastStatus: 'Instant',
      slowSteps: 1000000,
      slowTime: '420 ms',
      slowStatus: 'Noticeable lag',
      fastBar: 12,
      slowBar: 48,
    },
    '10000': {
      nLabel: '10,000 records',
      fastSteps: 14,
      fastTime: '11 ms',
      fastStatus: 'Responsive',
      slowSteps: 100000000,
      slowTime: '8,400 ms',
      slowStatus: 'UI freezes / Timeout',
      fastBar: 16,
      slowBar: 100,
    },
  }[scale];

  return (
    <div className="h-full flex flex-col">
      <SlideHeader
        slideNumber={2}
        title="A Software Problem: Fast vs. Slow Under Growth"
        subtitle="Why identical hardware delivers opposite user experiences"
      />

      <div className="flex flex-wrap items-center justify-between gap-4 mb-5 bg-[#FCF8F1] border border-[#344C43]/15 rounded-xl px-5 py-3.5">
        <p className="text-base sm:text-lg font-medium text-[#344C43]">
          “Why does one application respond in milliseconds while another stalls as data grows?”
        </p>

        <div className="flex items-center gap-1.5 bg-[#EFE5D4] p-1 rounded-lg">
          {(['100', '1000', '10000'] as const).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setScale(key)}
              className={`px-3 py-1.5 rounded-md text-xs font-mono font-medium transition-colors cursor-pointer whitespace-nowrap ${
                scale === key
                  ? 'bg-[#344C43] text-[#F7F0E5]'
                  : 'text-[#344C43] hover:bg-[#FCF8F1]'
              }`}
            >
              n = {Number(key).toLocaleString()}
            </button>
          ))}
        </div>
      </div>

      {/* Side-by-side visual experience comparison */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 flex-1 items-stretch">
        {/* Fast App */}
        <div className="bg-[#FCF8F1] border border-[#344C43]/20 rounded-xl p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold tracking-wide text-[#344C43]">
                Application A · Indexed Search O(log n)
              </span>
              <span className="font-mono text-xs font-semibold text-[#344C43] tabular-nums">
                {scenarios.fastStatus}
              </span>
            </div>

            {/* Pipeline SVG */}
            <svg viewBox="0 0 380 130" className="w-full h-32 my-2" aria-label="Fast indexed pipeline diagram">
              <rect x="10" y="34" width="76" height="54" rx="8" fill="#EFE5D4" stroke="#344C43" strokeWidth="1.5" />
              <text x="48" y="58" textAnchor="middle" fontSize="11" fill="#344C43" fontWeight="600">Query</text>
              <text x="48" y="74" textAnchor="middle" fontSize="10" fill="#5C635E" className="font-mono">n={scale}</text>

              <line x1="86" y1="61" x2="136" y2="61" stroke="#344C43" strokeWidth="2" />
              <polygon points="134,56 144,61 134,66" fill="#344C43" />

              <rect x="146" y="22" width="96" height="78" rx="8" fill="#A9B59A" fillOpacity="0.28" stroke="#344C43" strokeWidth="1.5" />
              <text x="194" y="48" textAnchor="middle" fontSize="11" fill="#344C43" fontWeight="600">Halving Tree</text>
              <circle cx="194" cy="65" r="4" fill="#344C43" />
              <circle cx="176" cy="82" r="3.5" fill="#344C43" />
              <circle cx="212" cy="82" r="3.5" fill="#A9B59A" />
              <line x1="194" y1="65" x2="176" y2="82" stroke="#344C43" strokeWidth="1.4" />
              <line x1="194" y1="65" x2="212" y2="82" stroke="#344C43" strokeWidth="1.4" />

              <line x1="242" y1="61" x2="288" y2="61" stroke="#344C43" strokeWidth="2" />
              <polygon points="286,56 296,61 286,66" fill="#344C43" />

              <rect x="298" y="34" width="72" height="54" rx="8" fill="#344C43" />
              <text x="334" y="59" textAnchor="middle" fontSize="12" fill="#F7F0E5" fontWeight="700" className="font-mono">
                {scenarios.fastTime}
              </text>
              <text x="334" y="75" textAnchor="middle" fontSize="9.5" fill="#E7A66A">Smooth</text>
            </svg>
          </div>

          <div className="space-y-3 pt-3 border-t border-[#344C43]/10">
            <div className="flex justify-between text-xs text-[#5C635E]">
              <span>Operations for {scenarios.nLabel}</span>
              <span className="font-mono font-semibold text-[#344C43] tabular-nums">
                ~{scenarios.fastSteps.toLocaleString()} steps
              </span>
            </div>
            <div className="h-3 w-full bg-[#EFE5D4] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#344C43] transition-all duration-200"
                style={{ width: `${scenarios.fastBar}%` }}
              />
            </div>
            <p className="text-sm text-[#292E2B]">
              Each step eliminates half of the remaining data, keeping latency flat even as traffic surges.
            </p>
          </div>
        </div>

        {/* Slow App */}
        <div className="bg-[#FCF8F1] border border-[#C96F50]/40 rounded-xl p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold tracking-wide text-[#C96F50]">
                Application B · Nested Scan O(n²)
              </span>
              <span className="font-mono text-xs font-semibold text-[#C96F50] tabular-nums">
                {scenarios.slowStatus}
              </span>
            </div>

            {/* Bottleneck Pipeline SVG */}
            <svg viewBox="0 0 380 130" className="w-full h-32 my-2" aria-label="Slow nested loop bottleneck diagram">
              <rect x="10" y="34" width="76" height="54" rx="8" fill="#EFE5D4" stroke="#C96F50" strokeWidth="1.5" />
              <text x="48" y="58" textAnchor="middle" fontSize="11" fill="#292E2B" fontWeight="600">Query</text>
              <text x="48" y="74" textAnchor="middle" fontSize="10" fill="#C96F50" className="font-mono">n={scale}</text>

              {/* Queued backlog bars */}
              <g fill="#E7A66A">
                <rect x="96" y="42" width="6" height="38" rx="2" />
                <rect x="106" y="42" width="6" height="38" rx="2" />
                <rect x="116" y="42" width="6" height="38" rx="2" />
                <rect x="126" y="42" width="6" height="38" rx="2" fill="#C96F50" />
              </g>

              <rect x="144" y="22" width="102" height="78" rx="8" fill="#C96F50" fillOpacity="0.14" stroke="#C96F50" strokeWidth="1.5" />
              <text x="195" y="45" textAnchor="middle" fontSize="11" fill="#C96F50" fontWeight="600">n × n Checks</text>
              {/* Nested grid inside box */}
              <g stroke="#C96F50" strokeOpacity="0.6" strokeWidth="1">
                {[56, 66, 76, 86].map((y) => (
                  <line key={`ry-${y}`} x1="162" y1={y} x2="228" y2={y} />
                ))}
                {[172, 188, 204, 220].map((x) => (
                  <line key={`cx-${x}`} x1={x} y1="53" x2={x} y2="90" />
                ))}
              </g>

              <line x1="246" y1="61" x2="288" y2="61" stroke="#C96F50" strokeWidth="2" strokeDasharray="4 3" />
              <polygon points="286,56 296,61 286,66" fill="#C96F50" />

              <rect x="298" y="34" width="72" height="54" rx="8" fill="#C96F50" />
              <text x="334" y="59" textAnchor="middle" fontSize="11.5" fill="#FCF8F1" fontWeight="700" className="font-mono">
                {scenarios.slowTime}
              </text>
              <text x="334" y="75" textAnchor="middle" fontSize="9.5" fill="#F7F0E5">Blocked</text>
            </svg>
          </div>

          <div className="space-y-3 pt-3 border-t border-[#344C43]/10">
            <div className="flex justify-between text-xs text-[#5C635E]">
              <span>Operations for {scenarios.nLabel}</span>
              <span className="font-mono font-semibold text-[#C96F50] tabular-nums">
                {scenarios.slowSteps.toLocaleString()} steps
              </span>
            </div>
            <div className="h-3 w-full bg-[#EFE5D4] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#C96F50] transition-all duration-200"
                style={{ width: `${scenarios.slowBar}%` }}
              />
            </div>
            <p className="text-sm text-[#292E2B]">
              Comparing every item against every other item multiplies work quadratically and creates severe server queues.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export const Slide3WhyItMatters: React.FC = () => {
  const pillars = [
    {
      index: '01',
      title: 'Execution Speed',
      metric: 'ms vs. min',
      summary: 'Determines how quickly user actions complete on real workloads.',
      accent: '#C96F50',
      visual: (
        <svg viewBox="0 0 180 86" className="w-full h-24" aria-hidden="true">
          <path d="M 30 70 A 60 60 0 0 1 150 70" fill="none" stroke="#EFE5D4" strokeWidth="10" strokeLinecap="round" />
          <path d="M 30 70 A 60 60 0 0 1 132 32" fill="none" stroke="#344C43" strokeWidth="10" strokeLinecap="round" />
          <line x1="90" y1="70" x2="128" y2="38" stroke="#C96F50" strokeWidth="3" strokeLinecap="round" />
          <circle cx="90" cy="70" r="5" fill="#344C43" />
          <text x="90" y="54" textAnchor="middle" fontSize="10" fill="#5C635E" className="font-mono">LOW LATENCY</text>
        </svg>
      ),
    },
    {
      index: '02',
      title: 'Memory Usage',
      metric: 'RAM Footprint',
      summary: 'Prevents out-of-memory crashes and reduces cloud infrastructure cost.',
      accent: '#344C43',
      visual: (
        <svg viewBox="0 0 180 86" className="w-full h-24" aria-hidden="true">
          <rect x="24" y="18" width="132" height="50" rx="6" fill="#EFE5D4" stroke="#344C43" strokeWidth="1.5" />
          <rect x="32" y="26" width="24" height="34" rx="3" fill="#344C43" />
          <rect x="61" y="26" width="24" height="34" rx="3" fill="#A9B59A" />
          <rect x="90" y="26" width="24" height="34" rx="3" fill="#E7A66A" />
          <rect x="119" y="26" width="29" height="34" rx="3" fill="#FCF8F1" stroke="#344C43" strokeDasharray="3 2" />
        </svg>
      ),
    },
    {
      index: '03',
      title: 'Scalability',
      metric: '10× → 1,000× Load',
      summary: 'Keeps software stable as users, records, and concurrent requests multiply.',
      accent: '#E7A66A',
      visual: (
        <svg viewBox="0 0 180 86" className="w-full h-24" aria-hidden="true">
          <rect x="24" y="52" width="22" height="22" rx="3" fill="#A9B59A" />
          <rect x="56" y="40" width="22" height="34" rx="3" fill="#A9B59A" />
          <rect x="88" y="28" width="22" height="46" rx="3" fill="#E7A66A" />
          <rect x="120" y="14" width="22" height="60" rx="3" fill="#344C43" />
          <path d="M 35 46 L 67 34 L 99 22 L 131 10" fill="none" stroke="#C96F50" strokeWidth="2" />
        </svg>
      ),
    },
    {
      index: '04',
      title: 'Software Performance',
      metric: 'Reliability & UX',
      summary: 'Powers smooth interfaces, predictable SLAs, and battery efficiency on devices.',
      accent: '#A9B59A',
      visual: (
        <svg viewBox="0 0 180 86" className="w-full h-24" aria-hidden="true">
          <polyline
            points="18,54 44,54 58,28 74,64 90,22 106,56 122,42 138,48 162,48"
            fill="none"
            stroke="#344C43"
            strokeWidth="2.5"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          <circle cx="90" cy="22" r="4.5" fill="#C96F50" />
          <line x1="18" y1="72" x2="162" y2="72" stroke="#344C43" strokeOpacity="0.2" strokeWidth="1" />
        </svg>
      ),
    },
  ];

  return (
    <div className="h-full flex flex-col">
      <SlideHeader
        slideNumber={3}
        title="Why Algorithm Complexity Matters"
        subtitle="Four engineering pillars governed by asymptotic efficiency"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 flex-1 items-stretch">
        {pillars.map((item) => (
          <div
            key={item.index}
            className="bg-[#FCF8F1] border border-[#344C43]/15 rounded-xl p-5 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between text-xs mb-3">
                <span className="font-mono font-semibold text-[#C96F50]">{item.index}.</span>
                <span className="font-mono text-[#5C635E]">{item.metric}</span>
              </div>

              <div className="bg-[#F7F0E5] border border-[#344C43]/10 rounded-lg p-3 mb-4">
                {item.visual}
              </div>

              <h2 className="font-display text-xl font-bold text-[#344C43] mb-2">
                {item.title}
              </h2>
            </div>

            <p className="text-sm text-[#292E2B] leading-relaxed">
              {item.summary}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-5 pt-3.5 border-t border-[#344C43]/15 flex flex-wrap items-center justify-between gap-2 text-sm text-[#5C635E]">
        <span>Key Principle: Hardware upgrades scale linearly; good algorithms scale exponentially better.</span>
        <span className="font-mono text-xs text-[#344C43]">End of Presenter 1</span>
      </div>
    </div>
  );
};
