import React, { useState } from 'react';
import { mockKandidatList } from '../data/mockData';
import { Heart, X, Shield, MapPin, Briefcase } from 'lucide-react';

export default function CariPasangan() {
  const [kandidatList] = useState(mockKandidatList);
  const [currentIndex, setCurrentIndex] = useState(0);

  const currentKandidat = kandidatList[currentIndex];

  const handleSwipe = () => {
    if (currentIndex < kandidatList.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setCurrentIndex(0);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] py-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <div className="inline-flex items-center gap-2 bg-[#FFE4E6] text-[#9F1239] px-3 py-1 rounded-full text-xs font-bold mb-2">
            Modul 5 • Pencocokan & Discovery
          </div>
          <h1 className="text-2xl font-bold text-slate-900">Cari Pasangan (Syar'i Swipe)</h1>
        </div>

        <div className="max-w-md mx-auto">
          {currentKandidat && (
            <div className="bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden relative">
              <div className="h-64 bg-gradient-to-br from-slate-200 to-rose-100 flex flex-col items-center justify-center p-6 text-center relative">
                <div className="absolute top-4 right-4 bg-white/80 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-[#9F1239] flex items-center gap-1 shadow-md">
                  <Shield className="w-3.5 h-3.5" /> Foto Disembunyikan (Syar'i)
                </div>
                <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-lg text-3xl font-extrabold text-[#9F1239] mb-2">
                  {currentKandidat.namaInisial}
                </div>
                <p className="text-xs text-slate-600 font-medium">Foto asli baru terbuka saat tahap Khitbah</p>
              </div>

              <div className="p-6 space-y-4">
                <div>
                  <h2 className="text-xl font-bold text-slate-900">{currentKandidat.namaInisial} • {currentKandidat.usia} Thn</h2>
                  <div className="flex flex-wrap gap-3 mt-2 text-xs text-slate-600 font-medium">
                    <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-[#9F1239]" /> {currentKandidat.domisili}</span>
                    <span className="flex items-center gap-1"><Briefcase className="w-3.5 h-3.5 text-[#9F1239]" /> {currentKandidat.pekerjaan}</span>
                  </div>
                </div>

                <div className="flex items-center justify-center gap-6 pt-4">
                  <button onClick={handleSwipe} className="w-14 h-14 bg-white border border-slate-200 text-slate-400 hover:text-red-500 rounded-full flex items-center justify-center shadow-md transition">
                    <X className="w-6 h-6" />
                  </button>
                  <button onClick={handleSwipe} className="w-16 h-16 bg-[#9F1239] text-white rounded-full flex items-center justify-center shadow-xl shadow-rose-200 transition">
                    <Heart className="w-7 h-7 fill-current" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
