import React from 'react';
import { 
  X, 
  Printer, 
  Download, 
  CheckCircle2, 
  Building2, 
  BookOpen, 
  Award, 
  Users,
  ShieldCheck
} from 'lucide-react';
import { 
  SCHOOL_IDENTITY, 
  KEY_STATISTICS, 
  VISION, 
  MISSIONS, 
  VISION_MISSION_ANALYSIS, 
  ORG_ANALYSIS,
  ADMIN_ANALYSIS,
  PROGRAM_ANALYSIS
} from '../data/schoolData';

interface ExecutiveSummaryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ExecutiveSummaryModal: React.FC<ExecutiveSummaryModalProps> = ({
  isOpen,
  onClose
}) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/70 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-4xl max-h-[92vh] bg-white text-[#171717] rounded-2xl shadow-2xl border border-stone-200 overflow-hidden flex flex-col">
        {/* Top Header */}
        <div className="px-6 py-4 bg-[#174C35] text-white flex items-center justify-between shrink-0 no-print">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono tracking-widest text-[#D8A33E] uppercase">
              <span>Dokumen Akademik Resmi</span>
              <span>·</span>
              <span>Kajian Manajemen Sekolah Dasar</span>
            </div>
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold tracking-tight mt-0.5">
              Executive Brief — SD Islam As-Salam Malang
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#D8A33E] hover:bg-[#c99534] text-[#171717] font-semibold text-xs rounded-lg transition-colors shadow-sm"
              title="Cetak atau Simpan PDF"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Cetak / Simpan PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Content */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-8 font-sans-clean leading-relaxed text-sm">
          {/* Institutional Heading (Visible also on Print) */}
          <div className="border-b border-stone-200 pb-6 text-center">
            <span className="text-xs uppercase tracking-widest font-mono text-[#174C35] font-semibold">
              Laporan Pengelolaan Lembaga Pendidikan Islam Terpadu
            </span>
            <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[#174C35] mt-1">
              SD Islam As-Salam Malang
            </h1>
            <p className="text-xs text-stone-600 mt-2 max-w-xl mx-auto">
              {SCHOOL_IDENTITY.address} · Telp: {SCHOOL_IDENTITY.phone} · Email: {SCHOOL_IDENTITY.email}
            </p>
            <div className="inline-block mt-3 px-3 py-1 bg-[#F5F1E7] border border-[#174C35]/20 text-xs font-semibold text-[#174C35] rounded-full">
              Motto: "{SCHOOL_IDENTITY.motto}"
            </div>
          </div>

          {/* Key Metrics Strip */}
          <section>
            <h3 className="text-xs uppercase font-mono tracking-wider font-semibold text-stone-500 mb-3">
              01. Indikator Kunci Sumber Daya (Key Institutional Metrics)
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {KEY_STATISTICS.map((stat) => (
                <div key={stat.id} className="p-4 bg-[#F5F1E7]/70 rounded-xl border border-stone-200">
                  <div className="font-editorial text-3xl font-bold text-[#174C35] tabular-nums">
                    {stat.number}
                  </div>
                  <div className="font-semibold text-xs text-stone-900 mt-1">
                    {stat.label}
                  </div>
                  <div className="text-[11px] text-stone-600 mt-0.5">
                    {stat.sublabel}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Academic Governance & Pedagogy Analysis */}
          <section className="space-y-4">
            <h3 className="text-xs uppercase font-mono tracking-wider font-semibold text-stone-500">
              02. Keselarasan Strategis Visi, Misi, dan Ranah Pendidikan
            </h3>
            <div className="p-4 rounded-xl bg-[#174C35]/5 border border-[#174C35]/15">
              <span className="text-xs font-semibold uppercase text-[#174C35]">Visi Kelembagaan:</span>
              <p className="font-editorial text-lg italic text-[#174C35] font-semibold mt-1">
                "{VISION}"
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
              {VISION_MISSION_ANALYSIS.map((item, idx) => (
                <div key={idx} className="p-3 bg-stone-50 rounded-lg border border-stone-200 space-y-1">
                  <div className="font-semibold text-[#174C35]">{item.title}</div>
                  <p className="text-stone-600 leading-normal">{item.body}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Tata Usaha, SDM & Standar Mutu */}
          <section className="space-y-3">
            <h3 className="text-xs uppercase font-mono tracking-wider font-semibold text-stone-500">
              03. Analisis Tata Kelola Manajerial & Penjaminan Mutu
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="p-4 bg-white rounded-xl border border-stone-200 space-y-2">
                <div className="flex items-center gap-2 font-semibold text-[#174C35]">
                  <CheckCircle2 className="w-4 h-4 text-[#D8A33E]" />
                  <span>Delegasi Wewenang & Spesialisasi</span>
                </div>
                <p className="text-stone-600">
                  {ORG_ANALYSIS[0].body} Keberadaan Koordinator Al-Qur'an khusus menjamin 8 pengajar tersertifikasi Metode UMMI menjaga kualitas tahfidz tanpa terhambat beban administratif kurikulum umum.
                </p>
              </div>

              <div className="p-4 bg-white rounded-xl border border-stone-200 space-y-2">
                <div className="flex items-center gap-2 font-semibold text-[#174C35]">
                  <ShieldCheck className="w-4 h-4 text-[#D8A33E]" />
                  <span>Sistem Digitalisasi SIMS & Dapodik</span>
                </div>
                <p className="text-stone-600">
                  {ADMIN_ANALYSIS.efficiency} Pelayanan perbankan syariah terintegrasi meminimalisir risiko penanganan uang tunai dan meningkatkan transparansi akuntabilitas kepada wali murid.
                </p>
              </div>
            </div>
          </section>

          {/* Sembilan Program & Fasilitas */}
          <section className="space-y-3">
            <h3 className="text-xs uppercase font-mono tracking-wider font-semibold text-stone-500">
              04. Ekosistem Keunggulan Pembelajaran & Sarana
            </h3>
            <p className="text-xs text-stone-700">
              {PROGRAM_ANALYSIS[0].body} Didukung lahan seluas ± 3.500 m² dengan 18 ruang kelas ber-AC dan proyektor LCD, Laboratorium IT, Laboratorium IPA, serta Perpustakaan Digital yang siap mencetak lulusan berakhlak Qur'ani dan berwawasan sains teknologi modern.
            </p>
          </section>

          {/* Penutup Akademik */}
          <div className="p-4 bg-stone-100 rounded-xl text-xs text-stone-600 border border-stone-200">
            <div className="font-semibold text-stone-900 mb-1">Catatan Verifikasi Data Akademik:</div>
            Data dalam lembar ringkasan eksekutif ini sepenuhnya didasarkan pada dokumen primer "Data Sekolah SD Islam As-Salam Malang" untuk keperluan presentasi akademik dan evaluasi institusi.
          </div>
        </div>

        {/* Footer actions */}
        <div className="px-6 py-3 bg-stone-50 border-t border-stone-200 flex items-center justify-between text-xs text-stone-600 shrink-0 no-print">
          <span>SD Islam As-Salam Malang · Tahun Laporan 2026/2027</span>
          <button
            onClick={onClose}
            className="px-4 py-2 font-semibold text-stone-800 hover:text-stone-900 bg-stone-200 hover:bg-stone-300 rounded-lg transition-colors"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};
