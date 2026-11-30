import React, { useState } from 'react';
import { Play, RotateCcw, StepForward } from 'lucide-react';
import { SlideHeader } from '../SlideChrome';
import { SortingSimulationPanel } from '../SortingSimulationPanel';

const SORTED_DATA = [4, 9, 14, 19, 23, 28, 34, 41, 47, 53, 61, 68, 74, 82, 91];

export const Slide10SearchingData: React.FC = () => {
  const [target, setTarget] = useState<number>(68);
  const [step, setStep] = useState<number>(0);

  // Precompute steps for Linear Search and Binary Search
  const linearVisited: number[] = [];
  let linearFoundIdx = -1;
  for (let i = 0; i < SORTED_DATA.length; i++) {
    linearVisited.push(i);
    if (SORTED_DATA[i] === target) {
      linearFoundIdx = i;
      break;
    }
  }

  interface BinStep {
    low: number;
    high: number;
    mid: number;
    found: boolean;
  }
  const binarySteps: BinStep[] = [];
  let lo = 0;
  let hi = SORTED_DATA.length - 1;
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    const found = SORTED_DATA[mid] === target;
    binarySteps.push({ low: lo, high: hi, mid, found });
    if (found) break;
    if (SORTED_DATA[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }

  const maxSteps = Math.max(linearVisited.length, binarySteps.length);
  const currentLinearCount = Math.min(step, linearVisited.length);
  const currentBinaryCount = Math.min(step, binarySteps.length);

  const activeBinStep = currentBinaryCount > 0 ? binarySteps[currentBinaryCount - 1] : null;
  const activeLinIdx = currentLinearCount > 0 ? linearVisited[currentLinearCount - 1] : -1;

  const linearDone = currentLinearCount === linearVisited.length && step > 0;
  const binaryDone = currentBinaryCount === binarySteps.length && step > 0;

  return (
    <div className="h-full flex flex-col">
      <SlideHeader
        slideNumber={10}
        title="Searching for Data: Linear vs. Binary Search"
        subtitle="Comparing sequential scanning O(n) against sorted half-interval search O(log n)"
      />

      {/* Interactive Controls */}
      <div className="bg-[#FCF8F1] border border-[#344C43]/15 rounded-xl px-5 py-3 mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-[#5C635E]">Target Value:</span>
          {[14, 41, 68, 82, 99].map((val) => (
            <button
              key={val}
              type="button"
              onClick={() => {
                setTarget(val);
                setStep(0);
              }}
              className={`px-2.5 py-1 rounded-md font-mono text-xs font-semibold transition-colors cursor-pointer ${
                target === val
                  ? 'bg-[#344C43] text-[#F7F0E5]'
                  : 'bg-[#EFE5D4] text-[#344C43] hover:bg-[#E7A66A]/35'
              }`}
            >
              {val === 99 ? '99 (Missing)' : val}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setStep((s) => Math.min(maxSteps, s + 1))}
            disabled={step >= maxSteps}
            className="px-3 py-1.5 rounded-lg bg-[#C96F50] text-[#FCF8F1] hover:bg-[#b55e40] disabled:opacity-40 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
          >
            <StepForward className="w-3.5 h-3.5" />
            Step ({step}/{maxSteps})
          </button>
          <button
            type="button"
            onClick={() => setStep(maxSteps)}
            className="px-3 py-1.5 rounded-lg bg-[#344C43] text-[#F7F0E5] hover:bg-[#293d35] text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
          >
            <Play className="w-3.5 h-3.5" />
            Finish Both
          </button>
          <button
            type="button"
            onClick={() => setStep(0)}
            className="px-2.5 py-1.5 rounded-lg border border-[#344C43]/20 text-[#344C43] hover:bg-[#EFE5D4] text-xs font-medium flex items-center gap-1 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>
      </div>

      {/* Stacked Comparison Panels */}
      <div className="space-y-4 flex-1 flex flex-col justify-between">
        {/* Linear Search */}
        <div className="bg-[#FCF8F1] border border-[#344C43]/15 rounded-xl p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <div>
              <span className="font-display text-lg font-bold text-[#344C43]">Linear Search</span>
              <span className="font-mono text-xs text-[#C96F50] font-semibold ml-3">O(n)</span>
              <span className="text-xs text-[#5C635E] ml-3">· Works on sorted or unsorted data</span>
            </div>
            <div className="font-mono text-xs font-semibold text-[#344C43] tabular-nums">
              Comparisons: {currentLinearCount}
              {linearDone && (
                <span className="ml-2 text-[#C96F50]">
                  {linearFoundIdx >= 0 ? `Found at index ${linearFoundIdx}` : 'Not found'}
                </span>
              )}
            </div>
          </div>

          <div className="grid grid-cols-15 gap-1.5">
            {SORTED_DATA.map((val, idx) => {
              const visited = linearVisited.slice(0, currentLinearCount).includes(idx);
              const isCurrent = idx === activeLinIdx;
              const isFound = isCurrent && val === target;
              return (
                <div
                  key={idx}
                  className={`py-2.5 rounded-md border text-center font-mono text-xs sm:text-sm font-semibold tabular-nums transition-colors ${
                    isFound
                      ? 'bg-[#344C43] text-[#F7F0E5] border-[#344C43]'
                      : isCurrent
                      ? 'bg-[#C96F50] text-[#FCF8F1] border-[#C96F50]'
                      : visited
                      ? 'bg-[#EFE5D4] text-[#5C635E] border-[#344C43]/15'
                      : 'bg-[#F7F0E5] text-[#292E2B] border-[#344C43]/15'
                  }`}
                >
                  {val}
                </div>
              );
            })}
          </div>
        </div>

        {/* Binary Search */}
        <div className="bg-[#FCF8F1] border border-[#344C43]/25 rounded-xl p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <div>
              <span className="font-display text-lg font-bold text-[#344C43]">Binary Search</span>
              <span className="font-mono text-xs text-[#344C43] font-semibold ml-3">O(log n)</span>
              <span className="text-xs font-semibold text-[#C96F50] ml-3">
                · Mandatory Requirement: Sorted Input Array
              </span>
            </div>
            <div className="font-mono text-xs font-semibold text-[#344C43] tabular-nums">
              Comparisons: {currentBinaryCount}
              {binaryDone && (
                <span className="ml-2 text-[#344C43]">
                  {activeBinStep?.found ? `Found at index ${activeBinStep.mid}` : 'Not found'}
                </span>
              )}
            </div>
          </div>

          <div className="grid grid-cols-15 gap-1.5">
            {SORTED_DATA.map((val, idx) => {
              const inRange = activeBinStep ? idx >= activeBinStep.low && idx <= activeBinStep.high : true;
              const isMid = activeBinStep ? idx === activeBinStep.mid : false;
              const isFound = isMid && activeBinStep?.found;
              return (
                <div key={idx} className="flex flex-col items-center gap-1">
                  <div
                    className={`w-full py-2.5 rounded-md border text-center font-mono text-xs sm:text-sm font-semibold tabular-nums transition-colors ${
                      isFound
                        ? 'bg-[#344C43] text-[#F7F0E5] border-[#344C43]'
                        : isMid
                        ? 'bg-[#E7A66A] text-[#292E2B] border-[#C96F50]'
                        : inRange
                        ? 'bg-[#F7F0E5] text-[#292E2B] border-[#344C43]/25'
                        : 'bg-[#EFE5D4]/45 text-[#5C635E]/40 border-[#344C43]/10'
                    }`}
                  >
                    {val}
                  </div>
                  <span className="font-mono text-[10px] text-[#5C635E] h-3">
                    {activeBinStep && idx === activeBinStep.mid
                      ? 'mid'
                      : activeBinStep && idx === activeBinStep.low
                      ? 'lo'
                      : activeBinStep && idx === activeBinStep.high
                      ? 'hi'
                      : ''}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-[#EFE5D4] border border-[#344C43]/15 rounded-lg px-4 py-2.5 text-xs sm:text-sm text-[#292E2B] flex flex-wrap items-center justify-between gap-2">
          <span>
            <strong className="text-[#344C43]">Key Condition:</strong> Binary Search eliminates half the elements per comparison, but only works correctly when data is <strong>already sorted</strong>.
          </span>
          <span className="font-mono text-xs text-[#344C43] tabular-nums">
            1M items → Linear: 1,000,000 vs Binary: ≤ 20 checks
          </span>
        </div>
      </div>
    </div>
  );
};

export const Slide11InsertionSort: React.FC = () => {
  const applications = [
    {
      title: 'Hybrid Library Sorts (Timsort / Introsort)',
      detail: 'Python and Java switch to Insertion Sort for small sub-arrays (n ≤ 32) due to minimal overhead.',
    },
    {
      title: 'Streaming & Nearly Sorted Feeds',
      detail: 'Inserts new records into an already-ordered list in near-linear O(n) time.',
    },
    {
      title: 'Embedded & Card-Hand Ordering',
      detail: 'Requires only O(1) extra memory, ideal for tiny microcontroller buffers.',
    },
  ];

  return (
    <div className="h-full flex flex-col">
      <SlideHeader
        slideNumber={11}
        title="Insertion Sort: Live Simulation & Applications"
        subtitle="Builds a sorted prefix one element at a time by shifting larger items right"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 flex-1 items-stretch">
        <div className="lg:col-span-7">
          <SortingSimulationPanel algorithm="insertion" highlightLabel="Key" />
        </div>

        <div className="lg:col-span-5 bg-[#FCF8F1] border border-[#344C43]/15 rounded-xl p-5 flex flex-col justify-between gap-4">
          <div>
            <div className="font-mono text-xs font-semibold text-[#C96F50] mb-2">
              Complexity Profile
            </div>
            <div className="grid grid-cols-2 gap-2.5 text-xs">
              <div className="bg-[#F7F0E5] border border-[#344C43]/10 rounded-lg p-2.5">
                <div className="text-[#5C635E]">Best Case</div>
                <div className="font-mono text-sm font-bold text-[#344C43] mt-0.5">O(n) · Sorted</div>
              </div>
              <div className="bg-[#F7F0E5] border border-[#344C43]/10 rounded-lg p-2.5">
                <div className="text-[#5C635E]">Average / Worst</div>
                <div className="font-mono text-sm font-bold text-[#C96F50] mt-0.5">O(n²)</div>
              </div>
              <div className="bg-[#F7F0E5] border border-[#344C43]/10 rounded-lg p-2.5">
                <div className="text-[#5C635E]">Extra Space</div>
                <div className="font-mono text-sm font-bold text-[#344C43] mt-0.5">O(1) In-place</div>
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
            Tip: Switch preset to <strong className="text-[#344C43]">Nearly Sorted</strong> to see Insertion Sort’s adaptive O(n) speed.
          </div>
        </div>
      </div>
    </div>
  );
};

export const Slide12SelectionSort: React.FC = () => {
  const applications = [
    {
      title: 'Write-Limited Flash & EEPROM Memory',
      detail: 'Performs at most n − 1 swaps, reducing hardware wear when memory writes are expensive.',
    },
    {
      title: 'Constrained IoT Firmware Buffers',
      detail: 'Predictable O(1) auxiliary space with no recursion stack or dynamic allocation.',
    },
    {
      title: 'Top-K Partial Selection',
      detail: 'Easily stopped after k passes to extract only the smallest k items from a list.',
    },
  ];

  return (
    <div className="h-full flex flex-col">
      <SlideHeader
        slideNumber={12}
        title="Selection Sort: Live Simulation & Applications"
        subtitle="Repeatedly scans the unsorted tail to select the minimum and swap it into place"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 flex-1 items-stretch">
        <div className="lg:col-span-7">
          <SortingSimulationPanel algorithm="selection" highlightLabel="Current Min" />
        </div>

        <div className="lg:col-span-5 bg-[#FCF8F1] border border-[#344C43]/15 rounded-xl p-5 flex flex-col justify-between gap-4">
          <div>
            <div className="font-mono text-xs font-semibold text-[#C96F50] mb-2">
              Complexity Profile
            </div>
            <div className="grid grid-cols-2 gap-2.5 text-xs">
              <div className="bg-[#F7F0E5] border border-[#344C43]/10 rounded-lg p-2.5">
                <div className="text-[#5C635E]">Best / Avg / Worst</div>
                <div className="font-mono text-sm font-bold text-[#C96F50] mt-0.5">O(n²) Always</div>
              </div>
              <div className="bg-[#F7F0E5] border border-[#344C43]/10 rounded-lg p-2.5">
                <div className="text-[#5C635E]">Total Swaps</div>
                <div className="font-mono text-sm font-bold text-[#344C43] mt-0.5">≤ n − 1 (O(n))</div>
              </div>
              <div className="bg-[#F7F0E5] border border-[#344C43]/10 rounded-lg p-2.5">
                <div className="text-[#5C635E]">Extra Space</div>
                <div className="font-mono text-sm font-bold text-[#344C43] mt-0.5">O(1) In-place</div>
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

          <div className="flex items-center justify-between text-xs text-[#5C635E] border-t border-[#344C43]/10 pt-2.5">
            <span>Scans every remaining item regardless of order.</span>
            <span className="font-mono text-[#344C43] shrink-0">End of Presenter 4</span>
          </div>
        </div>
      </div>
    </div>
  );
};
