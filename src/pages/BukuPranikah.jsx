import React from 'react';
import { Link } from 'react-router-dom';
import { mockBukuPranikah } from '../data/mockData';
import { CheckCircle } from 'lucide-react';

export default function BukuPranikah({ completedBab = [], onCompletedChange = () => {} }) {
  const toggleBab = (id) => onCompletedChange(
    completedBab.includes(id) ? completedBab.filter((item) => item !== id) : [...completedBab, id]
  );

  const progressPercent = Math.round((completedBab.length / mockBukuPranikah.length) * 100);
  const onboardingComplete = completedBab.length === mockBukuPranikah.length;

  return (
    <div className="min-h-screen bg-[#F8FAFC] py-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white p-6 rounded-3xl shadow-md border border-slate-200 mb-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 bg-[#FFE4E6] text-[#9F1239] px-3 py-1 rounded-full text-xs font-bold mb-2">
              Modul 2 • Gated Onboarding
            </div>
            <h1 className="text-2xl font-bold text-slate-900">Buku Pra-Nikah (12 Bab)</h1>
            <p className="text-slate-600 text-sm mt-1">Wajib diselesaikan sebelum membuka akses pencarian jodoh.</p>
          </div>
          <div className="w-full md:w-64 bg-slate-100 p-4 rounded-2xl">
            <div className="flex justify-between text-xs font-bold text-slate-700 mb-1">
              <span>Progress Membaca</span>
              <span>{progressPercent}%</span>
            </div>
            <div className="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden">
              <div className="bg-[#9F1239] h-full transition-all duration-300" style={{ width: `${progressPercent}%` }}></div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          {mockBukuPranikah.map((bab) => {
            const isCompleted = completedBab.includes(bab.id);
            return (
              <div 
                key={bab.id} 
                className={`bg-white p-5 rounded-2xl border transition flex items-center justify-between ${
                  isCompleted ? 'border-rose-200 bg-rose-50/10' : 'border-slate-200'
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className={`p-3 rounded-xl font-bold text-sm ${isCompleted ? 'bg-[#9F1239] text-white' : 'bg-slate-100 text-slate-600'}`}>
                    {bab.bab}
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900">{bab.judul}</h3>
                    <p className="text-sm text-slate-600 mt-0.5">{bab.ringkasan}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => toggleBab(bab.id)}
                  aria-pressed={isCompleted}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                    isCompleted 
                      ? 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200' 
                      : 'bg-[#FFE4E6] text-[#9F1239] hover:bg-rose-200'
                  }`}
                >
                  <CheckCircle className="w-4 h-4" /> {isCompleted ? 'Selesai Dibaca' : 'Tandai Selesai'}
                </button>
              </div>
            );
          })}
        </div>
        {onboardingComplete && (
          <div className="mt-8 p-5 bg-emerald-50 border border-emerald-200 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm font-semibold text-emerald-800">Onboarding selesai. Modul anggota sekarang terbuka.</p>
            <Link to="/amaliyah" className="px-4 py-2.5 bg-[#9F1239] text-white rounded-xl text-sm font-bold text-center">Lanjut ke Dashboard</Link>
          </div>
        )}
      </div>
    </div>
  );
}
