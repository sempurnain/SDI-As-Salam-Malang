import React from 'react';
import { 
  ArrowUp, 
  ExternalLink, 
  Award, 
  BookOpen, 
  Building2, 
  HeartHandshake, 
  Sparkles,
  School
} from 'lucide-react';
import { SCHOOL_IDENTITY, OFFICIAL_LINKS } from '../../data/schoolData';
import { SCHOOL_IMAGES } from '../../assets/images';
import { playChime } from '../../utils/soundEffects';

interface Chapter10ClosingProps {
  onBackToTop: () => void;
  onOpenSummary: () => void;
}

export const Chapter10Closing: React.FC<Chapter10ClosingProps> = ({
  onBackToTop,
  onOpenSummary
}) => {
  return (
    <footer 
      id="chapter-10"
      className="relative bg-[#171717] text-white pt-24 pb-20 px-6 lg:px-8 border-t border-white/10 overflow-hidden"
    >
      {/* Background ambient lighting */}
      <div className="absolute inset-0 z-0 opacity-15 pointer-events-none">
        <img
          src={SCHOOL_IMAGES.heroCampus}
          alt="SD Islam As-Salam Malang"
          className="w-full h-full object-cover filter blur-md"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-[#171717]/90" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto space-y-20">
        {/* Main Closing Dramatic Section */}
        <div className="text-center max-w-4xl mx-auto space-y-8">
          <div className="flex items-center justify-center gap-2 text-xs font-mono uppercase tracking-[0.25em] text-[#D8A33E]">
            <span>Bab 10</span>
            <span aria-hidden="true">·</span>
            <span>Penutup Laporan Tahunan</span>
            <span aria-hidden="true">·</span>
            <span>Refleksi Keunggulan</span>
          </div>

          <h2 className="font-editorial text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-[#F5F1E7] leading-tight text-balance">
            "Growing with Values, Leading with Excellence."
          </h2>

          <div className="space-y-4 max-w-2xl mx-auto text-white/80 text-sm sm:text-base leading-relaxed">
            <p>
              SD Islam As-Salam Malang senantiasa melangkah dengan keteguhan tekad membina anak didik yang berpegang teguh pada tuntunan Al-Qur'an dan As-Sunnah, berwawasan ilmiah modern, dan siap mengabdi bagi kemaslahatan umat dan bangsa.
            </p>
            <div className="pt-2 font-editorial text-2xl italic text-[#D8A33E]">
              "{SCHOOL_IDENTITY.motto}"
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <button
              onClick={() => {
                playChime('advance');
                onBackToTop();
              }}
              className="px-6 py-3.5 bg-[#174C35] hover:bg-[#1f6647] text-white font-semibold text-xs rounded-xl transition-all shadow-lg flex items-center gap-2.5 border border-[#D8A33E]/30"
            >
              <ArrowUp className="w-4 h-4 text-[#D8A33E]" />
              <span>Kembali ke Awal Laporan</span>
            </button>

            <button
              onClick={() => {
                playChime('open');
                onOpenSummary();
              }}
              className="px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white font-semibold text-xs rounded-xl transition-all border border-white/20"
            >
              Buka Lembar Ringkasan Eksekutif (PDF)
            </button>
          </div>
        </div>

        {/* Official References Strip */}
        <div className="border-t border-white/15 pt-12 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <span className="text-xs font-mono uppercase tracking-widest text-[#D8A33E]">
              Tautan & Referensi Resmi Sumber Data
            </span>
            <span className="text-xs text-white/50">
              Sinkronisasi Pangkalan Data Nasional Kemendikbudristek & Kemenag RI
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {OFFICIAL_LINKS.map((link, idx) => (
              <a
                key={idx}
                href={link.url}
                target="_blank"
                rel="noreferrer noopener"
                className="p-5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[#D8A33E]/50 transition-all group block"
              >
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <span className="text-[11px] font-mono text-[#D8A33E] uppercase tracking-wider block">
                      {link.label}
                    </span>
                    <div className="font-semibold text-sm text-white group-hover:text-[#D8A33E] transition-colors">
                      {link.target}
                    </div>
                    <p className="text-xs text-white/60">
                      {link.desc}
                    </p>
                  </div>
                  <ExternalLink className="w-4 h-4 text-white/40 group-hover:text-[#D8A33E] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Academic Presentation Credential Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/60">
          <div className="flex items-center gap-2">
            <span className="font-editorial text-lg text-white font-bold">{SCHOOL_IDENTITY.name}</span>
            <span aria-hidden="true">·</span>
            <span>{SCHOOL_IDENTITY.foundation}</span>
          </div>
          <div>
            Media Presentasi Akademik Interaktif · Manajemen Pendidikan Dasar Islam
          </div>
        </div>
      </div>
    </footer>
  );
};
