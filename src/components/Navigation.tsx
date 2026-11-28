import React, { useState } from 'react';
import { 
  Maximize2, 
  ChevronLeft, 
  ChevronRight, 
  Volume2, 
  VolumeX, 
  FileText, 
  Menu, 
  X,
  Compass
} from 'lucide-react';
import { REPORT_CHAPTERS, SCHOOL_IDENTITY } from '../data/schoolData';
import { playChime, toggleSound, isSoundEnabled } from '../utils/soundEffects';

interface NavigationProps {
  activeChapterIndex: number;
  onSelectChapter: (index: number) => void;
  onTogglePresentation: () => void;
  onOpenSummary: () => void;
  isPresentationMode: boolean;
  progressPercent: number;
}

export const Navigation: React.FC<NavigationProps> = ({
  activeChapterIndex,
  onSelectChapter,
  onTogglePresentation,
  onOpenSummary,
  isPresentationMode,
  progressPercent
}) => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [soundOn, setSoundOn] = useState(isSoundEnabled());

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

  const handleSoundToggle = () => {
    const newState = toggleSound();
    setSoundOn(newState);
    if (newState) playChime('open');
  };

  const currentChapter = REPORT_CHAPTERS[activeChapterIndex] || REPORT_CHAPTERS[0];

  return (
    <>
      {/* Zone 1, 2, 3: Clean Top Bar Contract */}
      <header className="sticky top-0 z-40 bg-[#F5F1E7]/95 backdrop-blur-md border-b border-[#174C35]/15 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark (Single text element in display face) */}
          <button 
            onClick={() => onSelectChapter(0)}
            className="text-left group cursor-pointer"
          >
            <span className="font-editorial text-xl sm:text-2xl font-bold tracking-tight text-[#174C35] group-hover:text-[#D8A33E] transition-colors whitespace-nowrap shrink-0">
              {SCHOOL_IDENTITY.name}
            </span>
          </button>

          {/* Zone 2: 4-5 single-line nav links */}
          <nav className="hidden lg:flex items-center gap-7 text-xs font-semibold uppercase tracking-wider text-[#171717]/80">
            <button
              onClick={() => onSelectChapter(1)}
              className="hover:text-[#174C35] transition-colors pb-0.5 border-b-2 border-transparent hover:border-[#D8A33E] whitespace-nowrap shrink-0"
            >
              Statistik
            </button>
            <button
              onClick={() => onSelectChapter(2)}
              className="hover:text-[#174C35] transition-colors pb-0.5 border-b-2 border-transparent hover:border-[#D8A33E] whitespace-nowrap shrink-0"
            >
              Profil & Sejarah
            </button>
            <button
              onClick={() => onSelectChapter(3)}
              className="hover:text-[#174C35] transition-colors pb-0.5 border-b-2 border-transparent hover:border-[#D8A33E] whitespace-nowrap shrink-0"
            >
              Visi & Misi
            </button>
            <button
              onClick={() => onSelectChapter(4)}
              className="hover:text-[#174C35] transition-colors pb-0.5 border-b-2 border-transparent hover:border-[#D8A33E] whitespace-nowrap shrink-0"
            >
              Tata Kelola
            </button>
            <button
              onClick={() => onSelectChapter(6)}
              className="hover:text-[#174C35] transition-colors pb-0.5 border-b-2 border-transparent hover:border-[#D8A33E] whitespace-nowrap shrink-0"
            >
              9 Program Unggulan
            </button>
            <button
              onClick={() => onSelectChapter(7)}
              className="hover:text-[#174C35] transition-colors pb-0.5 border-b-2 border-transparent hover:border-[#D8A33E] whitespace-nowrap shrink-0"
            >
              Sarana & PPDB
            </button>
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => {
                playChime('open');
                onTogglePresentation();
              }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-white bg-[#174C35] hover:bg-[#123d2a] rounded-lg transition-all shadow-sm hover:shadow active:scale-95 whitespace-nowrap shrink-0"
              title="Aktifkan Mode Presentasi Layar Penuh"
            >
              <Maximize2 className="w-3.5 h-3.5 text-[#D8A33E]" />
              <span>{isPresentationMode ? 'Tutup Presentasi' : 'Mode Presentasi'}</span>
            </button>
          </div>
        </div>

        {/* Thin top reading progress bar */}
        <div className="w-full bg-[#174C35]/10 h-0.5">
          <div 
            className="bg-[#D8A33E] h-0.5 transition-all duration-300"
            style={{ width: `${Math.min(100, Math.max(0, progressPercent))}%` }}
          />
        </div>
      </header>

      {/* Floating Institutional Navigation Dock */}
      <aside 
        aria-label="Floating Chapter Navigation"
        className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 max-w-xl w-[94%] sm:w-auto bg-[#171717]/95 text-[#F5F1E7] backdrop-blur-md rounded-2xl px-3.5 py-2.5 shadow-2xl border border-white/10 flex items-center justify-between gap-3 sm:gap-6 text-xs transition-all duration-300"
      >
        {/* Table of contents drawer trigger */}
        <button
          onClick={() => {
            playChime('open');
            setDrawerOpen(true);
          }}
          className="flex items-center gap-1.5 text-[#D8A33E] hover:text-white transition-colors px-2 py-1 rounded-lg hover:bg-white/10 whitespace-nowrap shrink-0"
          title="Daftar Bab Laporan"
        >
          <Compass className="w-4 h-4" />
          <span className="hidden sm:inline font-semibold tracking-wide">Daftar Bab</span>
        </button>

        <div className="h-4 w-px bg-white/20 hidden sm:block" />

        {/* Current Chapter Indicator */}
        <div className="flex items-center gap-2 overflow-hidden text-center sm:text-left">
          <span className="font-mono text-[#D8A33E] font-bold text-xs shrink-0">
            {currentChapter.num}/{REPORT_CHAPTERS.length}
          </span>
          <span className="text-[#F5F1E7]/90 font-medium truncate max-w-[130px] sm:max-w-[200px]">
            {currentChapter.title}
          </span>
        </div>

        {/* Chapter Steppers */}
        <div className="flex items-center gap-1 shrink-0">
          <button
            onClick={handlePrev}
            disabled={activeChapterIndex === 0}
            className="p-1.5 rounded-lg hover:bg-white/10 text-white/80 hover:text-white disabled:opacity-30 disabled:hover:bg-transparent transition-all"
            title="Bab Sebelumnya"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={handleNext}
            disabled={activeChapterIndex === REPORT_CHAPTERS.length - 1}
            className="p-1.5 rounded-lg hover:bg-white/10 text-white/80 hover:text-white disabled:opacity-30 disabled:hover:bg-transparent transition-all"
            title="Bab Selanjutnya"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="h-4 w-px bg-white/20" />

        {/* Utility buttons */}
        <div className="flex items-center gap-1 shrink-0">
          <button
            onClick={onOpenSummary}
            className="p-1.5 rounded-lg hover:bg-white/10 text-white/80 hover:text-[#D8A33E] transition-all"
            title="Ringkasan Eksekutif & Unduh PDF"
          >
            <FileText className="w-4 h-4" />
          </button>
          <button
            onClick={handleSoundToggle}
            className="p-1.5 rounded-lg hover:bg-white/10 text-white/80 hover:text-[#D8A33E] transition-all"
            title={soundOn ? 'Matikan Suara Transisi' : 'Aktifkan Suara Transisi'}
          >
            {soundOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4 text-white/40" />}
          </button>
        </div>
      </aside>

      {/* Chapter Table of Contents Drawer Modal */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
          <div className="relative w-full max-w-2xl bg-[#F5F1E7] text-[#171717] rounded-2xl shadow-2xl border border-[#174C35]/20 overflow-hidden flex flex-col max-h-[85vh]">
            {/* Header */}
            <div className="px-6 py-4 bg-[#174C35] text-white flex items-center justify-between">
              <div>
                <span className="text-xs uppercase font-mono tracking-widest text-[#D8A33E]">Indeks Laporan Tahunan</span>
                <h3 className="font-editorial text-2xl font-bold tracking-tight">Daftar Bab & Struktur Laporan</h3>
              </div>
              <button
                onClick={() => setDrawerOpen(false)}
                className="p-1.5 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* List */}
            <div className="p-6 overflow-y-auto space-y-2">
              {REPORT_CHAPTERS.map((chap, idx) => {
                const isActive = idx === activeChapterIndex;
                return (
                  <button
                    key={chap.id}
                    onClick={() => {
                      playChime('advance');
                      onSelectChapter(idx);
                      setDrawerOpen(false);
                    }}
                    className={`w-full text-left px-4 py-3 rounded-xl flex items-center justify-between transition-all group ${
                      isActive 
                        ? 'bg-[#174C35] text-white shadow-md' 
                        : 'bg-white hover:bg-[#174C35]/10 text-[#171717] border border-[#174C35]/10'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <span className={`font-mono text-sm font-bold ${isActive ? 'text-[#D8A33E]' : 'text-[#174C35]'}`}>
                        BAB {chap.num}
                      </span>
                      <div>
                        <div className="font-semibold text-sm group-hover:translate-x-0.5 transition-transform">
                          {chap.title}
                        </div>
                        <div className={`text-xs ${isActive ? 'text-white/70' : 'text-[#171717]/60'}`}>
                          {chap.label}
                        </div>
                      </div>
                    </div>
                    <span className="text-xs font-mono font-medium opacity-60">
                      {isActive ? 'Aktif' : 'Buka →'}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Footer */}
            <div className="px-6 py-3 bg-[#174C35]/5 border-t border-[#174C35]/10 flex items-center justify-between text-xs text-[#171717]/70">
              <span>Gunakan tombol panah keyboard [← / →] untuk beralih bab cepat.</span>
              <button
                onClick={() => setDrawerOpen(false)}
                className="px-3 py-1 font-semibold text-[#174C35] hover:underline"
              >
                Tutup Indeks
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
