import React, { useState } from 'react';
import { mockAmaliyahList } from '../data/mockData';
import { Calendar, CheckCircle2, Quote, AlertTriangle } from 'lucide-react';

const makeInitialDays = () => Object.fromEntries(
  Array.from({ length: 30 }, (_, index) => [
    index + 1,
    mockAmaliyahList.map((item) => ({ ...item, realisasi: index === 0 ? item.realisasi : '' }))
  ])
);

const readDays = () => {
  try {
    return JSON.parse(localStorage.getItem('taaruf-amaliyah-days')) || makeInitialDays();
  } catch {
    return makeInitialDays();
  }
};

export default function AmaliyahHarian() {
  const [days, setDays] = useState(readDays);
  const [selectedDay, setSelectedDay] = useState(1);
  const amaliyahs = days[selectedDay] || mockAmaliyahList;
  const completedCount = amaliyahs.filter((item) => item.realisasi).length;
  const progressPercent = Math.round((completedCount / amaliyahs.length) * 100);

  const updateDay = (itemId, updates) => {
    const updatedDays = {
      ...days,
      [selectedDay]: amaliyahs.map((item) => item.id === itemId ? { ...item, ...updates } : item)
    };
    setDays(updatedDays);
    localStorage.setItem('taaruf-amaliyah-days', JSON.stringify(updatedDays));
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] py-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white p-6 rounded-3xl shadow-md border border-slate-200 mb-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 bg-[#FFE4E6] text-[#9F1239] px-3 py-1 rounded-full text-xs font-bold mb-2">
              Modul 3 • Amaliyah Harian (30 Hari)
            </div>
            <h1 className="text-2xl font-bold text-slate-900">Catatan Ibadah & Evaluasi</h1>
            <p className="text-slate-600 text-sm mt-1">Pantau kedisiplinan 18 amalan harianmu untuk persiapan spiritual pernikahan.</p>
          </div>
          <div className="w-full md:w-72 bg-slate-50 p-4 rounded-2xl border border-slate-100">
            <div className="flex justify-between text-xs font-bold text-slate-700 mb-1">
              <span>Pencapaian Hari Ini</span>
              <span>{completedCount}/18 · {progressPercent}%</span>
            </div>
            <div className="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden">
              <div className="bg-[#9F1239] h-full transition-all duration-300" style={{ width: `${progressPercent}%` }}></div>
            </div>
          </div>
        </div>

        <div role="note" className="mb-4 -mt-4 flex items-start gap-3 rounded-xl border-l-4 border-[#9F1239] bg-rose-50/80 px-4 py-3 text-slate-800 shadow-md">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#9F1239]" aria-hidden="true" />
          <p className="m-0 text-sm font-semibold leading-6 sm:text-base sm:leading-7">
            “Catat apa adanya dengan penuh kejujuran. Ini adalah ruang muhasabah pribadi untuk progres hijrahmu.”
          </p>
        </div>

        <section
          aria-label="Kutipan inspiratif dan pengingat"
          className="relative overflow-hidden rounded-3xl border border-rose-200/80 bg-gradient-to-br from-[#FFE4E6] via-white to-rose-50 p-5 shadow-[0_12px_32px_rgba(230,57,70,0.08)] sm:p-6 mb-8"
        >
          <div className="pointer-events-none absolute -right-8 -top-10 h-36 w-36 rounded-full bg-rose-200/30 blur-2xl" />
          <div className="relative flex items-start gap-4 sm:gap-5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-rose-200 bg-white/80 text-[#9F1239] shadow-md sm:h-12 sm:w-12">
              <Quote className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="mb-2 flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#9F1239]">
                  Pengingat ikhtiar
                </span>
              </div>
              <blockquote className="max-w-3xl text-sm font-medium leading-6 text-slate-800 sm:text-base sm:leading-7">
                “Laki-laki yang baik adalah untuk perempuan yang baik. Perbaiki diri hari ini untuk menyambut takdir terbaik-Nya.”
              </blockquote>
              <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-600">
                <span className="font-semibold text-[#9F1239]">QS. An-Nur: 26</span>
                <span aria-hidden="true" className="text-rose-300">•</span>
                <span>Terus berikhtiar dan memperbaiki diri</span>
              </div>
            </div>
          </div>
        </section>

        <div className="flex gap-2 overflow-x-auto pb-4 mb-6 no-scrollbar">
          {Array.from({ length: 30 }, (_, i) => i + 1).map((day) => (
            <button
              key={day}
              onClick={() => setSelectedDay(day)}
              aria-pressed={selectedDay === day}
              className={`px-4 py-2.5 rounded-xl font-bold text-xs shrink-0 transition ${
                selectedDay === day
                  ? 'bg-[#9F1239] text-white shadow-md shadow-rose-200'
                  : 'bg-white text-slate-600 border border-slate-200 hover:border-rose-300'
              }`}
            >
              Hari ke-{day}
            </button>
          ))}
        </div>

        <div className="bg-white rounded-3xl shadow-md border border-slate-200 overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex items-center justify-between gap-3">
            <h3 className="font-bold text-slate-900 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-[#9F1239]" /> Target & Realisasi Amalan (Hari ke-{selectedDay})
            </h3>
            <span className="text-xs bg-[#FFE4E6] text-[#9F1239] px-3 py-1 rounded-full font-semibold shrink-0">
              18 Amalan Utama
            </span>
          </div>

          <div className="divide-y divide-slate-100">
            {amaliyahs.map((item, idx) => (
              <div key={item.id} className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-rose-50/20 transition">
                <div className="flex items-start gap-3">
                  <span className="font-bold text-slate-400 text-sm w-6">{idx + 1}.</span>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">{item.nama}</h4>
                    <p className="text-xs text-slate-500 mt-0.5">Target: <span className="font-semibold text-slate-700">{item.target}</span></p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center gap-3 md:w-[55%]">
                  <label className={`inline-flex items-center gap-2 text-xs font-semibold px-3 py-2 rounded-xl border cursor-pointer ${item.realisasi ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-white text-slate-600 border-slate-200'}`}>
                    <input
                      type="checkbox"
                      checked={Boolean(item.realisasi)}
                      onChange={(event) => updateDay(item.id, { realisasi: event.target.checked ? 'Terlaksana' : '' })}
                      className="accent-[#9F1239]"
                    />
                    <CheckCircle2 className="w-4 h-4" /> {item.realisasi ? 'Terlaksana' : 'Belum terlaksana'}
                  </label>
                  <input
                    type="text"
                    value={item.evaluasi}
                    onChange={(event) => updateDay(item.id, { evaluasi: event.target.value })}
                    placeholder="Catatan / evaluasi..."
                    aria-label={`Catatan ${item.nama}`}
                    className="min-w-0 flex-1 text-xs px-3 py-2 border border-slate-200 rounded-xl focus:outline-none focus:border-[#9F1239]"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
