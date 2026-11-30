import React, { useEffect, useMemo, useState } from 'react';
import { Pause, Play, RotateCcw, StepBack, StepForward } from 'lucide-react';

export type SortAlgorithmType = 'insertion' | 'selection' | 'merge' | 'quick';
export type DatasetPreset = 'random' | 'nearly' | 'reversed';

export interface SortingFrame {
  array: number[];
  activeIndices: number[];
  highlightIndices: number[]; // key / min / pivot
  sortedIndices: number[];
  comparisons: number;
  writes: number;
  message: string;
}

const PRESETS: Record<DatasetPreset, { label: string; data: number[] }> = {
  random: { label: 'Random', data: [38, 19, 47, 12, 31, 8, 42, 24] },
  nearly: { label: 'Nearly Sorted', data: [8, 14, 19, 31, 24, 38, 42, 47] },
  reversed: { label: 'Reversed', data: [47, 42, 38, 31, 24, 19, 14, 8] },
};

function generateInsertionFrames(input: number[]): SortingFrame[] {
  const arr = [...input];
  const n = arr.length;
  const frames: SortingFrame[] = [
    {
      array: [...arr],
      activeIndices: [],
      highlightIndices: [0],
      sortedIndices: [0],
      comparisons: 0,
      writes: 0,
      message: `Start: index 0 (${arr[0]}) forms an initial sorted prefix of length 1.`,
    },
  ];

  let comparisons = 0;
  let writes = 0;

  for (let i = 1; i < n; i++) {
    const key = arr[i];
    let j = i - 1;

    frames.push({
      array: [...arr],
      activeIndices: [],
      highlightIndices: [i],
      sortedIndices: Array.from({ length: i }, (_, k) => k),
      comparisons,
      writes,
      message: `Pick key ${key} at index ${i} to insert into sorted prefix [0..${i - 1}].`,
    });

    while (j >= 0) {
      comparisons++;
      if (arr[j] > key) {
        arr[j + 1] = arr[j];
        writes++;
        frames.push({
          array: [...arr],
          activeIndices: [j, j + 1],
          highlightIndices: [j],
          sortedIndices: Array.from({ length: i + 1 }, (_, k) => k).filter((k) => k !== j),
          comparisons,
          writes,
          message: `${arr[j]} > ${key}: shift ${arr[j]} right to index ${j + 1}.`,
        });
        j--;
      } else {
        frames.push({
          array: [...arr],
          activeIndices: [j],
          highlightIndices: [j + 1],
          sortedIndices: Array.from({ length: i + 1 }, (_, k) => k),
          comparisons,
          writes,
          message: `${arr[j]} ≤ ${key}: stop shifting; insert ${key} at index ${j + 1}.`,
        });
        break;
      }
    }

    arr[j + 1] = key;
    if (j < 0) {
      writes++;
      frames.push({
        array: [...arr],
        activeIndices: [],
        highlightIndices: [0],
        sortedIndices: Array.from({ length: i + 1 }, (_, k) => k),
        comparisons,
        writes,
        message: `Reached front of array; placed key ${key} at index 0.`,
      });
    } else {
      writes++;
    }
  }

  frames.push({
    array: [...arr],
    activeIndices: [],
    highlightIndices: [],
    sortedIndices: Array.from({ length: n }, (_, k) => k),
    comparisons,
    writes,
    message: `Completed Insertion Sort in ${comparisons} comparisons and ${writes} writes.`,
  });

  return frames;
}

function generateSelectionFrames(input: number[]): SortingFrame[] {
  const arr = [...input];
  const n = arr.length;
  const frames: SortingFrame[] = [
    {
      array: [...arr],
      activeIndices: [],
      highlightIndices: [],
      sortedIndices: [],
      comparisons: 0,
      writes: 0,
      message: 'Start: scan the unsorted array to select the smallest element for index 0.',
    },
  ];

  let comparisons = 0;
  let writes = 0;

  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    const sorted = Array.from({ length: i }, (_, k) => k);

    frames.push({
      array: [...arr],
      activeIndices: [],
      highlightIndices: [minIdx],
      sortedIndices: sorted,
      comparisons,
      writes,
      message: `Pass ${i + 1}: assume minimum is ${arr[minIdx]} at index ${minIdx}.`,
    });

    for (let j = i + 1; j < n; j++) {
      comparisons++;
      const foundNewMin = arr[j] < arr[minIdx];
      if (foundNewMin) {
        minIdx = j;
      }
      frames.push({
        array: [...arr],
        activeIndices: [j],
        highlightIndices: [minIdx],
        sortedIndices: sorted,
        comparisons,
        writes,
        message: foundNewMin
          ? `Found smaller value ${arr[j]} at index ${j} → new minimum.`
          : `Compare ${arr[j]} with current minimum ${arr[minIdx]}.`,
      });
    }

    if (minIdx !== i) {
      const tmp = arr[i];
      arr[i] = arr[minIdx];
      arr[minIdx] = tmp;
      writes += 2;
      frames.push({
        array: [...arr],
        activeIndices: [i, minIdx],
        highlightIndices: [i],
        sortedIndices: Array.from({ length: i + 1 }, (_, k) => k),
        comparisons,
        writes,
        message: `Swap minimum ${arr[i]} into index ${i} (swapped with ${tmp}).`,
      });
    } else {
      frames.push({
        array: [...arr],
        activeIndices: [],
        highlightIndices: [i],
        sortedIndices: Array.from({ length: i + 1 }, (_, k) => k),
        comparisons,
        writes,
        message: `${arr[i]} is already the minimum; no swap needed.`,
      });
    }
  }

  frames.push({
    array: [...arr],
    activeIndices: [],
    highlightIndices: [],
    sortedIndices: Array.from({ length: n }, (_, k) => k),
    comparisons,
    writes,
    message: `Completed Selection Sort in ${comparisons} comparisons and ${writes / 2} swaps.`,
  });

  return frames;
}

function generateMergeFrames(input: number[]): SortingFrame[] {
  const arr = [...input];
  const n = arr.length;
  const frames: SortingFrame[] = [
    {
      array: [...arr],
      activeIndices: [],
      highlightIndices: [],
      sortedIndices: [],
      comparisons: 0,
      writes: 0,
      message: 'Start: divide array recursively until sub-arrays reach size 1, then merge in order.',
    },
  ];

  let comparisons = 0;
  let writes = 0;

  function mergeSort(left: number, right: number) {
    if (left >= right) return;
    const mid = Math.floor((left + right) / 2);

    frames.push({
      array: [...arr],
      activeIndices: Array.from({ length: right - left + 1 }, (_, k) => left + k),
      highlightIndices: [mid],
      sortedIndices: [],
      comparisons,
      writes,
      message: `Split range [${left}..${right}] at midpoint ${mid} into [${left}..${mid}] and [${mid + 1}..${right}].`,
    });

    mergeSort(left, mid);
    mergeSort(mid + 1, right);

    const leftArr = arr.slice(left, mid + 1);
    const rightArr = arr.slice(mid + 1, right + 1);
    let i = 0;
    let j = 0;
    let k = left;

    while (i < leftArr.length && j < rightArr.length) {
      comparisons++;
      if (leftArr[i] <= rightArr[j]) {
        arr[k] = leftArr[i];
        i++;
      } else {
        arr[k] = rightArr[j];
        j++;
      }
      writes++;
      const mergedRange = Array.from({ length: k - left + 1 }, (_, idx) => left + idx);
      frames.push({
        array: [...arr],
        activeIndices: [k],
        highlightIndices: [],
        sortedIndices: left === 0 && right === n - 1 ? mergedRange : [],
        comparisons,
        writes,
        message: `Merge step: placed ${arr[k]} at index ${k} inside [${left}..${right}].`,
      });
      k++;
    }

    while (i < leftArr.length) {
      arr[k] = leftArr[i];
      i++;
      writes++;
      const mergedRange = Array.from({ length: k - left + 1 }, (_, idx) => left + idx);
      frames.push({
        array: [...arr],
        activeIndices: [k],
        highlightIndices: [],
        sortedIndices: left === 0 && right === n - 1 ? mergedRange : [],
        comparisons,
        writes,
        message: `Copy remaining left element ${arr[k]} to index ${k}.`,
      });
      k++;
    }

    while (j < rightArr.length) {
      arr[k] = rightArr[j];
      j++;
      writes++;
      const mergedRange = Array.from({ length: k - left + 1 }, (_, idx) => left + idx);
      frames.push({
        array: [...arr],
        activeIndices: [k],
        highlightIndices: [],
        sortedIndices: left === 0 && right === n - 1 ? mergedRange : [],
        comparisons,
        writes,
        message: `Copy remaining right element ${arr[k]} to index ${k}.`,
      });
      k++;
    }
  }

  mergeSort(0, n - 1);

  frames.push({
    array: [...arr],
    activeIndices: [],
    highlightIndices: [],
    sortedIndices: Array.from({ length: n }, (_, k) => k),
    comparisons,
    writes,
    message: `Completed Merge Sort in ${comparisons} comparisons and ${writes} auxiliary writes.`,
  });

  return frames;
}

function generateQuickFrames(input: number[]): SortingFrame[] {
  const arr = [...input];
  const n = arr.length;
  const fixedSorted = new Set<number>();

  const frames: SortingFrame[] = [
    {
      array: [...arr],
      activeIndices: [],
      highlightIndices: [],
      sortedIndices: [],
      comparisons: 0,
      writes: 0,
      message: 'Start: choose a pivot, partition smaller values left and larger values right.',
    },
  ];

  let comparisons = 0;
  let writes = 0;

  function quickSort(low: number, high: number) {
    if (low > high) return;
    if (low === high) {
      fixedSorted.add(low);
      return;
    }

    const pivot = arr[high];
    let i = low - 1;

    frames.push({
      array: [...arr],
      activeIndices: Array.from({ length: high - low + 1 }, (_, k) => low + k),
      highlightIndices: [high],
      sortedIndices: Array.from(fixedSorted),
      comparisons,
      writes,
      message: `Partition [${low}..${high}] using pivot ${pivot} at index ${high}.`,
    });

    for (let j = low; j < high; j++) {
      comparisons++;
      if (arr[j] <= pivot) {
        i++;
        if (i !== j) {
          const tmp = arr[i];
          arr[i] = arr[j];
          arr[j] = tmp;
          writes += 2;
          frames.push({
            array: [...arr],
            activeIndices: [i, j],
            highlightIndices: [high],
            sortedIndices: Array.from(fixedSorted),
            comparisons,
            writes,
            message: `${arr[i]} ≤ pivot ${pivot}: swap index ${j} with boundary index ${i}.`,
          });
        } else {
          frames.push({
            array: [...arr],
            activeIndices: [j],
            highlightIndices: [high],
            sortedIndices: Array.from(fixedSorted),
            comparisons,
            writes,
            message: `${arr[j]} ≤ pivot ${pivot}: stays on left side of partition.`,
          });
        }
      } else {
        frames.push({
          array: [...arr],
          activeIndices: [j],
          highlightIndices: [high],
          sortedIndices: Array.from(fixedSorted),
          comparisons,
          writes,
          message: `${arr[j]} > pivot ${pivot}: stays on right side of partition.`,
        });
      }
    }

    const pivotPos = i + 1;
    if (pivotPos !== high) {
      const tmp = arr[pivotPos];
      arr[pivotPos] = arr[high];
      arr[high] = tmp;
      writes += 2;
    }
    fixedSorted.add(pivotPos);

    frames.push({
      array: [...arr],
      activeIndices: [pivotPos],
      highlightIndices: [pivotPos],
      sortedIndices: Array.from(fixedSorted),
      comparisons,
      writes,
      message: `Placed pivot ${pivot} at final sorted index ${pivotPos}.`,
    });

    quickSort(low, pivotPos - 1);
    quickSort(pivotPos + 1, high);
  }

  quickSort(0, n - 1);

  frames.push({
    array: [...arr],
    activeIndices: [],
    highlightIndices: [],
    sortedIndices: Array.from({ length: n }, (_, k) => k),
    comparisons,
    writes,
    message: `Completed Quick Sort in ${comparisons} comparisons and ${writes} writes.`,
  });

  return frames;
}

interface SortingSimulationPanelProps {
  algorithm: SortAlgorithmType;
  highlightLabel: string;
}

export const SortingSimulationPanel: React.FC<SortingSimulationPanelProps> = ({
  algorithm,
  highlightLabel,
}) => {
  const [preset, setPreset] = useState<DatasetPreset>('random');
  const [stepIdx, setStepIdx] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const frames = useMemo(() => {
    const data = PRESETS[preset].data;
    switch (algorithm) {
      case 'insertion':
        return generateInsertionFrames(data);
      case 'selection':
        return generateSelectionFrames(data);
      case 'merge':
        return generateMergeFrames(data);
      case 'quick':
        return generateQuickFrames(data);
    }
  }, [algorithm, preset]);

  const currentFrame = frames[Math.min(stepIdx, frames.length - 1)];
  const maxVal = Math.max(...currentFrame.array);

  useEffect(() => {
    if (!isPlaying) return;
    if (stepIdx >= frames.length - 1) {
      setIsPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setStepIdx((s) => Math.min(frames.length - 1, s + 1));
    }, 460);
    return () => window.clearTimeout(timer);
  }, [isPlaying, stepIdx, frames.length]);

  const handlePresetChange = (nextPreset: DatasetPreset) => {
    setIsPlaying(false);
    setPreset(nextPreset);
    setStepIdx(0);
  };

  const handleReset = () => {
    setIsPlaying(false);
    setStepIdx(0);
  };

  return (
    <div className="bg-[#FCF8F1] border border-[#344C43]/15 rounded-xl p-5 flex flex-col justify-between h-full">
      {/* Top Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#344C43]/12 pb-3 mb-3">
        <div className="flex items-center gap-1 bg-[#EFE5D4] p-1 rounded-lg">
          {(Object.keys(PRESETS) as DatasetPreset[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => handlePresetChange(key)}
              className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                preset === key
                  ? 'bg-[#344C43] text-[#F7F0E5]'
                  : 'text-[#344C43] hover:bg-[#FCF8F1]'
              }`}
            >
              {PRESETS[key].label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setStepIdx((s) => Math.max(0, s - 1));
            }}
            disabled={stepIdx === 0}
            aria-label="Previous simulation step"
            className="h-8 px-2.5 rounded-lg border border-[#344C43]/20 bg-[#F7F0E5] text-[#344C43] hover:bg-[#EFE5D4] disabled:opacity-40 disabled:cursor-not-allowed flex items-center cursor-pointer"
          >
            <StepBack className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={() => {
              if (stepIdx >= frames.length - 1) setStepIdx(0);
              setIsPlaying((p) => !p);
            }}
            className="h-8 px-3 rounded-lg bg-[#C96F50] text-[#FCF8F1] hover:bg-[#b55e40] text-xs font-semibold flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isPlaying ? 'Pause' : stepIdx >= frames.length - 1 ? 'Replay' : 'Simulate'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setStepIdx((s) => Math.min(frames.length - 1, s + 1));
            }}
            disabled={stepIdx >= frames.length - 1}
            aria-label="Next simulation step"
            className="h-8 px-2.5 rounded-lg border border-[#344C43]/20 bg-[#F7F0E5] text-[#344C43] hover:bg-[#EFE5D4] disabled:opacity-40 disabled:cursor-not-allowed flex items-center cursor-pointer"
          >
            <StepForward className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={handleReset}
            aria-label="Reset simulation"
            className="h-8 px-2.5 rounded-lg border border-[#344C43]/20 bg-[#F7F0E5] text-[#344C43] hover:bg-[#EFE5D4] flex items-center cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Bar Chart Stage */}
      <div className="bg-[#F7F0E5] border border-[#344C43]/10 rounded-lg px-4 pt-6 pb-3 flex-1 flex flex-col justify-end min-h-[215px]">
        <div className="grid grid-cols-8 gap-2.5 items-end h-40">
          {currentFrame.array.map((val, idx) => {
            const isHighlighted = currentFrame.highlightIndices.includes(idx);
            const isActive = currentFrame.activeIndices.includes(idx);
            const isSorted = currentFrame.sortedIndices.includes(idx);

            let barColor = '#A9B59A';
            let textColor = '#292E2B';
            if (isHighlighted) {
              barColor = '#E7A66A';
              textColor = '#292E2B';
            } else if (isActive) {
              barColor = '#C96F50';
              textColor = '#FCF8F1';
            } else if (isSorted) {
              barColor = '#344C43';
              textColor = '#F7F0E5';
            }

            const heightPct = Math.max(18, Math.round((val / maxVal) * 100));

            return (
              <div key={idx} className="flex flex-col items-center justify-end h-full gap-1.5">
                <div
                  className="w-full rounded-t-md flex items-start justify-center pt-1.5 font-mono text-xs font-bold tabular-nums transition-all duration-200 border border-[#344C43]/15"
                  style={{
                    height: `${heightPct}%`,
                    backgroundColor: barColor,
                    color: textColor,
                  }}
                >
                  {val}
                </div>
                <span className="font-mono text-[10px] text-[#5C635E] tabular-nums">
                  [{idx}]
                </span>
              </div>
            );
          })}
        </div>

        {/* Legend with text labels */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-3 mt-2 border-t border-[#344C43]/10 text-[11px] text-[#5C635E]">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-xs bg-[#E7A66A] border border-[#344C43]/20" />
              <span>{highlightLabel}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-xs bg-[#C96F50]" />
              <span>Active / Swap</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-xs bg-[#344C43]" />
              <span>Sorted</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-xs bg-[#A9B59A]" />
              <span>Unsorted</span>
            </span>
          </div>
          <span className="font-mono tabular-nums text-[#344C43] font-semibold">
            Step {stepIdx} / {frames.length - 1}
          </span>
        </div>
      </div>

      {/* Live Narration & Counters */}
      <div className="mt-3 pt-3 border-t border-[#344C43]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <p className="text-xs sm:text-sm text-[#292E2B] font-medium leading-snug">
          {currentFrame.message}
        </p>
        <div className="flex items-center gap-3 font-mono text-xs tabular-nums shrink-0 text-[#5C635E]">
          <span>
            Comparisons: <strong className="text-[#344C43]">{currentFrame.comparisons}</strong>
          </span>
          <span>·</span>
          <span>
            Writes: <strong className="text-[#C96F50]">{currentFrame.writes}</strong>
          </span>
        </div>
      </div>
    </div>
  );
};
