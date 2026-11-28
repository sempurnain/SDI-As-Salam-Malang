import React, { useState } from 'react';
import { 
  Building2, 
  MapPin, 
  Phone, 
  Mail, 
  Globe, 
  ShieldCheck, 
  Copy, 
  Check, 
  BookMarked,
  Sparkles
} from 'lucide-react';
import { SCHOOL_IDENTITY, SCHOOL_HISTORY } from '../../data/schoolData';
import { SCHOOL_IMAGES } from '../../assets/images';

export const Chapter03IdentityHistory: React.FC = () => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const identityRows = [
    { label: "Nama Sekolah", value: SCHOOL_IDENTITY.name, icon: Building2 },
    { label: "Jenjang Pendidikan", value: SCHOOL_IDENTITY.level, icon: BookMarked },
    { label: "Naungan Lembaga", value: SCHOOL_IDENTITY.foundation, icon: ShieldCheck },
    { label: "Alamat & Lokasi", value: `${SCHOOL_IDENTITY.address} (${SCHOOL_IDENTITY.postalCode})`, icon: MapPin },
    { label: "Kontak Telepon", value: SCHOOL_IDENTITY.phone, icon: Phone, canCopy: true },
    { label: "Email Resmi", value: SCHOOL_IDENTITY.email, icon: Mail, canCopy: true },
    { label: "Situs Web", value: SCHOOL_IDENTITY.website, icon: Globe },
    { label: "Motto Sekolah", value: `"${SCHOOL_IDENTITY.motto}"`, icon: Sparkles },
    { label: "Fokus Pendidikan", value: SCHOOL_IDENTITY.primaryFocus, icon: BookMarked },
    { label: "Luas Lahan Kampus", value: SCHOOL_IDENTITY.landArea, icon: Building2 }
  ];

  return (
    <section 
      id="chapter-03"
      className="py-24 px-6 lg:px-8 bg-white text-[#171717] border-b border-stone-200"
    >
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Editorial Section Kicker */}
        <div className="max-w-3xl space-y-3">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#174C35] font-semibold">
            <span>Bab 03</span>
            <span aria-hidden="true">·</span>
            <span>School Identity & History</span>
            <span aria-hidden="true">·</span>
            <span>Profil Resmi</span>
          </div>
          <h2 className="font-editorial text-4xl sm:text-5xl font-bold tracking-tight text-[#174C35]">
            Identitas Institusi & Rekam Jejak Sejarah
          </h2>
          <p className="text-base text-stone-700 leading-relaxed max-w-2xl">
            Lembaga pendidikan dasar Islam terpadu yang berakar kuat pada nilai-nilai Qur'ani dan senantiasa adaptif terhadap perkembangan ilmu pengetahuan dan sains abad ke-21.
          </p>
        </div>

        {/* Two-Column Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Historical Narrative & Editorial Feature */}
          <div className="lg:col-span-6 space-y-8">
            <div className="relative rounded-2xl overflow-hidden shadow-lg border border-stone-200 group">
              <img
                src={SCHOOL_IMAGES.learningClassroomTech}
                alt="Lingkungan Belajar Interaktif SD Islam As-Salam Malang"
                className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              <div className="absolute bottom-4 left-6 right-6 text-white">
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#D8A33E]">
                  Gedung Kampus Lowokwaru
                </span>
                <p className="text-sm font-editorial italic text-white/95 mt-0.5">
                  Pembelajaran ramah anak berbasis Active Learning di pusat pendidikan Kota Malang
                </p>
              </div>
            </div>

            {/* Historical Prose */}
            <div className="space-y-4 text-stone-700 text-sm leading-relaxed">
              <h3 className="font-editorial text-2xl font-bold text-[#174C35]">
                Latar Belakang Pendirian & Perkembangan
              </h3>
              <p className="first-letter:text-4xl first-letter:font-editorial first-letter:font-bold first-letter:float-left first-letter:mr-2.5 first-letter:text-[#174C35]">
                {SCHOOL_HISTORY.overview}
              </p>
              <p>
                {SCHOOL_HISTORY.growth}
              </p>
            </div>

            {/* Strategic Focus Highlight Box */}
            <div className="p-6 bg-[#F5F1E7] rounded-xl border border-[#174C35]/15 space-y-2">
              <span className="text-xs font-mono uppercase tracking-widest text-[#174C35] font-semibold">
                Fokus Utama Pendidikan
              </span>
              <p className="font-editorial text-xl font-bold text-[#174C35]">
                {SCHOOL_IDENTITY.primaryFocus}
              </p>
              <p className="text-xs text-stone-600">
                Penyelarasan tiga pilar: Karakter Islami (Adab & Akhlak), Al-Qur'an (Tahfidz & Tartil UMMI), dan Keunggulan Sains-Teknologi modern.
              </p>
            </div>
          </div>

          {/* Right Column: Institutional Identity Table / Definition List */}
          <div className="lg:col-span-6 bg-[#F5F1E7]/70 p-8 rounded-2xl border border-stone-200 space-y-6">
            <div className="border-b border-[#174C35]/15 pb-4">
              <span className="text-xs font-mono uppercase tracking-widest text-[#174C35] font-semibold">
                Informasi Identitas Sekolah
              </span>
              <h3 className="font-editorial text-2xl font-bold text-[#174C35] mt-1">
                Data Pokok Kelembagaan
              </h3>
            </div>

            <dl className="divide-y divide-stone-200 text-xs sm:text-sm">
              {identityRows.map((item, idx) => {
                const IconComponent = item.icon;
                return (
                  <div key={idx} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1 group">
                    <dt className="text-stone-500 font-medium flex items-center gap-2 sm:w-44 shrink-0">
                      <IconComponent className="w-4 h-4 text-[#174C35]/70 shrink-0" />
                      <span>{item.label}</span>
                    </dt>
                    <dd className="font-semibold text-stone-900 text-left sm:text-right flex items-center justify-between sm:justify-end gap-2 flex-1">
                      <span className="break-all">{item.value}</span>
                      {item.canCopy && (
                        <button
                          onClick={() => copyToClipboard(item.value, item.label)}
                          className="p-1 hover:bg-[#174C35]/10 rounded text-stone-500 hover:text-[#174C35] transition-colors"
                          title="Salin ke papan klip"
                        >
                          {copiedKey === item.label ? (
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                        </button>
                      )}
                    </dd>
                  </div>
                );
              })}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
};
