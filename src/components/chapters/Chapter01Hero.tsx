import React from 'react';
import { ChevronDown, Sparkles, ArrowRight, ShieldCheck, Award } from 'lucide-react';
import { SCHOOL_IDENTITY } from '../../data/schoolData';
import { SCHOOL_IMAGES } from '../../assets/images';
import { playChime } from '../../utils/soundEffects';

interface Chapter01HeroProps {
  onExplore: () => void;
  onOpenPresentation: () => void;
}

export const Chapter01Hero: React.FC<Chapter01HeroProps> = ({
  onExplore,
  onOpenPresentation
}) => {
  return (
    <section 
      id="chapter-01"
      className="relative min-h-[92vh] flex items-center justify-center overflow-hidden bg-[#174C35] text-white"
    >
      {/* Background Photography with Measured Scrim */}
      <div className="absolute inset-0 z-0">
        <img
          src={SCHOOL_IMAGES.heroCampus}
          alt="Gedung Kampus SD Islam As-Salam Malang"
          className="w-full h-full object-cover object-center scale-105 transition-transform duration-1000 ease-out"
          referrerPolicy="no-referrer"
        />
        {/* Measured curatorial scrim */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#174C35] via-[#174C35]/85 to-[#174C35]/65 mix-blend-multiply" />
        <div className="absolute inset-0 bg-radial from-transparent via-black/40 to-black/80" />
      </div>

      {/* Decorative Subtle Grid Lines for Editorial Structure */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-10">
        <div className="max-w-7xl mx-auto h-full border-x border-white/40 grid grid-cols-4 divide-x divide-white/20" />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 py-20 text-center flex flex-col items-center">
        {/* Editorial Subdued Header Kicker */}
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.25em] text-[#D8A33E] mb-6">
          <span>Laporan Tahunan & Profil Mutu Pendidikan</span>
          <span aria-hidden="true">·</span>
          <span>Kota Malang</span>
          <span aria-hidden="true">·</span>
          <span>Tahun Akademik</span>
        </div>

        {/* Large Editorial Title */}
        <h1 className="font-editorial text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tight text-[#F5F1E7] leading-none mb-4 text-balance">
          AS-SALAM
        </h1>

        {/* Subtitle with High-Contrast Editorial Styling */}
        <div className="max-w-2xl mx-auto space-y-3 mb-8">
          <p className="font-editorial text-2xl sm:text-3xl italic text-[#D8A33E] font-medium tracking-wide">
            A Journey of Educational Excellence
          </p>
          <p className="text-sm sm:text-base text-white/90 font-light leading-relaxed max-w-xl mx-auto">
            Interactive School Profile & Educational Management Report
          </p>
        </div>

        {/* Institutional Identity Tagline */}
        <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-white/80 font-medium mb-12">
          <span>{SCHOOL_IDENTITY.name}</span>
          <span aria-hidden="true">·</span>
          <span>{SCHOOL_IDENTITY.foundation}</span>
          <span aria-hidden="true">·</span>
          <span>Lowokwaru, Kota Malang</span>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <button
            onClick={() => {
              playChime('advance');
              onExplore();
            }}
            className="group px-7 py-3.5 bg-[#D8A33E] hover:bg-[#c69331] text-[#171717] font-semibold text-sm rounded-xl transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-3"
          >
            <span>Jelajahi Laporan Tahunan</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={() => {
              playChime('open');
              onOpenPresentation();
            }}
            className="px-7 py-3.5 bg-white/10 hover:bg-white/20 text-white font-semibold text-sm rounded-xl transition-all border border-white/20 backdrop-blur-sm flex items-center gap-2"
          >
            <span>Mulai Presentasi Dosen</span>
          </button>
        </div>

        {/* School Motto Callout at Bottom of Hero */}
        <div className="mt-16 pt-8 border-t border-white/15 w-full max-w-lg">
          <span className="text-[11px] font-mono uppercase tracking-widest text-[#D8A33E]">
            Motto Sekolah
          </span>
          <p className="font-editorial text-xl italic text-[#F5F1E7] mt-1">
            "{SCHOOL_IDENTITY.motto}"
          </p>
        </div>
      </div>

      {/* Down Scroll Indicator */}
      <button 
        onClick={() => {
          playChime('advance');
          onExplore();
        }}
        aria-label="Gulir ke bab berikutnya"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 text-white/60 hover:text-white transition-colors animate-bounce p-2"
      >
        <ChevronDown className="w-5 h-5" />
      </button>
    </section>
  );
};
