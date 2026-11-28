import React, { useState } from 'react';
import { 
  Compass, 
  Target, 
  Lightbulb, 
  CheckCircle2, 
  ArrowUpRight,
  Sparkles,
  Layers
} from 'lucide-react';
import { VISION, MISSIONS, VISION_MISSION_ANALYSIS } from '../../data/schoolData';
import { playChime } from '../../utils/soundEffects';

export const Chapter04VisionMission: React.FC = () => {
  const [selectedMission, setSelectedMission] = useState<number | null>(0);

  return (
    <section 
      id="chapter-04"
      className="py-24 px-6 lg:px-8 bg-[#174C35] text-white border-b border-[#174C35]/20 relative overflow-hidden"
    >
      {/* Subtle background ambient motif */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#D8A33E]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-black/20 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto space-y-20">
        {/* Section Kicker */}
        <div className="max-w-3xl space-y-3">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#D8A33E]">
            <span>Bab 04</span>
            <span aria-hidden="true">·</span>
            <span>Vision & Mission</span>
            <span aria-hidden="true">·</span>
            <span>Arah Strategis Pendidikan</span>
          </div>
          <h2 className="font-editorial text-4xl sm:text-5xl font-bold tracking-tight text-[#F5F1E7]">
            Visi dan Misi Kelembagaan
          </h2>
          <p className="text-base text-white/80 leading-relaxed max-w-2xl">
            Landasan filosofis dan komitmen operasional SD Islam As-Salam Malang dalam mencetak insan kamil yang siap menghadapi tantangan zaman.
          </p>
        </div>

        {/* Dramatic Typography Section: Vision */}
        <div className="bg-white/5 border border-white/15 backdrop-blur-md rounded-3xl p-8 sm:p-12 lg:p-16 relative">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#D8A33E] mb-6">
            <Compass className="w-4 h-4 text-[#D8A33E]" />
            <span>Visi Utama Sekolah</span>
          </div>

          <blockquote className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-semibold italic text-[#F5F1E7] leading-tight text-balance">
            "{VISION}"
          </blockquote>

          <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center gap-6 text-xs text-white/70">
            <span className="flex items-center gap-1.5 font-medium text-[#D8A33E]">
              <CheckCircle2 className="w-4 h-4" /> Bertaqwa & Berakhlak Mulia
            </span>
            <span className="flex items-center gap-1.5 font-medium text-[#D8A33E]">
              <CheckCircle2 className="w-4 h-4" /> Cerdas & Mandiri
            </span>
            <span className="flex items-center gap-1.5 font-medium text-[#D8A33E]">
              <CheckCircle2 className="w-4 h-4" /> Berwawasan Global
            </span>
          </div>
        </div>

        {/* 5 Missions Interactive Cards */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/15 pb-4">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-[#D8A33E]">
                Lima Pilar Misi Pendidikan
              </span>
              <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-white mt-0.5">
                Misi Operasional Sekolah
              </h3>
            </div>
            <span className="text-xs text-white/60">
              Pilih kartu untuk menelusuri implikasi penerapannya
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {MISSIONS.map((m, idx) => {
              const isSelected = selectedMission === idx;
              return (
                <div
                  key={m.id}
                  onClick={() => {
                    playChime('advance');
                    setSelectedMission(isSelected ? null : idx);
                  }}
                  className={`cursor-pointer p-6 rounded-2xl transition-all duration-300 border flex flex-col justify-between group ${
                    isSelected
                      ? 'bg-white text-[#171717] border-white shadow-xl scale-[1.02]'
                      : 'bg-white/5 hover:bg-white/10 text-white border-white/10 hover:border-white/30'
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className={`font-mono text-xs font-bold px-2 py-0.5 rounded ${
                        isSelected ? 'bg-[#174C35] text-white' : 'bg-white/10 text-[#D8A33E]'
                      }`}>
                        Misi 0{idx + 1}
                      </span>
                      <ArrowUpRight className={`w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                        isSelected ? 'text-[#174C35]' : 'text-white/40'
                      }`} />
                    </div>

                    <h4 className={`font-editorial text-xl font-bold ${
                      isSelected ? 'text-[#174C35]' : 'text-[#F5F1E7]'
                    }`}>
                      {m.title}
                    </h4>

                    <p className={`text-xs sm:text-sm leading-relaxed ${
                      isSelected ? 'text-stone-700' : 'text-white/80'
                    }`}>
                      {m.text}
                    </p>
                  </div>

                  <div className={`mt-6 pt-3 text-[11px] font-medium border-t ${
                    isSelected ? 'border-stone-200 text-[#174C35]' : 'border-white/10 text-white/50'
                  }`}>
                    {isSelected ? 'Sedang Dipilih' : 'Klik untuk fokus'}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Pedagogical Document Analysis */}
        <div className="bg-[#171717]/60 backdrop-blur-md rounded-2xl p-8 border border-white/10 space-y-6">
          <div className="flex items-center gap-2">
            <Layers className="w-5 h-5 text-[#D8A33E]" />
            <h3 className="font-editorial text-2xl font-bold text-[#F5F1E7]">
              Analisis Visi dan Misi Pendidikan
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {VISION_MISSION_ANALYSIS.map((item, idx) => (
              <div key={idx} className="space-y-2 border-l-2 border-[#D8A33E]/40 pl-4">
                <div className="font-bold text-sm text-[#D8A33E]">
                  {item.title}
                </div>
                <p className="text-xs text-white/80 leading-relaxed">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
