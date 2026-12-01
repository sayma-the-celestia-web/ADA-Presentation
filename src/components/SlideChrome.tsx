import React from 'react';
import {
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  FileText,
  Maximize2,
  Minimize2,
  X,
  Clock,
} from 'lucide-react';
import { PRESENTERS, SLIDES_META, SlideMeta } from '../data/presentationData';

interface SlideHeaderProps {
  slideNumber: number;
  title: string;
  subtitle?: string;
}

export const SlideHeader: React.FC<SlideHeaderProps> = ({
  slideNumber,
  title,
  subtitle,
}) => {
  const meta = SLIDES_META[slideNumber - 1];
  const presenter = PRESENTERS.find((p) => p.id === meta.presenterId)!;

  return (
    <div className="mb-5 border-b border-[#344C43]/15 pb-3.5 flex flex-col gap-1.5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium tracking-wide text-[#5C635E]">
        <div className="flex items-center gap-2">
          <span className="font-mono text-[#C96F50] font-semibold tabular-nums">
            Slide {String(slideNumber).padStart(2, '0')}
          </span>
          <span aria-hidden="true">·</span>
          <span className="text-[#344C43]">
            Presenter {presenter.id}: {presenter.name}
          </span>
          <span aria-hidden="true" className="hidden sm:inline">·</span>
          <span className="hidden sm:inline">{presenter.sectionTitle}</span>
        </div>
        {subtitle && (
          <span className="text-[#5C635E] hidden md:inline">{subtitle}</span>
        )}
      </div>
      <h1 className="font-display text-2xl sm:text-3xl lg:text-[2.15rem] font-bold tracking-tight text-[#344C43] leading-[1.15]">
        {title}
      </h1>
    </div>
  );
};

interface TopNavBarProps {
  currentSlide: number;
  totalSlides: number;
  onPrev: () => void;
  onNext: () => void;
  onToggleOverview: () => void;
  onToggleNotes: () => void;
  showNotes: boolean;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
}

export const TopNavBar: React.FC<TopNavBarProps> = ({
  currentSlide,
  totalSlides,
  onPrev,
  onNext,
  onToggleOverview,
  onToggleNotes,
  showNotes,
  isFullscreen,
  onToggleFullscreen,
}) => {
  const isOutro = currentSlide > totalSlides;
  const meta = !isOutro ? SLIDES_META[currentSlide - 1] : null;
  const presenter = meta ? PRESENTERS.find((p) => p.id === meta.presenterId) : null;

  return (
    <header className="w-full border-b border-[#344C43]/15 bg-[#FCF8F1]/90 backdrop-blur-sm px-4 sm:px-8 h-14 flex items-center justify-between gap-4 shrink-0 z-20">
      {/* Zone 1: Brand Title */}
      <div className="flex items-center gap-3 min-w-0">
        <span className="font-display font-bold text-base sm:text-lg text-[#344C43] whitespace-nowrap truncate">
          Algorithm Complexity
        </span>
        <span className="hidden lg:inline text-xs text-[#5C635E] whitespace-nowrap shrink-0">
          {isOutro
            ? '· Ending Video'
            : presenter
            ? `· Presenter ${presenter.id} of 5 (${presenter.name})`
            : ''}
        </span>
      </div>

      {/* Zone 2: Navigation & Controls */}
      <nav className="flex items-center gap-1.5 sm:gap-2 shrink-0" aria-label="Slide controls">
        <button
          type="button"
          onClick={onPrev}
          disabled={currentSlide === 1}
          aria-label="Previous slide"
          className="h-9 px-2.5 sm:px-3 rounded-lg border border-[#344C43]/15 bg-[#F7F0E5] text-[#344C43] hover:bg-[#EFE5D4] disabled:opacity-40 disabled:cursor-not-allowed transition-colors flex items-center gap-1 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
          <span className="hidden sm:inline">Prev</span>
        </button>

        <span className="font-mono text-xs sm:text-sm font-semibold text-[#344C43] px-2 tabular-nums whitespace-nowrap shrink-0">
          {isOutro
            ? 'Outro'
            : `${String(currentSlide).padStart(2, '0')} / ${String(totalSlides).padStart(2, '0')}`}
        </span>

        <button
          type="button"
          onClick={onNext}
          disabled={isOutro}
          aria-label={currentSlide === totalSlides ? 'Next: Ending video' : 'Next slide'}
          className="h-9 px-2.5 sm:px-3 rounded-lg border border-[#344C43]/15 bg-[#F7F0E5] text-[#344C43] hover:bg-[#EFE5D4] disabled:opacity-40 disabled:cursor-not-allowed transition-colors flex items-center gap-1 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span className="hidden sm:inline">
            {currentSlide === totalSlides ? 'Outro' : 'Next'}
          </span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </nav>

      {/* Zone 3: View Utilities */}
      <div className="flex items-center gap-1.5 shrink-0">
        <button
          type="button"
          onClick={onToggleNotes}
          aria-pressed={showNotes}
          title="Toggle Speaker Notes (N)"
          className={`h-9 px-3 rounded-lg text-xs font-medium transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer border ${
            showNotes
              ? 'bg-[#344C43] text-[#F7F0E5] border-[#344C43]'
              : 'bg-transparent text-[#344C43] border-[#344C43]/15 hover:bg-[#EFE5D4]'
          }`}
        >
          <FileText className="w-3.5 h-3.5" />
          <span className="hidden md:inline">Notes</span>
        </button>

        <button
          type="button"
          onClick={onToggleOverview}
          title="All Slides Grid (G)"
          className="h-9 px-3 rounded-lg border border-[#344C43]/15 bg-transparent text-[#344C43] hover:bg-[#EFE5D4] transition-colors flex items-center gap-1.5 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer"
        >
          <LayoutGrid className="w-3.5 h-3.5" />
          <span className="hidden md:inline">Slides</span>
        </button>

        <button
          type="button"
          onClick={onToggleFullscreen}
          title="Toggle Fullscreen (F)"
          aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
          className="h-9 w-9 rounded-lg border border-[#344C43]/15 bg-transparent text-[#344C43] hover:bg-[#EFE5D4] transition-colors flex items-center justify-center shrink-0 cursor-pointer"
        >
          {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
        </button>
      </div>
    </header>
  );
};

interface PresenterProgressBarProps {
  currentSlide: number;
  onSelectSlide: (slideNum: number) => void;
}

export const PresenterProgressBar: React.FC<PresenterProgressBarProps> = ({
  currentSlide,
  onSelectSlide,
}) => {
  const isOutro = currentSlide === 16;

  return (
    <footer className="w-full border-t border-[#344C43]/15 bg-[#FCF8F1] px-4 sm:px-8 py-2.5 shrink-0 z-20">
      <div className="max-w-[1320px] mx-auto grid grid-cols-[repeat(5,minmax(0,1fr))_auto] gap-2 sm:gap-3 items-end">
        {PRESENTERS.map((presenter) => {
          const startSlide = (presenter.id - 1) * 3 + 1;
          const endSlide = presenter.id * 3;
          const isActiveSection = currentSlide >= startSlide && currentSlide <= endSlide;

          return (
            <div key={presenter.id} className="flex flex-col gap-1">
              <button
                type="button"
                onClick={() => onSelectSlide(startSlide)}
                className={`text-left text-[11px] truncate transition-colors cursor-pointer ${
                  isActiveSection
                    ? 'font-semibold text-[#344C43]'
                    : 'text-[#5C635E] hover:text-[#344C43]'
                }`}
                title={`Jump to Presenter ${presenter.id}: ${presenter.name} (Slides ${startSlide}–${endSlide})`}
              >
                <span className="font-mono text-[#C96F50]">P{presenter.id}</span>{' '}
                <span className="hidden sm:inline">{presenter.sectionTitle}</span>
              </button>
              <div className="grid grid-cols-3 gap-1">
                {[0, 1, 2].map((offset) => {
                  const sNum = startSlide + offset;
                  const isCurrent = currentSlide === sNum;
                  const isPassed = sNum < currentSlide;
                  return (
                    <button
                      key={sNum}
                      type="button"
                      onClick={() => onSelectSlide(sNum)}
                      aria-label={`Go to slide ${sNum}`}
                      className={`h-1.5 rounded-sm transition-colors cursor-pointer ${
                        isCurrent
                          ? 'bg-[#C96F50]'
                          : isPassed
                          ? 'bg-[#344C43]'
                          : 'bg-[#344C43]/15 hover:bg-[#344C43]/35'
                      }`}
                    />
                  );
                })}
              </div>
            </div>
          );
        })}

        {/* Outro Video Segment */}
        <div className="flex flex-col gap-1 pl-1">
          <button
            type="button"
            onClick={() => onSelectSlide(16)}
            className={`text-left text-[11px] whitespace-nowrap transition-colors cursor-pointer ${
              isOutro ? 'font-semibold text-[#C96F50]' : 'text-[#5C635E] hover:text-[#344C43]'
            }`}
            title="Jump to Ending Video (After Slide 15)"
          >
            Outro
          </button>
          <button
            type="button"
            onClick={() => onSelectSlide(16)}
            aria-label="Go to ending video"
            className={`h-1.5 w-10 rounded-sm transition-colors cursor-pointer ${
              isOutro ? 'bg-[#C96F50]' : 'bg-[#344C43]/15 hover:bg-[#344C43]/35'
            }`}
          />
        </div>
      </div>
    </footer>
  );
};

interface SpeakerNotesDrawerProps {
  slideMeta: SlideMeta;
  onClose: () => void;
}

export const SpeakerNotesDrawer: React.FC<SpeakerNotesDrawerProps> = ({
  slideMeta,
  onClose,
}) => {
  const presenter = PRESENTERS.find((p) => p.id === slideMeta.presenterId)!;

  return (
    <aside
      aria-label="Speaker notes"
      className="border-t border-[#344C43]/20 bg-[#EFE5D4] px-6 sm:px-10 py-3.5 shrink-0"
    >
      <div className="max-w-[1320px] mx-auto flex items-start justify-between gap-6">
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-3 text-xs text-[#5C635E] mb-1.5">
            <span className="font-semibold text-[#344C43]">
              Speaker Notes · Slide {slideMeta.number}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {presenter.name} ({presenter.allocatedTime} total)
            </span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1 font-mono tabular-nums text-[#C96F50]">
              <Clock className="w-3 h-3" /> ~{slideMeta.durationSeconds}s
            </span>
          </div>
          <ul className="space-y-1 text-sm text-[#292E2B] leading-relaxed">
            {slideMeta.speakerNotes.map((note, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="font-mono text-xs text-[#C96F50] mt-1">0{idx + 1}.</span>
                <span>{note}</span>
              </li>
            ))}
          </ul>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close speaker notes"
          className="h-8 w-8 rounded-lg border border-[#344C43]/15 bg-[#FCF8F1] text-[#344C43] hover:bg-[#F7F0E5] flex items-center justify-center shrink-0 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </aside>
  );
};

interface SlideOverviewModalProps {
  currentSlide: number;
  onSelectSlide: (slideNum: number) => void;
  onClose: () => void;
}

export const SlideOverviewModal: React.FC<SlideOverviewModalProps> = ({
  currentSlide,
  onSelectSlide,
  onClose,
}) => {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Slide overview"
      className="fixed inset-0 z-50 bg-[#292E2B]/55 backdrop-blur-xs flex items-center justify-center p-4 sm:p-8"
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl max-h-[88vh] bg-[#F7F0E5] border border-[#344C43]/20 rounded-xl shadow-xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-[#344C43]/15 bg-[#FCF8F1] flex items-center justify-between">
          <div>
            <h2 className="font-display text-lg font-bold text-[#344C43]">
              Presentation Overview (15 Slides · 5 Presenters)
            </h2>
            <p className="text-xs text-[#5C635E]">
              Click any slide to jump directly · 10–12 minutes total runtime
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close overview"
            className="h-9 w-9 rounded-lg border border-[#344C43]/15 bg-[#F7F0E5] text-[#344C43] hover:bg-[#EFE5D4] flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-6">
          {PRESENTERS.map((presenter) => {
            const slides = SLIDES_META.filter((s) => s.presenterId === presenter.id);
            return (
              <div key={presenter.id} className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#344C43]/10 pb-1.5">
                  <span className="text-sm font-semibold text-[#344C43]">
                    Presenter {presenter.id}: {presenter.name} — {presenter.sectionTitle}
                  </span>
                  <span className="font-mono text-xs text-[#5C635E] tabular-nums">
                    ID {presenter.studentId} · {presenter.allocatedTime}
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {slides.map((s) => {
                    const active = s.number === currentSlide;
                    return (
                      <button
                        key={s.number}
                        type="button"
                        onClick={() => {
                          onSelectSlide(s.number);
                          onClose();
                        }}
                        className={`text-left p-4 rounded-lg border transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#344C43] text-[#F7F0E5] border-[#344C43]'
                            : 'bg-[#FCF8F1] text-[#292E2B] border-[#344C43]/15 hover:border-[#C96F50]'
                        }`}
                      >
                        <div className="flex items-center justify-between text-xs mb-1.5">
                          <span
                            className={`font-mono font-semibold tabular-nums ${
                              active ? 'text-[#E7A66A]' : 'text-[#C96F50]'
                            }`}
                          >
                            Slide {String(s.number).padStart(2, '0')}
                          </span>
                          <span className={`font-mono tabular-nums ${active ? 'text-[#F7F0E5]/80' : 'text-[#5C635E]'}`}>
                            ~{s.durationSeconds}s
                          </span>
                        </div>
                        <div className="font-display font-semibold text-sm leading-snug mb-1">
                          {s.title}
                        </div>
                        <div className={`text-xs line-clamp-2 ${active ? 'text-[#F7F0E5]/80' : 'text-[#5C635E]'}`}>
                          {s.keyTakeaway}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}

          <div className="pt-2 border-t border-[#344C43]/15">
            <button
              type="button"
              onClick={() => {
                onSelectSlide(16);
                onClose();
              }}
              className={`w-full text-left p-4 rounded-lg border transition-colors cursor-pointer flex items-center justify-between gap-4 ${
                currentSlide === 16
                  ? 'bg-[#344C43] text-[#F7F0E5] border-[#344C43]'
                  : 'bg-[#FCF8F1] text-[#292E2B] border-[#344C43]/15 hover:border-[#C96F50]'
              }`}
            >
              <div>
                <div
                  className={`font-mono text-xs font-semibold mb-0.5 ${
                    currentSlide === 16 ? 'text-[#E7A66A]' : 'text-[#C96F50]'
                  }`}
                >
                  Closing Video · After Slide 15
                </div>
                <div className="font-display font-semibold text-sm">
                  That’s the End of Our Presentation (HD Video with Audio)
                </div>
              </div>
              <span className="font-mono text-xs">Outro →</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
