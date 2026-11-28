import React, { useEffect } from 'react';
import { 
  ChevronLeft, 
  ChevronRight, 
  X, 
  Maximize, 
  Minimize, 
  Volume2, 
  VolumeX, 
  Sparkles,
  BookOpen
} from 'lucide-react';
import { REPORT_CHAPTERS, SCHOOL_IDENTITY } from '../data/schoolData';
import { playChime, toggleSound, isSoundEnabled } from '../utils/soundEffects';

interface PresentationOverlayProps {
  isOpen: boolean;
  activeChapterIndex: number;
  onSelectChapter: (index: number) => void;
  onClose: () => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
}

export const PresentationOverlay: React.FC<PresentationOverlayProps> = ({
  isOpen,
  activeChapterIndex,
  onSelectChapter,
  onClose,
  isFullscreen,
  onToggleFullscreen
}) => {
  const [soundOn, setSoundOn] = React.useState(isSoundEnabled());

  const currentChapter = REPORT_CHAPTERS[activeChapterIndex] || REPORT_CHAPTERS[0];

  const handlePrev = () => {
    if (activeChapterIndex > 0) {
      playChime('advance');
      onSelectChapter(activeChapterIndex - 1);
    }
  };

  const handleNext = () => {
    if (activeChapterIndex < REPORT_CHAPTERS.length - 1) {
      playChime('advance');
      onSelectChapter(activeChapterIndex + 1);
    }
  };

  const handleSound = () => {
    const s = toggleSound();
    setSoundOn(s);
  };

  if (!isOpen) return null;

  return (
    <div 
      role="dialog"
      aria-modal="true"
      aria-label="Mode Presentasi Interaktif"
      className="fixed inset-x-0 bottom-0 z-50 pointer-events-none"
    >
      {/* Top Floating Presentation HUD bar */}
      <div className="fixed top-4 left-1/2 -translate-x-1/2 pointer-events-auto bg-[#174C35]/95 text-white backdrop-blur-md px-5 py-2.5 rounded-full shadow-2xl border border-[#D8A33E]/40 flex items-center gap-4 text-xs z-50">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#D8A33E] animate-ping" />
          <span className="font-mono uppercase tracking-wider text-[#D8A33E] font-bold">
            Mode Presentasi
          </span>
        </div>

        <span className="text-white/40">|</span>

        <span className="font-medium text-white/90">
          Slide {activeChapterIndex + 1} dari {REPORT_CHAPTERS.length} : {currentChapter.title}
        </span>

        <span className="text-white/40">|</span>

        <div className="flex items-center gap-1.5">
          <button
            onClick={handleSound}
            className="p-1 rounded-full hover:bg-white/10 text-white/80 hover:text-white"
            title="Suara"
          >
            {soundOn ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5 text-white/40" />}
          </button>
          <button
            onClick={onToggleFullscreen}
            className="p-1 rounded-full hover:bg-white/10 text-white/80 hover:text-white"
            title={isFullscreen ? 'Keluar Layar Penuh' : 'Layar Penuh'}
          >
            {isFullscreen ? <Minimize className="w-3.5 h-3.5" /> : <Maximize className="w-3.5 h-3.5" />}
          </button>
          <button
            onClick={onClose}
            className="p-1 rounded-full hover:bg-red-500/80 text-white/80 hover:text-white transition-colors"
            title="Keluar Mode Presentasi (Esc)"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Side Slide Controls for Large Screen Projector Clickers */}
      <button
        onClick={handlePrev}
        disabled={activeChapterIndex === 0}
        aria-label="Slide Sebelumnya"
        className="fixed left-4 top-1/2 -translate-y-1/2 pointer-events-auto p-3.5 rounded-full bg-[#171717]/80 hover:bg-[#174C35] text-white shadow-xl border border-white/20 disabled:opacity-20 disabled:hover:bg-[#171717]/80 transition-all hover:scale-110 active:scale-95"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      <button
        onClick={handleNext}
        disabled={activeChapterIndex === REPORT_CHAPTERS.length - 1}
        aria-label="Slide Selanjutnya"
        className="fixed right-4 top-1/2 -translate-y-1/2 pointer-events-auto p-3.5 rounded-full bg-[#171717]/80 hover:bg-[#174C35] text-white shadow-xl border border-white/20 disabled:opacity-20 disabled:hover:bg-[#171717]/80 transition-all hover:scale-110 active:scale-95"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Floating Keyboard Shortcut Hints Footer */}
      <div className="fixed bottom-3 right-4 pointer-events-auto hidden md:flex items-center gap-2 text-[11px] text-white/80 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10">
        <span className="font-mono text-[#D8A33E]">[← / →]</span> Navigasi
        <span className="text-white/30">·</span>
        <span className="font-mono text-[#D8A33E]">[F]</span> Fullscreen
        <span className="text-white/30">·</span>
        <span className="font-mono text-[#D8A33E]">[Esc]</span> Keluar
      </div>
    </div>
  );
};
