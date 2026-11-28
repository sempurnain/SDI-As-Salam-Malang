import React, { useState } from 'react';
import { 
  FileText, 
  Users, 
  Database, 
  CreditCard, 
  Building, 
  CheckCircle2, 
  Lightbulb, 
  Sparkles,
  Layers,
  Award
} from 'lucide-react';
import { 
  ADMIN_ASPECTS, 
  ADMIN_ANALYSIS, 
  KEY_STATISTICS,
  AdminAspect 
} from '../../data/schoolData';
import { playChime } from '../../utils/soundEffects';

export const Chapter06Administration: React.FC = () => {
  const [activeAspect, setActiveAspect] = useState<string>(ADMIN_ASPECTS[2].id); // default Kesiswaan / SIMS

  const selectedAspectData = ADMIN_ASPECTS.find(a => a.id === activeAspect) || ADMIN_ASPECTS[0];

  const getAspectIcon = (id: string) => {
    switch (id) {
      case 'persuratan': return FileText;
      case 'kepegawaian': return Users;
      case 'kesiswaan': return Database;
      case 'keuangan': return CreditCard;
      case 'sarpras': return Building;
      default: return FileText;
    }
  };

  return (
    <section 
      id="chapter-06"
      className="py-24 px-6 lg:px-8 bg-white text-[#171717] border-b border-stone-200"
    >
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="max-w-3xl space-y-3">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#174C35] font-semibold">
            <span>Bab 06</span>
            <span aria-hidden="true">·</span>
            <span>Administration & Human Resources</span>
            <span aria-hidden="true">·</span>
            <span>Manajemen Operasional</span>
          </div>
          <h2 className="font-editorial text-4xl sm:text-5xl font-bold tracking-tight text-[#174C35]">
            Tata Usaha, Sistem Informasi & Kualifikasi SDM
          </h2>
          <p className="text-base text-stone-700 leading-relaxed max-w-2xl">
            Tata usaha sebagai tulang punggung pelayanan administratif yang menghubungkan pimpinan, guru, murid, dan wali murid melalui ekosistem data terpadu SIMS dan Dapodik.
          </p>
        </div>

        {/* 5 Administrative Pillars Interactive Inspector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Aspect Selector List */}
          <div className="lg:col-span-5 space-y-3">
            <span className="text-xs font-mono uppercase tracking-widest text-stone-500 font-semibold">
              5 Bidang Penyelenggaraan Tata Usaha
            </span>
            <div className="space-y-2">
              {ADMIN_ASPECTS.map((aspect) => {
                const IconComponent = getAspectIcon(aspect.id);
                const isActive = aspect.id === activeAspect;
                return (
                  <button
                    key={aspect.id}
                    onClick={() => {
                      playChime('advance');
                      setActiveAspect(aspect.id);
                    }}
                    className={`w-full text-left p-4 rounded-xl border transition-all flex items-center justify-between cursor-pointer group ${
                      isActive
                        ? 'bg-[#174C35] text-white border-[#174C35] shadow-md'
                        : 'bg-[#F5F1E7]/50 hover:bg-[#F5F1E7] text-[#171717] border-stone-200'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${
                        isActive ? 'bg-white/15 text-[#D8A33E]' : 'bg-white text-[#174C35]'
                      }`}>
                        <IconComponent className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="font-semibold text-sm">
                          {aspect.aspect}
                        </div>
                        <div className={`text-xs ${isActive ? 'text-white/70' : 'text-stone-500'}`}>
                          {aspect.badge}
                        </div>
                      </div>
                    </div>
                    <span className={`text-xs font-mono ${isActive ? 'text-[#D8A33E]' : 'text-stone-400'}`}>
                      {isActive ? 'Aktif' : 'Pilih'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Detailed Aspect Display & System Flow */}
          <div className="lg:col-span-7 bg-[#F5F1E7] p-8 rounded-2xl border border-stone-200 space-y-6">
            <div className="border-b border-[#174C35]/15 pb-4">
              <span className="text-xs font-mono uppercase tracking-widest text-[#174C35] font-semibold">
                Status Implementasi & Sistem
              </span>
              <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-[#174C35] mt-1">
                {selectedAspectData.aspect}
              </h3>
              <p className="text-xs font-medium text-[#174C35] mt-1">
                {selectedAspectData.implementation}
              </p>
            </div>

            <div className="space-y-4 text-sm text-stone-700 leading-relaxed">
              <div className="p-4 bg-white rounded-xl border border-stone-200/80 shadow-sm space-y-2">
                <span className="text-xs font-mono uppercase tracking-wider text-stone-500 font-semibold">
                  Mekanisme Operasional:
                </span>
                <p>{selectedAspectData.details}</p>
              </div>

              {/* SIMS Highlight Callout */}
              {selectedAspectData.id === 'kesiswaan' && (
                <div className="p-4 bg-[#174C35]/10 rounded-xl border border-[#174C35]/20 text-xs space-y-1">
                  <span className="font-bold text-[#174C35]">Integrasi SIMS & Dapodik:</span>
                  <p className="text-stone-700">
                    Sistem Informasi Manajemen Sekolah (SIMS) As-Salam Malang memastikan nomor induk siswa nasional (NISN), absensi, serta catatan perkembangan akademik terhubung langsung secara real-time ke pangkalan data Kemendikbudristek.
                  </p>
                </div>
              )}

              {/* Keuangan Highlight Callout */}
              {selectedAspectData.id === 'keuangan' && (
                <div className="p-4 bg-[#174C35]/10 rounded-xl border border-[#174C35]/20 text-xs space-y-1">
                  <span className="font-bold text-[#174C35]">Akuntabilitas Perbankan Syariah:</span>
                  <p className="text-stone-700">
                    Seluruh transaksi pendidikan didukung modul akuntansi syariah dan sistem virtual account untuk memastikan transparansi mutlak antara sekolah, komite, dan yayasan.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Human Resources Composition & Standards Strip */}
        <div className="bg-[#174C35] text-[#F5F1E7] rounded-3xl p-8 sm:p-10 shadow-xl space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/15 pb-6">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-[#D8A33E]">
                Komposisi & Kualifikasi SDM
              </span>
              <h3 className="font-editorial text-2xl sm:text-3xl font-bold mt-1">
                Tenaga Pendidik dan Kependidikan
              </h3>
            </div>
            <div className="flex items-center gap-2 text-xs bg-white/10 px-3 py-1.5 rounded-full border border-white/20">
              <Award className="w-4 h-4 text-[#D8A33E]" />
              <span>Standar Uswatun Hasanah & Tartil Al-Qur'an</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-white/5 rounded-2xl border border-white/10 space-y-2">
              <div className="font-editorial text-5xl font-bold text-[#D8A33E] tabular-nums">
                28
              </div>
              <div className="font-bold text-base text-white">Guru Pengajar</div>
              <p className="text-xs text-white/80">
                Berkualifikasi akademik sarjana (S1 Pendidikan) dan magister (S2).
              </p>
            </div>

            <div className="p-6 bg-white/5 rounded-2xl border border-white/10 space-y-2">
              <div className="font-editorial text-5xl font-bold text-[#D8A33E] tabular-nums">
                8
              </div>
              <div className="font-bold text-base text-white">Guru Al-Qur'an & Tahfidz</div>
              <p className="text-xs text-white/80">
                Tersertifikasi standar mutu Metode UMMI secara formal dan teruji.
              </p>
            </div>

            <div className="p-6 bg-white/5 rounded-2xl border border-white/10 space-y-2">
              <div className="font-editorial text-5xl font-bold text-[#D8A33E] tabular-nums">
                6
              </div>
              <div className="font-bold text-base text-white">Tenaga Kependidikan</div>
              <p className="text-xs text-white/80">
                Staf Administrasi, Pengelola IT, Pustakawan, Satpam, dan Kebersihan.
              </p>
            </div>
          </div>

          {/* HR Core Requirement & TU Recommendation */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 text-xs text-white/85">
            <div className="p-4 bg-black/20 rounded-xl border border-white/10 space-y-1">
              <span className="font-bold text-[#D8A33E]">Kualifikasi Utama Seluruh Pendidik:</span>
              <p>{ADMIN_ANALYSIS.qualification}</p>
            </div>
            <div className="p-4 bg-black/20 rounded-xl border border-white/10 space-y-1">
              <span className="font-bold text-[#D8A33E]">Rekomendasi Pengembangan Layanan:</span>
              <p>{ADMIN_ANALYSIS.recommendation}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
