import React, { useState } from 'react';
import { BigOQuiz } from '../BigOQuiz';
import { SlideHeader } from '../SlideChrome';
import { SortingSimulationPanel } from '../SortingSimulationPanel';

export const Slide13MergeSort: React.FC = () => {
  const applications = [
    {
      title: 'External Disk & Database Sorting',
      detail: 'Sorts multi-gigabyte tables larger than RAM by streaming and merging sorted disk runs.',
    },
    {
      title: 'Stable Object Sorting (Timsort Foundation)',
      detail: 'Python and Java object sorts preserve original order of equal keys (e.g., sort by name then date).',
    },
    {
      title: 'Linked Lists & Distributed MapReduce',
      detail: 'Merges sorted partitions sequentially without requiring random-access indexing.',
    },
  ];

  return (
    <div className="h-full flex flex-col">
      <SlideHeader
        slideNumber={13}
        title="Merge Sort: Live Simulation & Applications"
        subtitle="Divide-and-conquer sorting with guaranteed O(n log n) performance"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 flex-1 items-stretch">
        <div className="lg:col-span-7">
          <SortingSimulationPanel algorithm="merge" highlightLabel="Midpoint" />
        </div>

        <div className="lg:col-span-5 bg-[#FCF8F1] border border-[#344C43]/15 rounded-xl p-5 flex flex-col justify-between gap-4">
          <div>
            <div className="font-mono text-xs font-semibold text-[#C96F50] mb-2">
              Complexity Profile
            </div>
            <div className="grid grid-cols-2 gap-2.5 text-xs">
              <div className="bg-[#F7F0E5] border border-[#344C43]/10 rounded-lg p-2.5">
                <div className="text-[#5C635E]">Best / Avg / Worst</div>
                <div className="font-mono text-sm font-bold text-[#344C43] mt-0.5">O(n log n) Always</div>
              </div>
              <div className="bg-[#F7F0E5] border border-[#344C43]/10 rounded-lg p-2.5">
                <div className="text-[#5C635E]">Extra Space</div>
                <div className="font-mono text-sm font-bold text-[#C96F50] mt-0.5">O(n) Buffer</div>
              </div>
              <div className="bg-[#F7F0E5] border border-[#344C43]/10 rounded-lg p-2.5">
                <div className="text-[#5C635E]">Paradigm</div>
                <div className="font-mono text-sm font-bold text-[#344C43] mt-0.5">Divide &amp; Merge</div>
              </div>
              <div className="bg-[#F7F0E5] border border-[#344C43]/10 rounded-lg p-2.5">
                <div className="text-[#5C635E]">Stability</div>
                <div className="font-mono text-sm font-bold text-[#344C43] mt-0.5">Stable</div>
              </div>
            </div>
          </div>

          <div className="space-y-2.5">
            <div className="font-mono text-xs font-semibold text-[#344C43]">
              Real-World Applications
            </div>
            {applications.map((app, i) => (
              <div key={i} className="bg-[#F7F0E5] border border-[#344C43]/10 rounded-lg px-3.5 py-2.5">
                <div className="text-xs sm:text-sm font-bold text-[#344C43]">{app.title}</div>
                <p className="text-xs text-[#292E2B] mt-0.5 leading-snug">{app.detail}</p>
              </div>
            ))}
          </div>

          <div className="text-xs text-[#5C635E] border-t border-[#344C43]/10 pt-2.5">
            Predictable runtime even on reversed input, trading O(n) memory for worst-case certainty.
          </div>
        </div>
      </div>
    </div>
  );
};

export const Slide14QuickSort: React.FC = () => {
  const applications = [
    {
      title: 'Standard C / C++ Libraries (Introsort)',
      detail: 'Powers high-throughput in-memory array sorting thanks to tight loops and CPU cache locality.',
    },
    {
      title: 'E-Commerce & Numerical Analytics',
      detail: 'Quickly sorts millions of prices, timestamps, or coordinates when stability is unnecessary.',
    },
    {
      title: 'Quickselect (Medians & Percentiles)',
      detail: 'Reuses Quick Sort’s pivot partitioning to find the k-th smallest item in O(n) average time.',
    },
  ];

  return (
    <div className="h-full flex flex-col">
      <SlideHeader
        slideNumber={14}
        title="Quick Sort: Live Simulation & Applications"
        subtitle="In-place pivot partitioning for fast average-case performance"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 flex-1 items-stretch">
        <div className="lg:col-span-7">
          <SortingSimulationPanel algorithm="quick" highlightLabel="Pivot" />
        </div>

        <div className="lg:col-span-5 bg-[#FCF8F1] border border-[#344C43]/15 rounded-xl p-5 flex flex-col justify-between gap-4">
          <div>
            <div className="font-mono text-xs font-semibold text-[#C96F50] mb-2">
              Complexity Profile
            </div>
            <div className="grid grid-cols-2 gap-2.5 text-xs">
              <div className="bg-[#F7F0E5] border border-[#344C43]/10 rounded-lg p-2.5">
                <div className="text-[#5C635E]">Best / Average</div>
                <div className="font-mono text-sm font-bold text-[#344C43] mt-0.5">O(n log n)</div>
              </div>
              <div className="bg-[#F7F0E5] border border-[#344C43]/10 rounded-lg p-2.5">
                <div className="text-[#5C635E]">Worst Case</div>
                <div className="font-mono text-sm font-bold text-[#C96F50] mt-0.5">O(n²) · Bad Pivot</div>
              </div>
              <div className="bg-[#F7F0E5] border border-[#344C43]/10 rounded-lg p-2.5">
                <div className="text-[#5C635E]">Extra Space</div>
                <div className="font-mono text-sm font-bold text-[#344C43] mt-0.5">O(log n) Stack</div>
              </div>
              <div className="bg-[#F7F0E5] border border-[#344C43]/10 rounded-lg p-2.5">
                <div className="text-[#5C635E]">Stability</div>
                <div className="font-mono text-sm font-bold text-[#C96F50] mt-0.5">Unstable</div>
              </div>
            </div>
          </div>

          <div className="space-y-2.5">
            <div className="font-mono text-xs font-semibold text-[#344C43]">
              Real-World Applications
            </div>
            {applications.map((app, i) => (
              <div key={i} className="bg-[#F7F0E5] border border-[#344C43]/10 rounded-lg px-3.5 py-2.5">
                <div className="text-xs sm:text-sm font-bold text-[#344C43]">{app.title}</div>
                <p className="text-xs text-[#292E2B] mt-0.5 leading-snug">{app.detail}</p>
              </div>
            ))}
          </div>

          <div className="text-xs text-[#5C635E] border-t border-[#344C43]/10 pt-2.5">
            Tip: Compare <strong className="text-[#344C43]">Random</strong> vs. <strong className="text-[#C96F50]">Reversed</strong> presets to see unbalanced pivot splits.
          </div>
        </div>
      </div>
    </div>
  );
};

interface SortComparisonRow {
  name: string;
  best: string;
  avg: string;
  worst: string;
  space: string;
  stable: string;
  avgOps1k: number;
  worstOps1k: number;
  bestUse: string;
}

const COMPARISON_ROWS: SortComparisonRow[] = [
  {
    name: 'Insertion Sort',
    best: 'O(n)',
    avg: 'O(n²)',
    worst: 'O(n²)',
    space: 'O(1)',
    stable: 'Yes',
    avgOps1k: 250000,
    worstOps1k: 500000,
    bestUse: 'Small arrays (n ≤ 32) or nearly sorted data',
  },
  {
    name: 'Selection Sort',
    best: 'O(n²)',
    avg: 'O(n²)',
    worst: 'O(n²)',
    space: 'O(1)',
    stable: 'No',
    avgOps1k: 500000,
    worstOps1k: 500000,
    bestUse: 'Flash/EEPROM where writes (swaps) are costly',
  },
  {
    name: 'Merge Sort',
    best: 'O(n log n)',
    avg: 'O(n log n)',
    worst: 'O(n log n)',
    space: 'O(n)',
    stable: 'Yes',
    avgOps1k: 10000,
    worstOps1k: 10000,
    bestUse: 'Guaranteed worst-case speed, stability, external disk',
  },
  {
    name: 'Quick Sort',
    best: 'O(n log n)',
    avg: 'O(n log n)',
    worst: 'O(n²)',
    space: 'O(log n)',
    stable: 'No',
    avgOps1k: 10000,
    worstOps1k: 500000,
    bestUse: 'Fastest general in-memory arrays (randomized pivot)',
  },
];

const SCENARIOS = [
  {
    id: 'general',
    label: 'Large Array in RAM',
    winner: 'Quick Sort',
    reason: 'Superior cache locality and O(log n) auxiliary space make Quick Sort fastest in practice when randomized pivots prevent O(n²).',
  },
  {
    id: 'guaranteed',
    label: 'Strict SLA / Stable Data',
    winner: 'Merge Sort',
    reason: 'Guarantees O(n log n) in every case and preserves equal-key order, making it ideal for databases and multi-key records.',
  },
  {
    id: 'small',
    label: 'Small or Nearly Sorted',
    winner: 'Insertion Sort',
    reason: 'Adaptive O(n) best case and zero recursion overhead beat O(n log n) algorithms on tiny or mostly ordered inputs.',
  },
  {
    id: 'writes',
    label: 'Minimize Memory Writes',
    winner: 'Selection Sort',
    reason: 'Executes at most n − 1 swaps regardless of input, protecting flash/EEPROM hardware despite O(n²) comparisons.',
  },
];

export const Slide15SortingComparison: React.FC = () => {
  const [viewTab, setViewTab] = useState<'verdict' | 'quiz'>('verdict');
  const [caseMode, setCaseMode] = useState<'average' | 'worst'>('average');
  const [scenarioId, setScenarioId] = useState<string>('general');

  const activeScenario = SCENARIOS.find((s) => s.id === scenarioId)!;

  const getBarPct = (ops: number) => {
    const logVal = Math.log10(ops); // ~4 to 5.7
    return Math.max(12, Math.min(100, Math.round(((logVal - 3) / 2.8) * 100)));
  };

  return (
    <div className="h-full flex flex-col justify-between gap-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="flex-1 min-w-[260px]">
          <SlideHeader
            slideNumber={15}
            title="Insertion, Selection, Merge, Quick: Which Is Better?"
            subtitle="Efficiency comparison, practical verdicts, and Big O knowledge check"
          />
        </div>

        <div className="flex items-center gap-1 bg-[#EFE5D4] p-1 rounded-lg mb-5 shrink-0">
          <button
            type="button"
            onClick={() => setViewTab('verdict')}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              viewTab === 'verdict'
                ? 'bg-[#344C43] text-[#F7F0E5]'
                : 'text-[#344C43] hover:bg-[#FCF8F1]'
            }`}
          >
            Efficiency Verdict
          </button>
          <button
            type="button"
            onClick={() => setViewTab('quiz')}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              viewTab === 'quiz'
                ? 'bg-[#C96F50] text-[#FCF8F1]'
                : 'text-[#344C43] hover:bg-[#FCF8F1]'
            }`}
          >
            Big O Quiz
          </button>
        </div>
      </div>

      {viewTab === 'quiz' ? (
        <div className="flex-1">
          <BigOQuiz />
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 flex-1 items-stretch">
          {/* Left: Full Comparison Matrix */}
          <div className="lg:col-span-8 bg-[#FCF8F1] border border-[#344C43]/15 rounded-xl p-5 flex flex-col justify-between">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div className="text-xs sm:text-sm font-semibold text-[#344C43]">
                Asymptotic &amp; Memory Comparison (n = 1,000)
              </div>
              <div className="flex items-center gap-1 bg-[#EFE5D4] p-1 rounded-lg">
                <button
                  type="button"
                  onClick={() => setCaseMode('average')}
                  className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                    caseMode === 'average'
                      ? 'bg-[#344C43] text-[#F7F0E5]'
                      : 'text-[#344C43] hover:bg-[#FCF8F1]'
                  }`}
                >
                  Average Case
                </button>
                <button
                  type="button"
                  onClick={() => setCaseMode('worst')}
                  className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                    caseMode === 'worst'
                      ? 'bg-[#C96F50] text-[#FCF8F1]'
                      : 'text-[#344C43] hover:bg-[#FCF8F1]'
                  }`}
                >
                  Worst Case
                </button>
              </div>
            </div>

            <div className="space-y-2.5 my-auto">
              <div className="grid grid-cols-12 text-[11px] font-semibold text-[#5C635E] border-b border-[#344C43]/15 pb-1.5 px-2">
                <div className="col-span-3">Algorithm</div>
                <div className="col-span-2">Best</div>
                <div className="col-span-2">Avg / Worst</div>
                <div className="col-span-2">Space · Stable</div>
                <div className="col-span-3">
                  {caseMode === 'average' ? 'Avg Ops' : 'Worst Ops'}
                </div>
              </div>

              {COMPARISON_ROWS.map((row) => {
                const ops = caseMode === 'average' ? row.avgOps1k : row.worstOps1k;
                const isSlow =
                  (caseMode === 'average' && row.avg === 'O(n²)') ||
                  (caseMode === 'worst' && row.worst === 'O(n²)');
                const isWinner = activeScenario.winner === row.name;

                return (
                  <div
                    key={row.name}
                    className={`grid grid-cols-12 items-center rounded-lg px-3 py-2.5 gap-2 border transition-colors ${
                      isWinner
                        ? 'bg-[#EFE5D4] border-[#C96F50]'
                        : 'bg-[#F7F0E5] border-[#344C43]/10'
                    }`}
                  >
                    <div className="col-span-3">
                      <div className="text-xs sm:text-sm font-bold text-[#344C43]">{row.name}</div>
                      <div className="text-[11px] text-[#5C635E] hidden xl:block truncate">
                        {row.bestUse}
                      </div>
                    </div>

                    <div className="col-span-2 font-mono text-xs font-semibold text-[#344C43]">
                      {row.best}
                    </div>

                    <div className="col-span-2 font-mono text-xs leading-tight">
                      <div className="font-semibold text-[#344C43]">{row.avg}</div>
                      <div className={row.worst === 'O(n²)' ? 'text-[#C96F50] font-semibold' : 'text-[#5C635E]'}>
                        {row.worst}
                      </div>
                    </div>

                    <div className="col-span-2 font-mono text-xs text-[#292E2B]">
                      <span>{row.space}</span>
                      <span className="text-[#5C635E]"> · {row.stable}</span>
                    </div>

                    <div className="col-span-3 flex items-center gap-2">
                      <div className="flex-1 h-2.5 bg-[#EFE5D4] rounded-sm overflow-hidden">
                        <div
                          className="h-full rounded-sm transition-all duration-200"
                          style={{
                            width: `${getBarPct(ops)}%`,
                            backgroundColor: isSlow ? '#C96F50' : '#344C43',
                          }}
                        />
                      </div>
                      <span className="font-mono text-[11px] font-semibold text-[#292E2B] tabular-nums w-14 text-right">
                        {ops >= 1000 ? `${ops / 1000}k` : ops}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-3 pt-2.5 border-t border-[#344C43]/10 text-xs text-[#5C635E]">
              At large <span className="font-mono text-[#344C43]">n</span>, <strong className="text-[#344C43]">Merge Sort</strong> and <strong className="text-[#344C43]">Quick Sort</strong> (<span className="font-mono">O(n log n)</span>) dramatically outperform quadratic sorts.
            </div>
          </div>

          {/* Right: Verdict & Scenario Recommender */}
          <div className="lg:col-span-4 bg-[#344C43] text-[#F7F0E5] rounded-xl p-5 flex flex-col justify-between gap-4">
            <div>
              <div className="font-mono text-xs text-[#E7A66A] mb-1.5">
                Efficiency Verdict
              </div>
              <h2 className="font-display text-xl font-bold text-[#FCF8F1] leading-snug mb-3">
                Choose the Right Sort for the Workload
              </h2>

              <div className="grid grid-cols-1 gap-2">
                {SCENARIOS.map((s) => {
                  const selected = s.id === scenarioId;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setScenarioId(s.id)}
                      className={`text-left px-3.5 py-2.5 rounded-lg border transition-colors cursor-pointer ${
                        selected
                          ? 'bg-[#FCF8F1] text-[#344C43] border-[#FCF8F1]'
                          : 'bg-[#293d35] text-[#F7F0E5] border-[#F7F0E5]/15 hover:border-[#E7A66A]'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs font-semibold">
                        <span>{s.label}</span>
                        <span className={`font-mono ${selected ? 'text-[#C96F50]' : 'text-[#E7A66A]'}`}>
                          {s.winner}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="bg-[#293d35] border border-[#F7F0E5]/15 rounded-lg p-4">
              <div className="font-mono text-xs text-[#E7A66A] mb-1">
                Best Choice: {activeScenario.winner}
              </div>
              <p className="text-xs sm:text-sm text-[#F7F0E5]/90 leading-relaxed">
                {activeScenario.reason}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
