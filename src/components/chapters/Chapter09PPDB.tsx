import React, { useState } from 'react';
import { 
  UserCheck, 
  Award, 
  Users, 
  ClipboardCheck, 
  Smile, 
  MessageCircle, 
  CreditCard, 
  ShieldCheck, 
  CheckCircle2,
  ArrowRight
} from 'lucide-react';
import { PPDB_DATA } from '../../data/schoolData';
import { playChime } from '../../utils/soundEffects';

export const Chapter09PPDB: React.FC = () => {
  const [activePathway, setActivePathway] = useState<string>('regular');
  const [activeStep, setActiveStep] = useState<number>(2); // Default highlight step 2 (Ramah Anak)

  const selectedPathway = PPDB_DATA.pathways.find(p => p.id === activePathway) || PPDB_DATA.pathways[0];

  const getStepIcon = (step: number) => {
    switch (step) {
      case 1: return ClipboardCheck;
      case 2: return Smile;
      case 3: return MessageCircle;
      default: return CheckCircle2;
    }
  };

  return (
    <section 
      id="chapter-09"
      className="py-24 px-6 lg:px-8 bg-[#F5F1E7] text-[#171717] border-b border-[#174C35]/15"
    >
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="max-w-3xl space-y-3">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#174C35] font-semibold">
            <span>Bab 09</span>
            <span aria-hidden="true">·</span>
            <span>Student Admission & Finance</span>
            <span aria-hidden="true">·</span>
            <span>PPDB & Tata Keuangan</span>
          </div>
          <h2 className="font-editorial text-4xl sm:text-5xl font-bold tracking-tight text-[#174C35]">
            Penerimaan Peserta Didik Baru & Tata Keuangan
          </h2>
          <p className="text-base text-stone-700 leading-relaxed max-w-2xl">
            Proses seleksi transparan yang menaruh empati pada psikologis anak, memadukan asesmen ramah anak tanpa tes calistung yang membebani, didukung sistem keuangan perbankan syariah.
          </p>
        </div>

        {/* 3 Jalur Penerimaan (Pathways) Interactive Switcher */}
        <div className="space-y-6">
          <div className="flex items-center justify-between border-b border-[#174C35]/15 pb-4">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-[#174C35] font-semibold">
                Tiga Jalur Masuk Resmi
              </span>
              <h3 className="font-editorial text-2xl font-bold text-[#174C35] mt-0.5">
                Pilihan Jalur Pendaftaran
              </h3>
            </div>
            <span className="text-xs text-stone-500 hidden sm:inline">
              Pilih jalur untuk melihat kriteria penerimaan
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {PPDB_DATA.pathways.map((pathway) => {
              const isSelected = pathway.id === activePathway;
              return (
                <button
                  key={pathway.id}
                  onClick={() => {
                    playChime('advance');
                    setActivePathway(pathway.id);
                  }}
                  className={`p-6 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                    isSelected
                      ? 'bg-[#174C35] text-white border-[#174C35] shadow-lg scale-[1.01]'
                      : 'bg-white hover:bg-white/90 text-[#171717] border-stone-200'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className={`font-mono text-xs font-bold uppercase tracking-wider ${
                        isSelected ? 'text-[#D8A33E]' : 'text-stone-500'
                      }`}>
                        Jalur Seleksi
                      </span>
                      {pathway.id === 'prestasi' && (
                        <Award className={`w-4 h-4 ${isSelected ? 'text-[#D8A33E]' : 'text-[#174C35]'}`} />
                      )}
                    </div>
                    <div className={`font-editorial text-2xl font-bold ${
                      isSelected ? 'text-white' : 'text-[#174C35]'
                    }`}>
                      {pathway.title}
                    </div>
                    <p className={`text-xs sm:text-sm leading-relaxed ${
                      isSelected ? 'text-white/80' : 'text-stone-600'
                    }`}>
                      {pathway.desc}
                    </p>
                  </div>

                  <div className={`mt-6 pt-3 text-xs border-t ${
                    isSelected ? 'border-white/20 text-[#D8A33E]' : 'border-stone-100 text-[#174C35] font-medium'
                  }`}>
                    {pathway.criteria}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3 Animated Steps Timeline (Tahapan Seleksi) */}
        <div className="bg-white rounded-3xl p-8 sm:p-10 border border-stone-200 shadow-sm space-y-8">
          <div className="border-b border-stone-200 pb-4">
            <span className="text-xs font-mono uppercase tracking-widest text-[#174C35] font-semibold">
              Tahapan Seleksi Terstruktur
            </span>
            <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-[#174C35] mt-1">
              Alur Penerimaan Peserta Didik Baru
            </h3>
            <p className="text-xs text-stone-600 mt-1">
              Pendekatan asesmen ramah anak yang menitikberatkan pada observasi kesiapan belajar dan dialog sinergis dengan orang tua.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
            {PPDB_DATA.steps.map((stepItem) => {
              const IconComp = getStepIcon(stepItem.step);
              const isActive = activeStep === stepItem.step;

              return (
                <div
                  key={stepItem.step}
                  onClick={() => {
                    playChime('advance');
                    setActiveStep(stepItem.step);
                  }}
                  className={`p-6 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                    isActive
                      ? 'bg-[#F5F1E7] border-[#174C35] shadow-md ring-1 ring-[#174C35]'
                      : 'bg-stone-50 hover:bg-stone-100/70 border-stone-200'
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="w-10 h-10 rounded-xl bg-[#174C35] text-white flex items-center justify-center font-mono font-bold text-sm">
                        0{stepItem.step}
                      </div>
                      <IconComp className={`w-5 h-5 ${stepItem.step === 2 ? 'text-amber-600' : 'text-[#174C35]'}`} />
                    </div>

                    <div>
                      <div className="font-editorial text-xl font-bold text-stone-900">
                        {stepItem.title}
                      </div>
                      <div className="text-xs font-mono text-[#174C35] font-medium mt-0.5">
                        {stepItem.channel}
                      </div>
                    </div>

                    <p className="text-xs text-stone-600 leading-relaxed">
                      {stepItem.detail}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-stone-200/60 text-[11px] font-semibold text-[#174C35]">
                    {stepItem.step === 2 ? 'Pedoman Ramah Anak (Anti-Calistung Beban)' : 'Prosedur Terstandarisasi'}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Financial Administration Box (Perbankan Syariah) */}
        <div className="bg-[#174C35] text-[#F5F1E7] rounded-3xl p-8 sm:p-10 shadow-xl space-y-6">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-[#D8A33E]/20 text-[#D8A33E]">
              <CreditCard className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-[#D8A33E]">
                Akuntabilitas Keuangan Lembaga
              </span>
              <h3 className="font-editorial text-2xl sm:text-3xl font-bold">
                {PPDB_DATA.financialAdmin.title}
              </h3>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-white/85 leading-relaxed max-w-3xl">
            {PPDB_DATA.financialAdmin.summary}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
            {PPDB_DATA.financialAdmin.features.map((feature, idx) => (
              <div key={idx} className="p-4 bg-white/5 rounded-xl border border-white/10 flex items-start gap-2.5 text-xs text-white/90">
                <ShieldCheck className="w-4 h-4 text-[#D8A33E] shrink-0 mt-0.5" />
                <span>{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
