import React, { useState } from 'react';
import { 
  Users, 
  ChevronRight, 
  Award, 
  Briefcase, 
  BookOpen, 
  Wrench, 
  FileText, 
  X,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';
import { ORG_STRUCTURE, ORG_ANALYSIS, OrgMember } from '../../data/schoolData';
import { playChime } from '../../utils/soundEffects';

export const Chapter05OrgStructure: React.FC = () => {
  const [selectedMember, setSelectedMember] = useState<OrgMember>(ORG_STRUCTURE[1]); // Default: Kepala Sekolah
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleSelect = (member: OrgMember) => {
    playChime('open');
    setSelectedMember(member);
    setDrawerOpen(true);
  };

  const getIconForCategory = (category: OrgMember['category']) => {
    switch (category) {
      case 'leadership': return Award;
      case 'academic': return Briefcase;
      case 'spiritual': return BookOpen;
      case 'operations': return Wrench;
      default: return Users;
    }
  };

  // Grouping for hierarchical visual display
  const yayasan = ORG_STRUCTURE.find(m => m.id === 'ketua-yayasan')!;
  const kepsek = ORG_STRUCTURE.find(m => m.id === 'kepala-sekolah')!;
  const wakaMembers = ORG_STRUCTURE.filter(m => m.position.startsWith('Wakasek'));
  const specialMembers = ORG_STRUCTURE.filter(m => m.id === 'koordinator-quran' || m.id === 'kepala-tu');

  return (
    <section 
      id="chapter-05"
      className="py-24 px-6 lg:px-8 bg-[#F5F1E7] text-[#171717] border-b border-[#174C35]/15"
    >
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="max-w-3xl space-y-3">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#174C35] font-semibold">
            <span>Bab 05</span>
            <span aria-hidden="true">·</span>
            <span>Organizational Structure</span>
            <span aria-hidden="true">·</span>
            <span>Tata Kelola Manajerial</span>
          </div>
          <h2 className="font-editorial text-4xl sm:text-5xl font-bold tracking-tight text-[#174C35]">
            Bagan Struktur Organisasi & Pengelola
          </h2>
          <p className="text-base text-stone-700 leading-relaxed max-w-2xl">
            Tata kelola manajerial yang transparan, akuntabel, dan responsif. Klik setiap kartu jabatan untuk membuka uraian tugas dan tanggung jawab kepemimpinan.
          </p>
        </div>

        {/* Hierarchical Org Chart Layout */}
        <div className="space-y-10">
          {/* Level 1: Ketua Yayasan */}
          <div className="flex justify-center">
            <button
              onClick={() => handleSelect(yayasan)}
              className={`w-full max-w-md p-5 rounded-2xl border text-left transition-all duration-300 shadow-sm hover:shadow-md cursor-pointer group ${
                selectedMember.id === yayasan.id 
                  ? 'bg-[#174C35] text-white border-[#174C35] ring-2 ring-[#D8A33E]'
                  : 'bg-white hover:bg-white/90 border-stone-200'
              }`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className={`text-[11px] font-mono uppercase tracking-wider font-semibold ${
                    selectedMember.id === yayasan.id ? 'text-[#D8A33E]' : 'text-stone-500'
                  }`}>
                    {yayasan.position}
                  </span>
                  <div className={`font-editorial text-xl font-bold mt-1 ${
                    selectedMember.id === yayasan.id ? 'text-white' : 'text-[#174C35]'
                  }`}>
                    {yayasan.name}
                  </div>
                  <p className={`text-xs mt-1.5 line-clamp-2 ${
                    selectedMember.id === yayasan.id ? 'text-white/80' : 'text-stone-600'
                  }`}>
                    {yayasan.role}
                  </p>
                </div>
                <ChevronRight className={`w-5 h-5 transition-transform group-hover:translate-x-1 ${
                  selectedMember.id === yayasan.id ? 'text-[#D8A33E]' : 'text-stone-400'
                }`} />
              </div>
            </button>
          </div>

          {/* Connection Line */}
          <div className="w-px h-8 bg-[#174C35]/30 mx-auto" />

          {/* Level 2: Kepala Sekolah */}
          <div className="flex justify-center">
            <button
              onClick={() => handleSelect(kepsek)}
              className={`w-full max-w-lg p-6 rounded-2xl border text-left transition-all duration-300 shadow-md hover:shadow-lg cursor-pointer group ${
                selectedMember.id === kepsek.id 
                  ? 'bg-[#174C35] text-white border-[#174C35] ring-2 ring-[#D8A33E]'
                  : 'bg-white hover:bg-white/90 border-stone-200'
              }`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className={`text-[11px] font-mono uppercase tracking-wider font-semibold ${
                    selectedMember.id === kepsek.id ? 'text-[#D8A33E]' : 'text-[#174C35]'
                  }`}>
                    {kepsek.position} (Pimpinan Operasional)
                  </span>
                  <div className={`font-editorial text-2xl font-bold mt-1 ${
                    selectedMember.id === kepsek.id ? 'text-white' : 'text-[#174C35]'
                  }`}>
                    {kepsek.name}
                  </div>
                  <p className={`text-xs sm:text-sm mt-1.5 ${
                    selectedMember.id === kepsek.id ? 'text-white/80' : 'text-stone-600'
                  }`}>
                    {kepsek.role}
                  </p>
                </div>
                <ChevronRight className={`w-5 h-5 transition-transform group-hover:translate-x-1 ${
                  selectedMember.id === kepsek.id ? 'text-[#D8A33E]' : 'text-stone-400'
                }`} />
              </div>
            </button>
          </div>

          {/* Connection Line */}
          <div className="w-px h-8 bg-[#174C35]/30 mx-auto" />

          {/* Level 3: Waka (Kurikulum, Kesiswaan, Sarpras & Humas) */}
          <div className="space-y-3">
            <div className="text-center text-xs font-mono uppercase tracking-wider text-stone-500 font-medium">
              Wakil Kepala Sekolah (Pendelegasian Bidang)
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {wakaMembers.map((member) => (
                <button
                  key={member.id}
                  onClick={() => handleSelect(member)}
                  className={`p-5 rounded-2xl border text-left transition-all duration-300 shadow-sm hover:shadow-md cursor-pointer group flex flex-col justify-between ${
                    selectedMember.id === member.id 
                      ? 'bg-[#174C35] text-white border-[#174C35] ring-2 ring-[#D8A33E]'
                      : 'bg-white hover:bg-white/90 border-stone-200'
                  }`}
                >
                  <div>
                    <span className={`text-[11px] font-mono uppercase tracking-wider font-semibold ${
                      selectedMember.id === member.id ? 'text-[#D8A33E]' : 'text-stone-500'
                    }`}>
                      {member.position}
                    </span>
                    <div className={`font-editorial text-lg font-bold mt-1 ${
                      selectedMember.id === member.id ? 'text-white' : 'text-[#174C35]'
                    }`}>
                      {member.name}
                    </div>
                    <p className={`text-xs mt-2 line-clamp-2 ${
                      selectedMember.id === member.id ? 'text-white/80' : 'text-stone-600'
                    }`}>
                      {member.role}
                    </p>
                  </div>
                  <div className={`mt-4 pt-3 border-t text-[11px] font-medium flex items-center justify-between ${
                    selectedMember.id === member.id ? 'border-white/20 text-[#D8A33E]' : 'border-stone-100 text-[#174C35]'
                  }`}>
                    <span>Detail Wewenang</span>
                    <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Level 4: Koordinator Al-Qur'an & Kepala Tata Usaha */}
          <div className="space-y-3">
            <div className="text-center text-xs font-mono uppercase tracking-wider text-stone-500 font-medium">
              Spesialisasi Program Keagamaan & Tata Kelola Administrasi
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-4xl mx-auto">
              {specialMembers.map((member) => (
                <button
                  key={member.id}
                  onClick={() => handleSelect(member)}
                  className={`p-5 rounded-2xl border text-left transition-all duration-300 shadow-sm hover:shadow-md cursor-pointer group flex flex-col justify-between ${
                    selectedMember.id === member.id 
                      ? 'bg-[#174C35] text-white border-[#174C35] ring-2 ring-[#D8A33E]'
                      : 'bg-white hover:bg-white/90 border-stone-200'
                  }`}
                >
                  <div>
                    <span className={`text-[11px] font-mono uppercase tracking-wider font-semibold ${
                      selectedMember.id === member.id ? 'text-[#D8A33E]' : 'text-stone-500'
                    }`}>
                      {member.position}
                    </span>
                    <div className={`font-editorial text-lg font-bold mt-1 ${
                      selectedMember.id === member.id ? 'text-white' : 'text-[#174C35]'
                    }`}>
                      {member.name}
                    </div>
                    <p className={`text-xs mt-2 ${
                      selectedMember.id === member.id ? 'text-white/80' : 'text-stone-600'
                    }`}>
                      {member.role}
                    </p>
                  </div>
                  <div className={`mt-4 pt-3 border-t text-[11px] font-medium flex items-center justify-between ${
                    selectedMember.id === member.id ? 'border-white/20 text-[#D8A33E]' : 'border-stone-100 text-[#174C35]'
                  }`}>
                    <span>Detail Wewenang</span>
                    <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Analytical Box: Analisis Pembagian Tugas */}
        <div className="bg-white p-8 rounded-2xl border border-stone-200/80 shadow-sm space-y-6">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-[#174C35]" />
            <h3 className="font-editorial text-2xl font-bold text-[#174C35]">
              Analisis Efektivitas Pembagian Tugas Organisasi
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-stone-700">
            {ORG_ANALYSIS.map((item, idx) => (
              <div key={idx} className="space-y-2 border-l-2 border-[#174C35]/30 pl-4">
                <div className="font-bold text-stone-900">{item.title}</div>
                <p className="text-xs text-stone-600 leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Selected Member Detail Modal */}
      {drawerOpen && selectedMember && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
          <div className="relative w-full max-w-xl bg-white text-[#171717] rounded-2xl shadow-2xl border border-stone-200 overflow-hidden flex flex-col">
            <div className="px-6 py-5 bg-[#174C35] text-white flex items-start justify-between">
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-[#D8A33E]">
                  Uraian Posisi & Wewenang
                </span>
                <h3 className="font-editorial text-2xl font-bold mt-1">
                  {selectedMember.position}
                </h3>
                <p className="text-sm text-white/90 font-medium">
                  {selectedMember.name}
                </p>
              </div>
              <button
                onClick={() => setDrawerOpen(false)}
                className="p-1.5 text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-6 text-sm">
              <div className="space-y-1">
                <span className="text-xs font-mono uppercase text-stone-500 font-semibold">
                  Tugas & Tanggung Jawab Utama
                </span>
                <p className="text-stone-800 font-medium leading-relaxed">
                  {selectedMember.role}
                </p>
              </div>

              <div className="space-y-3">
                <span className="text-xs font-mono uppercase text-stone-500 font-semibold">
                  Ruang Lingkup Operasional Terkait
                </span>
                <div className="space-y-2">
                  {selectedMember.scope.map((s, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs text-stone-700">
                      <CheckCircle2 className="w-4 h-4 text-[#174C35] shrink-0 mt-0.5" />
                      <span>{s}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="px-6 py-3 bg-stone-50 border-t border-stone-200 flex justify-end">
              <button
                onClick={() => setDrawerOpen(false)}
                className="px-4 py-1.5 bg-[#174C35] hover:bg-[#123d2a] text-white font-medium text-xs rounded-lg transition-colors"
              >
                Tutup Panel
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
