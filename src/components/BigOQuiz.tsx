import React, { useState } from 'react';
import { CheckCircle2, ChevronLeft, ChevronRight, RotateCcw, XCircle } from 'lucide-react';
import { COURSE_INFO } from '../data/presentationData';

interface QuizQuestion {
  id: number;
  topic: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    topic: 'Asymptotic Bounds',
    prompt: 'What does Big O notation O(g(n)) formally represent?',
    options: [
      'Always the worst-case runtime in seconds',
      'An asymptotic upper bound on function growth (f(n) ≤ c·g(n) for n ≥ n₀)',
      'Exact count of CPU operations for small inputs',
      'An asymptotic lower bound on memory usage',
    ],
    correctIndex: 1,
    explanation:
      'Big O defines an asymptotic upper bound on growth rate and can describe best, average, or worst-case functions.',
  },
  {
    id: 2,
    topic: 'Binary Search',
    prompt: 'Searching 1,000,000 sorted records with Binary Search takes at most how many comparisons?',
    options: [
      '~1,000,000 comparisons — O(n)',
      '~1,000 comparisons — O(√n)',
      '~20 comparisons — O(log n)',
      '1 comparison — O(1)',
    ],
    correctIndex: 2,
    explanation:
      'Binary Search halves the sorted search space on every step, so log₂(1,000,000) ≈ 20 comparisons suffice.',
  },
  {
    id: 3,
    topic: 'Growth Scaling',
    prompt: 'If input size doubles (n → 2n), how does an O(n²) algorithm’s work change?',
    options: [
      'It doubles (2×)',
      'It quadruples (4×)',
      'It increases by a constant 2 steps',
      'It stays constant (1×)',
    ],
    correctIndex: 1,
    explanation:
      'Because (2n)² = 4n², doubling the input size multiplies quadratic operations by four.',
  },
  {
    id: 4,
    topic: 'Sorting Analysis',
    prompt: 'Which pair accurately states Quick Sort’s average-case and worst-case time complexities?',
    options: [
      'O(n) average · O(n log n) worst',
      'O(n log n) average · O(n log n) worst',
      'O(n log n) average · O(n²) worst',
      'O(n²) average · O(2ⁿ) worst',
    ],
    correctIndex: 2,
    explanation:
      'Quick Sort averages O(n log n) with balanced pivots, but degrades to O(n²) when pivots split inputs unevenly.',
  },
  {
    id: 5,
    topic: 'Time–Space Tradeoff',
    prompt: 'Replacing a nested pair scan O(n²) with a hash set lookup O(n) demonstrates what principle?',
    options: [
      'Trading O(n) extra memory for faster O(n) execution time',
      'Eliminating all auxiliary memory usage',
      'Requiring the input array to be pre-sorted',
      'Converting exponential time into constant time',
    ],
    correctIndex: 0,
    explanation:
      'A hash set uses O(n) auxiliary space to support O(1) average lookups, eliminating nested scans.',
  },
];

const OPTION_LABELS = ['A', 'B', 'C', 'D'];

export const BigOQuiz: React.FC = () => {
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});

  const question = QUIZ_QUESTIONS[currentIdx];
  const selectedOption = answers[question.id];
  const hasAnswered = selectedOption !== undefined;
  const isCorrect = hasAnswered && selectedOption === question.correctIndex;

  const answeredCount = Object.keys(answers).length;
  const correctCount = QUIZ_QUESTIONS.reduce((acc, q) => {
    return answers[q.id] === q.correctIndex ? acc + 1 : acc;
  }, 0);

  const handleSelect = (optionIdx: number) => {
    setAnswers((prev) => ({
      ...prev,
      [question.id]: optionIdx,
    }));
  };

  const handleReset = () => {
    setAnswers({});
    setCurrentIdx(0);
  };

  return (
    <div className="bg-[#FCF8F1] border border-[#344C43]/20 rounded-xl p-5 flex flex-col justify-between h-full">
      {/* Header row: Question Progress & Live Score */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#344C43]/12 pb-3 mb-3.5">
        <div className="flex items-center gap-2.5">
          <span className="font-mono text-xs font-semibold text-[#C96F50]">
            Audience Check · Q{currentIdx + 1} / {QUIZ_QUESTIONS.length}
          </span>
          <span className="text-[#5C635E]" aria-hidden="true">·</span>
          <span className="text-xs font-medium text-[#5C635E]">{question.topic}</span>
        </div>

        <div className="flex items-center gap-3">
          <span className="font-mono text-xs font-semibold text-[#344C43] tabular-nums">
            Score: {correctCount} / {answeredCount || QUIZ_QUESTIONS.length}
          </span>
          {answeredCount > 0 && (
            <button
              type="button"
              onClick={handleReset}
              className="text-xs font-medium text-[#5C635E] hover:text-[#344C43] flex items-center gap-1 cursor-pointer whitespace-nowrap"
              title="Reset quiz"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      {/* Question Prompt */}
      <h3 className="font-display text-base sm:text-lg font-bold text-[#344C43] leading-snug mb-3">
        {question.prompt}
      </h3>

      {/* Options Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-3.5">
        {question.options.map((opt, idx) => {
          const isThisSelected = selectedOption === idx;
          const isThisCorrect = idx === question.correctIndex;

          let containerStyle =
            'bg-[#F7F0E5] border-[#344C43]/15 text-[#292E2B] hover:border-[#C96F50] hover:bg-[#EFE5D4]/60';
          let badgeStyle = 'bg-[#EFE5D4] text-[#344C43]';

          if (hasAnswered) {
            if (isThisCorrect) {
              containerStyle = 'bg-[#344C43] border-[#344C43] text-[#FCF8F1]';
              badgeStyle = 'bg-[#A9B59A] text-[#292E2B]';
            } else if (isThisSelected && !isThisCorrect) {
              containerStyle = 'bg-[#C96F50]/14 border-[#C96F50] text-[#292E2B]';
              badgeStyle = 'bg-[#C96F50] text-[#FCF8F1]';
            } else {
              containerStyle = 'bg-[#F7F0E5]/60 border-[#344C43]/10 text-[#5C635E]';
              badgeStyle = 'bg-[#EFE5D4]/70 text-[#5C635E]';
            }
          }

          return (
            <button
              key={idx}
              type="button"
              onClick={() => handleSelect(idx)}
              className={`text-left px-3.5 py-2.5 rounded-lg border transition-colors flex items-center justify-between gap-2.5 cursor-pointer ${containerStyle}`}
            >
              <div className="flex items-start gap-2.5 min-w-0">
                <span
                  className={`font-mono text-xs font-bold w-6 h-6 rounded-md flex items-center justify-center shrink-0 mt-0.5 ${badgeStyle}`}
                >
                  {OPTION_LABELS[idx]}
                </span>
                <span className="text-xs sm:text-sm font-medium leading-snug">{opt}</span>
              </div>

              {hasAnswered && isThisCorrect && (
                <CheckCircle2 className="w-4 h-4 text-[#E7A66A] shrink-0" aria-hidden="true" />
              )}
              {hasAnswered && isThisSelected && !isThisCorrect && (
                <XCircle className="w-4 h-4 text-[#C96F50] shrink-0" aria-hidden="true" />
              )}
            </button>
          );
        })}
      </div>

      {/* Immediate Feedback & Question Navigation */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-[#344C43]/12 mt-auto">
        <div className="flex-1 min-w-0">
          {hasAnswered ? (
            <div className="flex items-start gap-2 text-xs sm:text-sm leading-snug">
              {isCorrect ? (
                <CheckCircle2 className="w-4 h-4 text-[#344C43] shrink-0 mt-0.5" />
              ) : (
                <XCircle className="w-4 h-4 text-[#C96F50] shrink-0 mt-0.5" />
              )}
              <p className="text-[#292E2B]">
                <strong className={isCorrect ? 'text-[#344C43]' : 'text-[#C96F50]'}>
                  {isCorrect ? 'Correct:' : `Not quite (Answer ${OPTION_LABELS[question.correctIndex]}):`}
                </strong>{' '}
                {question.explanation}
              </p>
            </div>
          ) : (
            <p className="text-xs text-[#5C635E]">
              Select an option (A–D) to see immediate feedback and explanation.
            </p>
          )}
        </div>

        {/* Question Stepper */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
            disabled={currentIdx === 0}
            aria-label="Previous question"
            className="h-8 px-2.5 rounded-md border border-[#344C43]/15 bg-[#F7F0E5] text-[#344C43] hover:bg-[#EFE5D4] disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1 text-xs font-medium cursor-pointer"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            <span>Prev</span>
          </button>

          <div className="flex items-center gap-1">
            {QUIZ_QUESTIONS.map((q, idx) => {
              const qAns = answers[q.id];
              const qAnswered = qAns !== undefined;
              const qRight = qAnswered && qAns === q.correctIndex;
              const isCurrent = idx === currentIdx;

              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setCurrentIdx(idx)}
                  aria-label={`Question ${idx + 1}`}
                  className={`w-7 h-7 rounded-md font-mono text-xs font-semibold transition-colors cursor-pointer tabular-nums border ${
                    isCurrent
                      ? 'bg-[#344C43] text-[#F7F0E5] border-[#344C43]'
                      : qAnswered
                      ? qRight
                        ? 'bg-[#A9B59A]/40 text-[#344C43] border-[#344C43]/25'
                        : 'bg-[#C96F50]/18 text-[#C96F50] border-[#C96F50]/40'
                      : 'bg-[#F7F0E5] text-[#5C635E] border-[#344C43]/15 hover:border-[#344C43]/40'
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setCurrentIdx((i) => Math.min(QUIZ_QUESTIONS.length - 1, i + 1))}
            disabled={currentIdx === QUIZ_QUESTIONS.length - 1}
            aria-label="Next question"
            className="h-8 px-2.5 rounded-md border border-[#344C43]/15 bg-[#F7F0E5] text-[#344C43] hover:bg-[#EFE5D4] disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1 text-xs font-medium cursor-pointer"
          >
            <span>Next</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {currentIdx === QUIZ_QUESTIONS.length - 1 && (
        <div className="mt-3.5 bg-[#344C43] text-[#F7F0E5] rounded-lg px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="font-display text-sm sm:text-base font-bold text-[#FCF8F1]">
              Thank You for Listening · Questions &amp; Discussion
            </div>
            <p className="text-xs text-[#F7F0E5]/85 mt-0.5">
              Thank you to {COURSE_INFO.instructor} and our classmates for your attention. We welcome your questions!
            </p>
          </div>
          <span className="font-mono text-xs text-[#E7A66A] whitespace-nowrap">
            End of Presentation
          </span>
        </div>
      )}
    </div>
  );
};
