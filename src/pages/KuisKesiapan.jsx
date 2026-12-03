import React, { useState } from 'react';
import { mockKuisSoal } from '../data/mockData';
import { HelpCircle, CheckCircle2, AlertCircle, ArrowRight, ArrowLeft, Award, RotateCcw } from 'lucide-react';

export default function KuisKesiapan() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const soalAktif = mockKuisSoal[currentIndex];
  const totalSoal = mockKuisSoal.length;
  const progressPercent = Math.round(((currentIndex + 1) / totalSoal) * 100);

  const handleSelectOption = (optionIndex, bobot) => {
    setSelectedAnswers({
      ...selectedAnswers,
      [currentIndex]: { optionIndex, bobot }
    });
  };

  const handleNext = () => {
    if (currentIndex < totalSoal - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setIsSubmitted(true);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const calculateScore = () => {
    let totalBobot = 0;
    let maxBobot = totalSoal * 25;
    Object.values(selectedAnswers).forEach(ans => {
      totalBobot += ans.bobot;
    });
    return Math.round((totalBobot / maxBobot) * 100);
  };

  const score = calculateScore();
  const answeredCount = Object.keys(selectedAnswers).length;

  if (isSubmitted) {
    const isMatang = score >= 80;
    return (
      <div className="min-h-screen bg-[#F8FAFC] dark:bg-slate-950 py-12 px-4 flex items-center justify-center text-slate-900 dark:text-slate-100">
        <div className="max-w-xl w-full bg-white dark:bg-slate-900 p-8 sm:p-10 rounded-3xl shadow-xl border border-slate-200 dark:border-slate-800 text-center space-y-6">
          <div className="inline-flex p-4 bg-[#FFE4E6] text-[#9F1239] rounded-2xl shadow-md mx-auto">
            {isMatang ? <Award className="w-12 h-12" /> : <AlertCircle className="w-12 h-12" />}
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Hasil Evaluasi Kesiapan Pernikahan</h2>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">Komunitas Jodoh Fisabilillah</p>
          </div>
          
          <div className="p-6 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700">
            <p className="text-xs text-slate-600 dark:text-slate-400 font-bold uppercase tracking-wider">Skor Pemahaman Anda</p>
            <p className="text-5xl font-extrabold text-[#9F1239] mt-2">{score}%</p>
            <div className="mt-4">
              <span className={`text-xs font-bold px-4 py-2 rounded-full inline-flex items-center gap-1.5 ${isMatang ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                {isMatang ? <CheckCircle2 className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
                {isMatang ? 'Matang & Siap Melangkah' : 'Perlu Penguatan & Muhasabah'}
              </span>
            </div>
          </div>

          <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            {isMatang 
              ? "Alhamdulillah, pemahaman Anda mengenai prinsip rumah tangga islami sudah sangat baik. Anda dipersilakan melanjutkan ke tahap pencarian dan ta'aruf."
              : "Belum terlambat untuk terus belajar. Disarankan untuk membaca kembali Buku Pra-Nikah () dan memperkuat pemahaman hakikat pernikahan dalam Islam."}
          </p>

          <button 
            onClick={() => { setIsSubmitted(false); setCurrentIndex(0); setSelectedAnswers({}); }}
            className="w-full py-3.5 bg-[#9F1239] hover:bg-rose-700 text-white font-bold rounded-2xl text-sm shadow-lg shadow-rose-200 transition flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-4 h-4" /> Ulangi Kuis Refleksi
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-slate-950 py-10 text-slate-900 dark:text-slate-100">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-md border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 bg-[#FFE4E6] text-[#9F1239] px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-1">
              <HelpCircle className="w-3.5 h-3.5" /> Refleksi Diri
            </div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Kuis Kesiapan Pernikahan</h1>
          </div>
          <div className="bg-slate-100 dark:bg-slate-800 px-4 py-2 rounded-2xl text-center">
            <span className="text-xs font-bold text-slate-600 dark:text-slate-400 block">Progres Terisi</span>
            <span className="text-sm font-extrabold text-[#9F1239]">{answeredCount} / {totalSoal} Soal</span>
          </div>
        </div>

        {/* Kotak Soal Utama */}
        <div className="bg-white dark:bg-slate-900 p-8 sm:p-10 rounded-3xl shadow-md border border-slate-200 dark:border-slate-800 space-y-6">
          
          {/* Progress Bar di Atas Soal */}
          <div className="space-y-2 pb-4 border-b border-slate-200 dark:border-slate-700">
            <div className="flex flex-wrap justify-between items-center gap-2 text-xs font-bold text-slate-700 dark:text-slate-300">
              <span className="bg-rose-50 dark:bg-rose-950/50 text-[#9F1239] dark:text-rose-200 px-3 py-1 rounded-xl border border-rose-200 dark:border-rose-900">
                Pertanyaan {currentIndex + 1} dari {totalSoal}
              </span>
              <span className="text-slate-600 dark:text-slate-400">{progressPercent}% Selesai</span>
            </div>
            <div className="w-full bg-slate-200 dark:bg-slate-700 h-2.5 rounded-full overflow-hidden mt-2">
              <div 
                className="bg-[#9F1239] h-full transition-all duration-300 rounded-full" 
                style={{ width: `${progressPercent}%` }}
              ></div>
            </div>
          </div>

          {/* Pertanyaan */}
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100 leading-snug">
              {soalAktif.pertanyaan}
            </h2>
          </div>

          {/* Pilihan Ganda (Card Vertikal) */}
          <div className="space-y-3 pt-2">
            {soalAktif.pilihan.map((opsi, idx) => {
              const isSelected = selectedAnswers[currentIndex]?.optionIndex === idx;
              return (
                <div 
                  key={idx}
                  onClick={() => handleSelectOption(idx, opsi.bobot)}
                  className={`p-4 sm:p-5 rounded-2xl border transition-all cursor-pointer flex items-start gap-4 ${
                    isSelected 
                      ? 'border-[#9F1239] bg-rose-50/70 dark:bg-rose-950/30 shadow-md ring-1 ring-[#9F1239]' 
                      : 'border-slate-200 dark:border-slate-700 hover:border-rose-300 dark:hover:border-rose-700 hover:bg-slate-50 dark:hover:bg-slate-800 bg-white dark:bg-slate-900'
                  }`}
                >
                  <div className={`w-5 h-5 mt-0.5 rounded-full border flex items-center justify-center shrink-0 transition ${
                    isSelected ? 'border-[#9F1239] bg-[#9F1239] text-white' : 'border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800'
                  }`}>
                    {isSelected && <div className="w-2 h-2 rounded-full bg-white"></div>}
                  </div>
                  <span className="text-sm font-medium text-slate-800 dark:text-slate-200 leading-relaxed select-none">
                    {opsi.teks}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Tombol Navigasi Bawah */}
          <div className="flex items-center justify-between gap-3 pt-6 border-t border-slate-200 dark:border-slate-700">
            <button 
              onClick={handlePrev}
              disabled={currentIndex === 0}
              className={`px-5 py-3 rounded-2xl text-xs font-bold flex items-center gap-2 border transition ${
                currentIndex === 0 
                  ? 'opacity-40 cursor-not-allowed border-slate-200 text-slate-400 bg-slate-50' 
                  : 'border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              <ArrowLeft className="w-4 h-4" /> Sebelumnya
            </button>

            <button 
              onClick={handleNext}
              className="px-6 py-3 bg-[#9F1239] hover:bg-rose-700 text-white rounded-2xl text-xs font-bold shadow-lg shadow-rose-200 transition flex items-center gap-2"
            >
              {currentIndex === totalSoal - 1 ? 'Selesai & Lihat Hasil' : 'Pertanyaan berikutnya'} <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
