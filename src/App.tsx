import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { SLIDES_META } from './data/presentationData';
import {
  PresenterProgressBar,
  SlideOverviewModal,
  SpeakerNotesDrawer,
  TopNavBar,
} from './components/SlideChrome';
import {
  Slide1Title,
  Slide2SoftwareProblem,
  Slide3WhyItMatters,
} from './components/slides/Presenter1Slides';
import {
  Slide4WhatIsComplexity,
  Slide5TimeVsSpace,
  Slide6InputSizeGrowth,
} from './components/slides/Presenter2Slides';
import {
  Slide7AsymptoticNotations,
  Slide8ComplexityClasses,
  Slide9BigOGraph,
} from './components/slides/Presenter3Slides';
import {
  Slide10SearchingData,
  Slide11InsertionSort,
  Slide12SelectionSort,
} from './components/slides/Presenter4Slides';
import {
  Slide13MergeSort,
  Slide14QuickSort,
  Slide15SortingComparison,
} from './components/slides/Presenter5Slides';
import { OutroVideoSlide } from './components/slides/OutroVideoSlide';

const TOTAL_SLIDES = 15;
const MAX_STEP = 16; // 15 slides + closing video outro

export default function App() {
  const [currentSlide, setCurrentSlide] = useState<number>(1);
  const [showOverview, setShowOverview] = useState<boolean>(false);
  const [showNotes, setShowNotes] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const goPrev = useCallback(() => {
    setCurrentSlide((s) => Math.max(1, s - 1));
  }, []);

  const goNext = useCallback(() => {
    setCurrentSlide((s) => Math.min(MAX_STEP, s + 1));
  }, []);

  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await (containerRef.current ?? document.documentElement).requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore fullscreen restrictions in sandboxed iframes
    }
  }, []);

  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInput = target?.tagName === 'INPUT' || target?.tagName === 'TEXTAREA';

      if (e.key === 'Escape' && showOverview) {
        setShowOverview(false);
        return;
      }

      if (isInput) return;

      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        goPrev();
      } else if (e.key === 'Home') {
        e.preventDefault();
        setCurrentSlide(1);
      } else if (e.key === 'End') {
        e.preventDefault();
        setCurrentSlide(MAX_STEP);
      } else if (e.key.toLowerCase() === 'g') {
        e.preventDefault();
        setShowOverview((v) => !v);
      } else if (e.key.toLowerCase() === 'n') {
        e.preventDefault();
        setShowNotes((v) => !v);
      } else if (e.key.toLowerCase() === 'f') {
        e.preventDefault();
        void toggleFullscreen();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goNext, goPrev, showOverview, toggleFullscreen]);

  const renderSlide = (slideNum: number) => {
    switch (slideNum) {
      case 1:
        return <Slide1Title />;
      case 2:
        return <Slide2SoftwareProblem />;
      case 3:
        return <Slide3WhyItMatters />;
      case 4:
        return <Slide4WhatIsComplexity />;
      case 5:
        return <Slide5TimeVsSpace />;
      case 6:
        return <Slide6InputSizeGrowth />;
      case 7:
        return <Slide7AsymptoticNotations />;
      case 8:
        return <Slide8ComplexityClasses />;
      case 9:
        return <Slide9BigOGraph />;
      case 10:
        return <Slide10SearchingData />;
      case 11:
        return <Slide11InsertionSort />;
      case 12:
        return <Slide12SelectionSort />;
      case 13:
        return <Slide13MergeSort />;
      case 14:
        return <Slide14QuickSort />;
      case 15:
        return <Slide15SortingComparison />;
      case 16:
        return <OutroVideoSlide onBackToSlide15={() => setCurrentSlide(15)} />;
      default:
        return <Slide1Title />;
    }
  };

  const activeMeta =
    currentSlide <= TOTAL_SLIDES ? SLIDES_META[currentSlide - 1] : null;

  return (
    <div
      ref={containerRef}
      className="min-h-screen h-screen flex flex-col editorial-paper-grid text-[#292E2B] overflow-hidden"
    >
      <TopNavBar
        currentSlide={currentSlide}
        totalSlides={TOTAL_SLIDES}
        onPrev={goPrev}
        onNext={goNext}
        onToggleOverview={() => setShowOverview((v) => !v)}
        onToggleNotes={() => setShowNotes((v) => !v)}
        showNotes={showNotes}
        isFullscreen={isFullscreen}
        onToggleFullscreen={() => void toggleFullscreen()}
      />

      {/* Main Presentation Stage */}
      <main className="flex-1 overflow-y-auto px-4 sm:px-8 py-4 sm:py-6 flex items-center justify-center editorial-paper-texture">
        <div className="w-full max-w-[1320px] min-h-[560px] h-full max-h-[760px] bg-[#F7F0E5]/95 border border-[#344C43]/15 rounded-2xl shadow-sm p-5 sm:p-8 lg:p-10 flex flex-col">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="flex-1 flex flex-col h-full"
            >
              {renderSlide(currentSlide)}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      {showNotes && activeMeta && (
        <SpeakerNotesDrawer
          slideMeta={activeMeta}
          onClose={() => setShowNotes(false)}
        />
      )}

      <PresenterProgressBar
        currentSlide={currentSlide}
        onSelectSlide={(num) => setCurrentSlide(num)}
      />

      {showOverview && (
        <SlideOverviewModal
          currentSlide={currentSlide}
          onSelectSlide={(num) => setCurrentSlide(num)}
          onClose={() => setShowOverview(false)}
        />
      )}
    </div>
  );
}
