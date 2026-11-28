import React, { useState } from 'react';
import { 
  BookOpen, 
  Sparkles, 
  Trophy, 
  Compass, 
  Users, 
  GraduationCap, 
  Map, 
  ShieldCheck, 
  ArrowRight,
  X,
  CheckCircle2,
  Filter
} from 'lucide-react';
import { EXCELLENCE_PROGRAMS, PROGRAM_ANALYSIS, ExcellenceProgram } from '../../data/schoolData';
import { SCHOOL_IMAGES } from '../../assets/images';
import { playChime } from '../../utils/soundEffects';

export const Chapter07ExcellencePrograms: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'quran' | 'academic' | 'character' | 'talent'>('all');
  const [selectedProgram, setSelectedProgram] = useState<ExcellenceProgram | null>(null);

  const filteredPrograms = filter === 'all' 
    ? EXCELLENCE_PROGRAMS 
    : EXCELLENCE_PROGRAMS.filter(p => p.category === filter);

  const getProgramIcon = (id: string) => {
    switch (id) {
      case 'prog-1':
      case 'prog-2':
      case 'prog-3':
        return BookOpen;
      case 'prog-4':
      case 'prog-5':
        return Trophy;
      case 'prog-6':
      case 'prog-9':
        return Compass;
      case 'prog-7':
      case 'prog-8':
        return GraduationCap;
      default:
        return Sparkles;
    }
  };

  const getProgramImage = (id: string) => {
    switch (id) {
      case 'prog-1':
      case 'prog-2':
      case 'prog-3':
        return SCHOOL_IMAGES.mosqueSpiritual;
      case 'prog-7':
      case 'prog-8':
        return SCHOOL_IMAGES.libraryStemLab;
      default:
        return SCHOOL_IMAGES.learningClassroomTech;
    }
  };

  return (
    <section 
      id="chapter-07"
      className="py-24 px-6 lg:px-8 bg-[#F5F1E7] text-[#171717] border-b border-[#174C35]/15"
    >
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="max-w-3xl space-y-3">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#174C35] font-semibold">
            <span>Bab 07</span>
            <span aria-hidden="true">·</span>
            <span>Educational Excellence Programs</span>
            <span aria-hidden="true">·</span>
            <span>Kurikulum Khas</span>
          </div>
          <h2 className="font-editorial text-4xl sm:text-5xl font-bold tracking-tight text-[#174C35]">
            9 Program Unggulan Berkelanjutan
          </h2>
          <p className="text-base text-stone-700 leading-relaxed max-w-2xl">
            Integrasi harmonis antara keagamaan Al-Qur'an, pengasahan bakat multitalenta, kepemimpinan karakter, dan wawasan akademik kontekstual.
          </p>
        </div>

        {/* Category Filter Controls */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          <div className="flex items-center gap-1.5 p-1 bg-stone-200/80 rounded-xl">
            <button
              onClick={() => {
                playChime('advance');
                setFilter('all');
              }}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-all whitespace-nowrap cursor-pointer ${
                filter === 'all'
                  ? 'bg-[#174C35] text-white shadow-sm'
                  : 'text-stone-700 hover:text-stone-900'
              }`}
            >
              Semua (9 Program)
            </button>
            <button
              onClick={() => {
                playChime('advance');
                setFilter('quran');
              }}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-all whitespace-nowrap cursor-pointer ${
                filter === 'quran'
                  ? 'bg-[#174C35] text-white shadow-sm'
                  : 'text-stone-700 hover:text-stone-900'
              }`}
            >
              Al-Qur'an & Tahfidz
            </button>
            <button
              onClick={() => {
                playChime('advance');
                setFilter('talent');
              }}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-all whitespace-nowrap cursor-pointer ${
                filter === 'talent'
                  ? 'bg-[#174C35] text-white shadow-sm'
                  : 'text-stone-700 hover:text-stone-900'
              }`}
            >
              Minat & Bakat
            </button>
            <button
              onClick={() => {
                playChime('advance');
                setFilter('character');
              }}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-all whitespace-nowrap cursor-pointer ${
                filter === 'character'
                  ? 'bg-[#174C35] text-white shadow-sm'
                  : 'text-stone-700 hover:text-stone-900'
              }`}
            >
              Karakter & Kepemimpinan
            </button>
            <button
              onClick={() => {
                playChime('advance');
                setFilter('academic');
              }}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-all whitespace-nowrap cursor-pointer ${
                filter === 'academic'
                  ? 'bg-[#174C35] text-white shadow-sm'
                  : 'text-stone-700 hover:text-stone-900'
              }`}
            >
              Wawasan & Eksternal
            </button>
          </div>
        </div>

        {/* 9 Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPrograms.map((prog) => {
            const IconComponent = getProgramIcon(prog.id);
            const cardImg = getProgramImage(prog.id);

            return (
              <div
                key={prog.id}
                onClick={() => {
                  playChime('open');
                  setSelectedProgram(prog);
                }}
                className="bg-white rounded-2xl border border-stone-200/90 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group cursor-pointer flex flex-col justify-between hover:-translate-y-1"
              >
                <div>
                  {/* Visual Header */}
                  <div className="h-44 relative overflow-hidden bg-stone-100">
                    <img
                      src={cardImg}
                      alt={prog.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    
                    {/* Program Number Indicator */}
                    <div className="absolute top-3 left-3 bg-[#174C35]/90 backdrop-blur-sm text-[#D8A33E] font-mono text-xs font-bold px-2.5 py-1 rounded-md">
                      PROGRAM {prog.number}
                    </div>

                    <div className="absolute bottom-3 left-4 right-4 text-white">
                      <div className="flex items-center gap-2">
                        <IconComponent className="w-4 h-4 text-[#D8A33E]" />
                        <span className="font-editorial text-lg font-bold truncate">
                          {prog.title}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 space-y-3">
                    <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                      {prog.shortDesc}
                    </p>
                    <div className="pt-2 text-[11px] font-medium text-[#174C35] flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#D8A33E]" />
                      <span>{prog.keyImpact}</span>
                    </div>
                  </div>
                </div>

                {/* Footer Action */}
                <div className="px-6 py-3.5 bg-stone-50 border-t border-stone-100 flex items-center justify-between text-xs text-[#174C35] font-semibold group-hover:bg-[#174C35]/5 transition-colors">
                  <span>Telusuri Rincian Program</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Academic Program Analysis Banner */}
        <div className="bg-[#174C35] text-[#F5F1E7] rounded-3xl p-8 sm:p-10 shadow-xl space-y-6">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#D8A33E]" />
            <h3 className="font-editorial text-2xl font-bold">
              Analisis Kurikulum & Pedagogi Program Pendidikan
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs sm:text-sm text-white/85">
            {PROGRAM_ANALYSIS.map((item, idx) => (
              <div key={idx} className="space-y-2 border-l-2 border-[#D8A33E]/50 pl-4">
                <div className="font-bold text-white text-base">{item.title}</div>
                <p className="leading-relaxed text-white/80">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Program Detail Deep-Dive Modal */}
      {selectedProgram && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
          <div className="relative w-full max-w-xl bg-white text-[#171717] rounded-2xl shadow-2xl border border-stone-200 overflow-hidden flex flex-col">
            <div className="h-48 relative overflow-hidden bg-[#174C35]">
              <img
                src={getProgramImage(selectedProgram.id)}
                alt={selectedProgram.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#174C35] via-[#174C35]/70 to-transparent" />
              
              <button
                onClick={() => setSelectedProgram(null)}
                className="absolute top-4 right-4 p-1.5 rounded-full bg-black/40 text-white hover:bg-black/60 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="absolute bottom-4 left-6 right-6 text-white">
                <span className="text-xs font-mono uppercase tracking-widest text-[#D8A33E]">
                  Program Unggulan {selectedProgram.number}
                </span>
                <h3 className="font-editorial text-2xl font-bold mt-0.5">
                  {selectedProgram.title}
                </h3>
              </div>
            </div>

            <div className="p-6 space-y-4 text-sm">
              <div className="space-y-1">
                <span className="text-xs font-mono uppercase tracking-wider text-stone-500 font-semibold">
                  Deskripsi Pelaksanaan:
                </span>
                <p className="text-stone-800 leading-relaxed">
                  {selectedProgram.fullDesc}
                </p>
              </div>

              <div className="p-4 bg-[#F5F1E7] rounded-xl border border-[#174C35]/15 space-y-1 text-xs">
                <span className="font-semibold text-[#174C35]">Dampak Capaian Utama:</span>
                <p className="text-stone-700">{selectedProgram.keyImpact}</p>
              </div>
            </div>

            <div className="px-6 py-3.5 bg-stone-50 border-t border-stone-200 flex justify-end">
              <button
                onClick={() => setSelectedProgram(null)}
                className="px-4 py-1.5 bg-[#174C35] hover:bg-[#123d2a] text-white font-medium text-xs rounded-lg transition-colors"
              >
                Tutup Rincian
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
