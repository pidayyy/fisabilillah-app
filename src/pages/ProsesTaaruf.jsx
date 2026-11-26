import React, { useState } from 'react';
import { mockTaarufState } from '../data/mockData';
import { Calendar, Users, CheckCircle2, Lock } from 'lucide-react';

export default function ProsesTaaruf() {
  const [taaruf] = useState(mockTaarufState);

  return (
    <div className="min-h-screen bg-[#F8FAFC] py-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white p-6 rounded-3xl shadow-md border border-slate-200 mb-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 bg-[#FFE4E6] text-[#9F1239] px-3 py-1 rounded-full text-xs font-bold mb-2">
              Modul 6 • Proses Ta'aruf, Nadzhar & Khitbah
            </div>
            <h1 className="text-2xl font-bold text-slate-900">Status & Alur Ta'aruf Aktif</h1>
          </div>
          <div className="bg-[#9F1239] text-white px-5 py-2.5 rounded-2xl font-bold text-xs shadow-lg shadow-rose-200">
            STATUS: {taaruf.status}
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-md border border-slate-200 mb-8">
          <h3 className="font-bold text-slate-900 text-sm mb-4">Tahapan Hubungan Berjalan</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-center">
            {['Match', 'Nadzhar', 'Ta'aruf Berjalan', 'Khitbah'].map((step, idx) => (
              <div key={idx} className={`p-3 rounded-2xl border text-xs font-bold ${idx <= 2 ? 'bg-rose-50 border-rose-200 text-[#9F1239]' : 'bg-slate-50 border-slate-200 text-slate-400'}`}>
                {idx <= 2 ? <CheckCircle2 className="w-4 h-4 mx-auto mb-1" /> : <Lock className="w-4 h-4 mx-auto mb-1" />}
                {step}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
