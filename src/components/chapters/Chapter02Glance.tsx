import React, { useState, useEffect } from 'react';
import { 
  Users, 
  BookOpen, 
  Building, 
  MapPin, 
  GraduationCap, 
  CheckCircle,
  Sparkles,
  School
} from 'lucide-react';
import { KEY_STATISTICS, SCHOOL_IDENTITY } from '../../data/schoolData';

interface Chapter02GlanceProps {
  onLearnMore?: () => void;
}

export const Chapter02Glance: React.FC<Chapter02GlanceProps> = ({ onLearnMore }) => {
  const [counts, setCounts] = useState({
    teachers: 0,
    quran: 0,
    staff: 0,
    classes: 0,
    area: 0
  });

  // Animated counter on mount/scroll
  useEffect(() => {
    const duration = 1200;
    const steps = 40;
    const intervalTime = duration / steps;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      const factor = Math.min(1, step / steps);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - factor, 3);

      setCounts({
        teachers: Math.round(28 * eased),
        quran: Math.round(8 * eased),
        staff: Math.round(6 * eased),
        classes: Math.round(18 * eased),
        area: Math.round(3500 * eased)
      });

      if (step >= steps) {
        clearInterval(timer);
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, []);

  return (
    <section 
      id="chapter-02"
      className="py-24 px-6 lg:px-8 bg-[#F5F1E7] text-[#171717] border-b border-[#174C35]/15"
    >
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="max-w-3xl space-y-3">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#174C35] font-semibold">
            <span>Bab 02</span>
            <span aria-hidden="true">·</span>
            <span>School at a Glance</span>
            <span aria-hidden="true">·</span>
            <span>Statistik Pengelolaan</span>
          </div>
          <h2 className="font-editorial text-4xl sm:text-5xl font-bold tracking-tight text-[#174C35]">
            Potret Kekuatan Sumber Daya & Fasilitas
          </h2>
          <p className="text-base text-stone-700 leading-relaxed max-w-2xl">
            SD Islam As-Salam Malang menyelenggarakan tata kelola pendidikan berbasis rasio guru dan sarana yang proporsional untuk menjamin efektivitas pengajaran terpadu.
          </p>
        </div>

        {/* 4 Primary Metric Stat Blocks with Large Editorial Typography */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Card 1: 28 Guru Pengajar */}
          <div className="bg-white p-7 rounded-2xl border border-stone-200/80 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#174C35]/10 text-[#174C35] flex items-center justify-center">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div>
                <div className="font-editorial text-6xl font-bold text-[#174C35] tracking-tight tabular-nums">
                  {counts.teachers}
                </div>
                <div className="font-bold text-base text-stone-900 mt-1">
                  Guru Pengajar
                </div>
                <p className="text-xs text-stone-600 mt-1">
                  Kualifikasi S1 Pendidikan dan S2
                </p>
              </div>
            </div>
            <div className="mt-6 pt-4 border-t border-stone-100 text-xs font-medium text-[#174C35]">
              Tartil Al-Qur'an & Uswatun Hasanah
            </div>
          </div>

          {/* Card 2: 8 Guru Al-Qur'an & Tahfidz */}
          <div className="bg-white p-7 rounded-2xl border border-stone-200/80 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#D8A33E]/20 text-[#174C35] flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-[#174C35]" />
              </div>
              <div>
                <div className="font-editorial text-6xl font-bold text-[#174C35] tracking-tight tabular-nums">
                  {counts.quran}
                </div>
                <div className="font-bold text-base text-stone-900 mt-1">
                  Guru Al-Qur'an / Tahfidz
                </div>
                <p className="text-xs text-stone-600 mt-1">
                  Tersertifikasi Resmi Metode UMMI
                </p>
              </div>
            </div>
            <div className="mt-6 pt-4 border-t border-stone-100 text-xs font-medium text-[#174C35]">
              Spesialisasi Tajwid & Makhraj
            </div>
          </div>

          {/* Card 3: 6 Tenaga Kependidikan */}
          <div className="bg-white p-7 rounded-2xl border border-stone-200/80 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#174C35]/10 text-[#174C35] flex items-center justify-center">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <div className="font-editorial text-6xl font-bold text-[#174C35] tracking-tight tabular-nums">
                  {counts.staff}
                </div>
                <div className="font-bold text-base text-stone-900 mt-1">
                  Tenaga Kependidikan
                </div>
                <p className="text-xs text-stone-600 mt-1">
                  Administrasi, IT, Perpus, Keamanan, Kebersihan
                </p>
              </div>
            </div>
            <div className="mt-6 pt-4 border-t border-stone-100 text-xs font-medium text-[#174C35]">
              Tata Usaha & Pelayanan SIMS
            </div>
          </div>

          {/* Card 4: 18 Ruang Kelas */}
          <div className="bg-white p-7 rounded-2xl border border-stone-200/80 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#D8A33E]/20 text-[#174C35] flex items-center justify-center">
                <Building className="w-6 h-6 text-[#174C35]" />
              </div>
              <div>
                <div className="font-editorial text-6xl font-bold text-[#174C35] tracking-tight tabular-nums">
                  {counts.classes}
                </div>
                <div className="font-bold text-base text-stone-900 mt-1">
                  Ruang Kelas Modern
                </div>
                <p className="text-xs text-stone-600 mt-1">
                  Dilengkapi AC dan LCD Proyektor
                </p>
              </div>
            </div>
            <div className="mt-6 pt-4 border-t border-stone-100 text-xs font-medium text-[#174C35]">
              Kondisi Sangat Baik & Ramah Anak
            </div>
          </div>
        </div>

        {/* Infographic Secondary Bar: Total SDM & Lahan */}
        <div className="bg-[#174C35] text-[#F5F1E7] rounded-2xl p-8 shadow-xl flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-2 text-center lg:text-left">
            <span className="text-xs font-mono uppercase tracking-widest text-[#D8A33E]">
              Kapasitas Infrastruktur Institusi
            </span>
            <h3 className="font-editorial text-2xl sm:text-3xl font-bold">
              Total 42 SDM Profesional di Atas Lahan ± 3.500 m²
            </h3>
            <p className="text-xs text-white/80 max-w-xl">
              Komposisi 36 tenaga pendidik (28 guru kelas/bidang studi + 8 guru Al-Qur'an) didukung 6 staf kependidikan memberikan rasio pengasuhan optimal bagi seluruh murid di lingkungan Lowokwaru Kota Malang.
            </p>
          </div>

          <div className="flex items-center gap-8 shrink-0">
            <div className="text-center">
              <div className="font-editorial text-4xl sm:text-5xl font-bold text-[#D8A33E] tabular-nums">
                42
              </div>
              <div className="text-xs text-white/90 font-medium mt-1">Total Personel SDM</div>
            </div>
            <div className="h-10 w-px bg-white/20" />
            <div className="text-center">
              <div className="font-editorial text-4xl sm:text-5xl font-bold text-[#D8A33E] tabular-nums">
                ± {counts.area.toLocaleString()} m²
              </div>
              <div className="text-xs text-white/90 font-medium mt-1">Luas Lahan Terintegrasi</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
