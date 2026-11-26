import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, ArrowRight } from 'lucide-react';

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-24 text-center">
        <div className="inline-flex items-center gap-2 bg-[#FFE4E6] text-[#9F1239] px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-6">
          <Heart className="w-3.5 h-3.5 fill-current" /> Komunitas Jodoh Fisabilillah
        </div>
        <h1 className="text-4xl sm:text-6xl font-extrabold text-slate-900 tracking-tight max-w-3xl mx-auto leading-tight">
          Menemukan Belahan Jiwa dalam <span className="text-[#9F1239]">Koridor Syar'i</span>
        </h1>
        <p className="mt-6 text-lg text-slate-600 max-w-2xl mx-auto">
          Platform ta'aruf online berbasis website dengan metode terstruktur, aman, terjaga kerahasiaannya, dan didampingi oleh mentor/ustadz komunitas.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
          <button 
            onClick={() => navigate('/auth?mode=register')}
            className="px-8 py-4 bg-[#9F1239] hover:bg-rose-700 text-white font-bold rounded-2xl shadow-xl shadow-rose-200 flex items-center justify-center gap-2 transition transform hover:-translate-y-0.5"
          >
            Mulai Perjalanan Ta'aruf <ArrowRight className="w-5 h-5" />
          </button>
          <button 
            onClick={() => navigate('/buku-pranikah')}
            className="px-8 py-4 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 font-bold rounded-2xl transition"
          >
            Pelajari Buku Pra-Nikah
          </button>
        </div>
      </div>

      <div className="bg-white py-20 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-slate-900">Alur Perjalanan Ta'aruf</h2>
            <p className="mt-2 text-slate-600">Tahapan sistematis dari pendaftaran hingga khitbah.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { step: "01", title: "Daftar & Onboarding", desc: "Pilih peran ikhwan/akhwat dan selesaikan 12 Bab Buku Pra-Nikah." },
              { step: "02", title: "Amaliyah Harian", desc: "Pencatatan 18 amalan ibadah harian selama 30 hari kedisiplinan." },
              { step: "03", title: "Cari Pasangan", desc: "Sistem filter & swipe aman dengan privasi foto terjaga." },
              { step: "04", title: "Nadzhar & Khitbah", desc: "Pertemuan resmi didampingi wali/pendamping hingga akad." }
            ].map((item, idx) => (
              <div key={idx} className="bg-[#F8FAFC] p-6 rounded-2xl border border-rose-50 relative hover:shadow-lg transition">
                <span className="text-3xl font-extrabold text-[#9F1239]/20 absolute top-4 right-4">{item.step}</span>
                <h3 className="font-bold text-slate-900 text-lg mb-2 mt-4">{item.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
