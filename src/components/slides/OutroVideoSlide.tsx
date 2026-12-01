import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Play, RotateCcw, Volume2 } from 'lucide-react';

interface OutroVideoSlideProps {
  onBackToSlide15: () => void;
}

const VIDEO_SRC =
  '/assets/aistudio/That_s_the_end_of_our_presentation_-_hamster__HD__f7cfbade.mp4';

export const OutroVideoSlide: React.FC<OutroVideoSlideProps> = ({
  onBackToSlide15,
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [needsInteraction, setNeedsInteraction] = useState<boolean>(false);
  const [hasEnded, setHasEnded] = useState<boolean>(false);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;

    el.muted = false;
    el.volume = 1;
    setHasEnded(false);

    const playPromise = el.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setNeedsInteraction(false);
        })
        .catch(() => {
          setNeedsInteraction(true);
        });
    }
  }, []);

  const handlePlayWithSound = () => {
    const el = videoRef.current;
    if (!el) return;
    el.muted = false;
    el.volume = 1;
    if (el.ended) {
      el.currentTime = 0;
    }
    setHasEnded(false);
    void el.play().then(() => {
      setNeedsInteraction(false);
    });
  };

  const handleReplay = () => {
    const el = videoRef.current;
    if (!el) return;
    el.currentTime = 0;
    el.muted = false;
    el.volume = 1;
    setHasEnded(false);
    setNeedsInteraction(false);
    void el.play();
  };

  return (
    <div className="h-full flex flex-col justify-between gap-4">
      {/* Editorial Header */}
      <div className="border-b border-[#344C43]/15 pb-3 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 text-xs font-medium text-[#5C635E] mb-1">
            <span className="font-mono text-[#C96F50] font-semibold">Closing Video</span>
            <span aria-hidden="true">·</span>
            <span>After Slide 15</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1 text-[#344C43]">
              <Volume2 className="w-3.5 h-3.5 text-[#C96F50]" />
              Original HD &amp; Audio
            </span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#344C43] leading-tight">
            That’s the End of Our Presentation
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleReplay}
            className="h-9 px-3.5 rounded-lg border border-[#344C43]/20 bg-[#FCF8F1] text-[#344C43] hover:bg-[#EFE5D4] text-xs font-semibold flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Replay</span>
          </button>
          <button
            type="button"
            onClick={onBackToSlide15}
            className="h-9 px-3.5 rounded-lg bg-[#344C43] text-[#F7F0E5] hover:bg-[#293d35] text-xs font-semibold flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Slide 15</span>
          </button>
        </div>
      </div>

      {/* Full-Quality Video Stage */}
      <div className="flex-1 min-h-0 flex items-center justify-center bg-[#FFFFFF] border border-[#344C43]/15 rounded-xl overflow-hidden relative">
        <video
          ref={videoRef}
          src={VIDEO_SRC}
          controls
          playsInline
          preload="auto"
          onPlay={() => {
            setNeedsInteraction(false);
            setHasEnded(false);
          }}
          onEnded={() => setHasEnded(true)}
          className="w-full h-full max-h-full object-contain bg-white"
        />

        {needsInteraction && (
          <div className="absolute inset-0 bg-[#292E2B]/35 backdrop-blur-[2px] flex items-center justify-center p-4">
            <button
              type="button"
              onClick={handlePlayWithSound}
              className="px-6 py-3.5 rounded-xl bg-[#344C43] text-[#FCF8F1] hover:bg-[#C96F50] transition-colors shadow-lg flex items-center gap-2.5 text-sm font-semibold cursor-pointer"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Play Ending Video with Sound</span>
            </button>
          </div>
        )}

        {hasEnded && !needsInteraction && (
          <div className="absolute bottom-14 right-4">
            <button
              type="button"
              onClick={handleReplay}
              className="px-4 py-2 rounded-lg bg-[#344C43]/90 text-[#FCF8F1] hover:bg-[#344C43] text-xs font-semibold flex items-center gap-1.5 shadow-md cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Watch Again</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
