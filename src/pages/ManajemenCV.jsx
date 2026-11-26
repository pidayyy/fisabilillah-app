import React, { useState } from 'react';
import { mockCVData } from '../data/mockData';
import { CheckCircle, Eye, EyeOff, Shield } from 'lucide-react';

const sections = {
  preview: [
    ['usia', 'Usia'],
    ['domisili', 'Domisili'],
    ['pendidikan', 'Pendidikan'],
    ['pekerjaan', 'Pekerjaan'],
    ['sifatSingkat', 'Deskripsi singkat', true]
  ],
  kriteria: [
    ['usiaIdeal', 'Rentang usia ideal'],
    ['domisiliHarapan', 'Domisili yang diharapkan'],
    ['pendidikanMin', 'Pendidikan minimum'],
    ['kriteriaKhusus', 'Kriteria khusus', true]
  ],
  lengkap: [
    ['namaLengkap', 'Nama lengkap'],
    ['tanggalLahir', 'Tanggal lahir'],
    ['riwayatPendidikan', 'Riwayat pendidikan', true],
    ['namaWali', 'Nama wali'],
    ['kontakWali', 'Kontak wali']
  ]
};

const readCV = () => {
  try {
    return JSON.parse(localStorage.getItem('taaruf-cv')) || mockCVData;
  } catch {
    return mockCVData;
  }
};

export default function ManajemenCV() {
  const [activeTab, setActiveTab] = useState('preview');
  const [cvData, setCVData] = useState(readCV);
  const [saved, setSaved] = useState(false);
  const completionFields = Object.entries(sections).flatMap(([section, fields]) => fields.map(([key]) => cvData[section][key]));
  const completionPercent = Math.round((completionFields.filter((value) => String(value || '').trim()).length / completionFields.length) * 100);
  const taarufStatus = localStorage.getItem('taaruf-status') || 'MATCHED';
  const canRevealPhoto = taarufStatus === 'KHITBAH' && !cvData.lengkap.isProfileHidden;

  const updateField = (section, key, value) => {
    setCVData((current) => ({ ...current, [section]: { ...current[section], [key]: value } }));
    setSaved(false);
  };

  const saveCV = () => {
    localStorage.setItem('taaruf-cv', JSON.stringify(cvData));
    setSaved(true);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] py-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white p-6 rounded-3xl shadow-md border border-slate-200 mb-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 bg-[#FFE4E6] text-[#9F1239] px-3 py-1 rounded-full text-xs font-bold mb-2">
              Modul 4 • Manajemen CV Ta'aruf
            </div>
            <h1 className="text-2xl font-bold text-slate-900">Formulir CV 3 Tingkat</h1>
            <p className="text-slate-600 text-sm mt-1">Data dikelola secara berlapis untuk menjaga privasi dan kerahasiaan.</p>
          </div>
          <div className="bg-emerald-50 border border-emerald-100 px-4 py-3 rounded-2xl flex items-center gap-3 min-w-44">
            <CheckCircle className="w-6 h-6 text-emerald-600" />
            <div>
              <p className="text-xs font-bold text-emerald-900">Kelengkapan CV</p>
              <p className="text-sm font-extrabold text-emerald-700">{completionPercent}% Terisi</p>
            </div>
          </div>
        </div>

        <div className="flex gap-2 mb-6 bg-white p-1.5 rounded-2xl border border-slate-200 shadow-md">
          {[
            { id: 'preview', label: '1. CV Preview (Publik Member)' },
            { id: 'kriteria', label: '2. CV Kriteria Pasangan' },
            { id: 'lengkap', label: '3. CV Lengkap + Wali (Rahasia)' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 py-3 px-4 rounded-xl font-bold text-xs sm:text-sm transition ${
                activeTab === tab.id 
                  ? 'bg-[#9F1239] text-white shadow-md shadow-rose-200' 
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="bg-white p-8 rounded-3xl shadow-md border border-slate-200 space-y-6">
          {activeTab === 'lengkap' && (
            <div className="p-4 rounded-xl border border-slate-200 bg-rose-50/60 flex items-center gap-3">
              <div className={`w-14 h-14 shrink-0 rounded-full bg-slate-200 flex items-center justify-center font-bold text-slate-500 ${canRevealPhoto ? '' : 'blur-sm'}`} aria-label={canRevealPhoto ? 'Foto profil terbuka' : 'Siluet foto profil'}>
                {canRevealPhoto ? 'SA' : <Shield className="w-6 h-6" />}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-bold text-slate-800">Foto profil</p>
                <p className="text-xs text-slate-600">{canRevealPhoto ? 'Terbuka pada tahap KHITBAH.' : 'Disamarkan sampai tahap KHITBAH.'}</p>
              </div>
              <span className="ml-auto text-[#9F1239]">{canRevealPhoto ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5" />}</span>
            </div>
          )}
          {activeTab === 'preview' && (
            <div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">CV Preview (Tampil di Pencarian)</h3>
              <p className="text-sm text-slate-500 mb-6">Informasi ringkas yang dapat dilihat sesama member saat melakukan pencarian.</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {sections.preview.map(([key, label, multiline]) => (
                  <label key={key} className="block">
                    <span className="block text-xs font-bold text-slate-700 mb-1">{label}</span>
                    {multiline ? <textarea rows="3" value={cvData.preview[key]} onChange={(event) => updateField('preview', key, event.target.value)} className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm" /> : <input type="text" value={cvData.preview[key]} onChange={(event) => updateField('preview', key, event.target.value)} className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm" />}
                  </label>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'kriteria' && (
            <div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">CV Kriteria Calon Pasangan</h3>
              <p className="text-sm text-slate-500 mb-6">Kriteria idaman calon suami/istri yang Anda harapkan.</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {sections.kriteria.map(([key, label, multiline]) => (
                  <label key={key} className="block">
                    <span className="block text-xs font-bold text-slate-700 mb-1">{label}</span>
                    {multiline ? <textarea rows="4" value={cvData.kriteria[key]} onChange={(event) => updateField('kriteria', key, event.target.value)} className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm" /> : <input type="text" value={cvData.kriteria[key]} onChange={(event) => updateField('kriteria', key, event.target.value)} className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm" />}
                  </label>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'lengkap' && (
            <div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">CV Lengkap & Kontak Wali</h3>
              <p className="text-sm text-slate-500 mb-6">Data mendalam yang hanya ditukar ketika proses ta'aruf disetujui.</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {sections.lengkap.map(([key, label, multiline]) => (
                  <label key={key} className="block">
                    <span className="block text-xs font-bold text-slate-700 mb-1">{label}</span>
                    {multiline ? <textarea rows="3" value={cvData.lengkap[key]} onChange={(event) => updateField('lengkap', key, event.target.value)} className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm" /> : <input type="text" value={cvData.lengkap[key]} onChange={(event) => updateField('lengkap', key, event.target.value)} className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm" />}
                  </label>
                ))}
                <p className="sm:col-span-2 text-xs text-slate-500">Data wali diperlukan untuk proses pendampingan. Dokumen identitas wali tidak diminta.</p>
              </div>
            </div>
          )}

          <div className="pt-4 border-t border-slate-100 flex justify-end">
            <button type="button" onClick={saveCV} className="px-6 py-3 bg-[#9F1239] hover:bg-rose-700 text-white font-bold rounded-xl shadow-lg shadow-rose-200 text-sm transition">
              {saved ? 'Perubahan tersimpan' : 'Simpan Perubahan CV'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
