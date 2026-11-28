import React, { useState } from 'react';
import { 
  Building, 
  BookOpen, 
  Monitor, 
  FlaskConical, 
  Library, 
  Trophy, 
  HeartPulse, 
  Utensils,
  CheckCircle,
  Eye,
  ShieldAlert,
  Sparkles
} from 'lucide-react';
import { FACILITIES, FACILITY_ANALYSIS, Facility } from '../../data/schoolData';
import { SCHOOL_IMAGES } from '../../assets/images';
import { playChime } from '../../utils/soundEffects';

export const Chapter08Facilities: React.FC = () => {
  const [activeFacility, setActiveFacility] = useState<Facility>(FACILITIES[0]);

  const getFacilityIcon = (id: string) => {
    switch (id) {
      case 'fac-1': return Building;
      case 'fac-2': return BookOpen;
      case 'fac-3': return Monitor;
      case 'fac-4': return FlaskConical;
      case 'fac-5': return Library;
      case 'fac-6': return Trophy;
      case 'fac-7': return HeartPulse;
      case 'fac-8': return Utensils;
      default: return Building;
    }
  };

  const getFacilityPhoto = (id: string) => {
    switch (id) {
      case 'fac-1': return SCHOOL_IMAGES.learningClassroomTech;
      case 'fac-2': return SCHOOL_IMAGES.mosqueSpiritual;
      case 'fac-3':
      case 'fac-4':
      case 'fac-5': return SCHOOL_IMAGES.libraryStemLab;
      default: return SCHOOL_IMAGES.heroCampus;
    }
  };

  return (
    <section 
      id="chapter-08"
      className="py-24 px-6 lg:px-8 bg-white text-[#171717] border-b border-stone-200"
    >
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="max-w-3xl space-y-3">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#174C35] font-semibold">
            <span>Bab 08</span>
            <span aria-hidden="true">·</span>
            <span>Facilities & Infrastructure</span>
            <span aria-hidden="true">·</span>
            <span>Kelayakan Sarana</span>
          </div>
          <h2 className="font-editorial text-4xl sm:text-5xl font-bold tracking-tight text-[#174C35]">
            Sarana dan Prasarana Pembelajaran
          </h2>
          <p className="text-base text-stone-700 leading-relaxed max-w-2xl">
            Infrastruktur ramah anak di atas lahan ± 3.500 m² yang higienis, bersih, terintegrasi teknologi, dan menunjang seluruh aktivitas akademik maupun spiritual.
          </p>
        </div>

        {/* Interactive Facilities Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Facility Units List */}
          <div className="lg:col-span-5 space-y-3">
            <span className="text-xs font-mono uppercase tracking-widest text-stone-500 font-semibold">
              Daftar 8 Unit Fasilitas Utama
            </span>
            <div className="space-y-2">
              {FACILITIES.map((facility) => {
                const IconComponent = getFacilityIcon(facility.id);
                const isSelected = facility.id === activeFacility.id;
                return (
                  <button
                    key={facility.id}
                    onClick={() => {
                      playChime('advance');
                      setActiveFacility(facility);
                    }}
                    className={`w-full text-left p-3.5 rounded-xl border transition-all flex items-center justify-between cursor-pointer group ${
                      isSelected
                        ? 'bg-[#174C35] text-white border-[#174C35] shadow-md'
                        : 'bg-[#F5F1E7]/60 hover:bg-[#F5F1E7] text-[#171717] border-stone-200'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${
                        isSelected ? 'bg-white/15 text-[#D8A33E]' : 'bg-white text-[#174C35]'
                      }`}>
                        <IconComponent className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="font-semibold text-xs sm:text-sm">
                          {facility.name}
                        </div>
                        <div className={`text-[11px] ${isSelected ? 'text-white/70' : 'text-stone-500'}`}>
                          {facility.units} Unit · Kelayakan: {facility.condition}
                        </div>
                      </div>
                    </div>
                    <span className={`text-xs font-mono font-medium ${isSelected ? 'text-[#D8A33E]' : 'text-stone-400'}`}>
                      {facility.units} {facility.units > 1 ? 'ruang' : 'lokasi'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Immersive Facility Viewer */}
          <div className="lg:col-span-7 bg-[#F5F1E7] rounded-3xl border border-stone-200 overflow-hidden shadow-lg flex flex-col">
            {/* Visual Header */}
            <div className="h-64 sm:h-72 relative overflow-hidden bg-stone-900">
              <img
                src={getFacilityPhoto(activeFacility.id)}
                alt={activeFacility.name}
                className="w-full h-full object-cover transition-all duration-700 ease-out"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              
              {/* Badge for Condition */}
              <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-md px-3 py-1 rounded-full text-xs font-semibold text-[#174C35] shadow-sm flex items-center gap-1.5">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                <span>Kondisi: {activeFacility.condition}</span>
              </div>

              <div className="absolute bottom-4 left-6 right-6 text-white">
                <span className="text-xs font-mono uppercase tracking-widest text-[#D8A33E]">
                  Unit Fasilitas Terdata
                </span>
                <h3 className="font-editorial text-2xl sm:text-3xl font-bold mt-0.5">
                  {activeFacility.name}
                </h3>
              </div>
            </div>

            {/* Content Details */}
            <div className="p-6 sm:p-8 space-y-6">
              <div className="space-y-1">
                <span className="text-xs font-mono uppercase tracking-wider text-stone-500 font-semibold">
                  Kegunaan & Fungsi Utama:
                </span>
                <p className="font-editorial text-xl font-medium text-[#174C35] leading-relaxed">
                  "{activeFacility.usage}"
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs">
                <div className="p-4 bg-white rounded-xl border border-stone-200">
                  <div className="text-stone-500">Jumlah Unit Terverifikasi</div>
                  <div className="font-editorial text-3xl font-bold text-stone-900 mt-1 tabular-nums">
                    {activeFacility.units} <span className="text-xs font-sans text-stone-500 font-normal">Unit</span>
                  </div>
                </div>

                <div className="p-4 bg-white rounded-xl border border-stone-200">
                  <div className="text-stone-500">Status Kelayakan Fisik</div>
                  <div className="font-editorial text-2xl font-bold text-emerald-700 mt-1">
                    {activeFacility.condition}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Facilities Table Review for Academic Completeness */}
        <div className="border border-stone-200 rounded-2xl overflow-hidden shadow-sm">
          <div className="bg-[#174C35] px-6 py-4 text-white flex items-center justify-between">
            <h3 className="font-editorial text-xl font-bold">
              Matriks Inventarisasi Sarana dan Prasarana Sekolah
            </h3>
            <span className="text-xs font-mono text-[#D8A33E]">Sumber: Data Resmi Sekolah</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-stone-100 text-stone-700 uppercase font-mono text-[11px] border-b border-stone-200">
                <tr>
                  <th className="py-3 px-4">No.</th>
                  <th className="py-3 px-4">Fasilitas / Ruangan</th>
                  <th className="py-3 px-4 text-center">Jumlah Unit</th>
                  <th className="py-3 px-4">Kondisi / Kelayakan</th>
                  <th className="py-3 px-4">Kegunaan Utama</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200 font-sans-clean">
                {FACILITIES.map((fac, idx) => (
                  <tr key={fac.id} className="hover:bg-stone-50 transition-colors">
                    <td className="py-3 px-4 font-mono text-stone-500">{idx + 1}</td>
                    <td className="py-3 px-4 font-semibold text-stone-900">{fac.name}</td>
                    <td className="py-3 px-4 text-center font-mono font-bold text-[#174C35]">{fac.units}</td>
                    <td className="py-3 px-4">
                      <span className="font-medium text-emerald-700">
                        {fac.condition}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-stone-600 text-xs">{fac.usage}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Analytical Findings Box */}
        <div className="bg-[#F5F1E7] p-8 rounded-2xl border border-[#174C35]/15 space-y-6">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#174C35]" />
            <h3 className="font-editorial text-2xl font-bold text-[#174C35]">
              Analisis Sarana dan Prasarana
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs sm:text-sm text-stone-700">
            {FACILITY_ANALYSIS.map((item, idx) => (
              <div key={idx} className="space-y-2 border-l-2 border-[#174C35]/40 pl-4">
                <div className="font-bold text-stone-900 text-base">{item.title}</div>
                <p className="leading-relaxed text-stone-600">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
