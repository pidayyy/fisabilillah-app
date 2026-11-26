import React, { useState } from 'react';
import { AlertTriangle, Bell, BookOpen, CheckCircle2, Mail, Shield, ShieldOff } from 'lucide-react';

const noticeItems = [
  { title: 'Jaga komunikasi melalui pendamping', detail: 'Seluruh proses ta’aruf sebaiknya tetap melibatkan wali atau pendamping.', time: 'Panduan komunitas' },
  { title: 'Privasi profil dilindungi', detail: 'Foto dan data kontak pribadi tidak ditampilkan sebelum tahap yang disetujui.', time: 'Pembaruan keamanan' }
];

export default function KeamananLegal() {
  const [reportTarget, setReportTarget] = useState('');
  const [category, setCategory] = useState('Perilaku tidak pantas');
  const [details, setDetails] = useState('');
  const [blocked, setBlocked] = useState(false);
  const [reports, setReports] = useState([]);

  const submitReport = (event) => {
    event.preventDefault();
    setReports((items) => [{ id: Date.now(), target: reportTarget, category, details }, ...items]);
    setReportTarget('');
    setDetails('');
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] py-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <header>
          <div className="inline-flex items-center gap-2 bg-[#FFE4E6] text-[#9F1239] px-3 py-1 rounded-full text-xs font-bold mb-2">
            Modul 7 • Keamanan, Notifikasi & Legal
          </div>
          <h1 className="text-2xl font-bold text-slate-900">Keamanan dan Pusat Bantuan</h1>
          <p className="mt-1 text-sm text-slate-600">Laporkan perilaku yang mengganggu, kelola blokir, dan tinjau panduan komunitas.</p>
        </header>

        <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-6">
          <section className="bg-white p-6 rounded-2xl border border-slate-200 shadow-md">
            <h2 className="flex items-center gap-2 font-bold text-slate-900"><AlertTriangle className="w-5 h-5 text-[#9F1239]" /> Laporkan anggota</h2>
            <form onSubmit={submitReport} className="mt-5 space-y-4">
              <div>
                <label htmlFor="report-target" className="block text-xs font-bold text-slate-700 mb-1">Nama atau ID anggota</label>
                <input id="report-target" required value={reportTarget} onChange={(event) => setReportTarget(event.target.value)} placeholder="Contoh: A. R. atau k-101" className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-[#9F1239]" />
              </div>
              <div>
                <label htmlFor="report-category" className="block text-xs font-bold text-slate-700 mb-1">Kategori laporan</label>
                <select id="report-category" value={category} onChange={(event) => setCategory(event.target.value)} className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-sm bg-white">
                  <option>Perilaku tidak pantas</option>
                  <option>Informasi profil mencurigakan</option>
                  <option>Kontak di luar pendamping</option>
                  <option>Penyalahgunaan platform</option>
                </select>
              </div>
              <div>
                <label htmlFor="report-details" className="block text-xs font-bold text-slate-700 mb-1">Keterangan</label>
                <textarea id="report-details" required rows="3" value={details} onChange={(event) => setDetails(event.target.value)} className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-sm resize-y focus:outline-none focus:border-[#9F1239]" />
              </div>
              <div className="flex flex-wrap gap-3">
                <button type="submit" className="px-4 py-2.5 bg-[#9F1239] text-white rounded-xl text-sm font-bold">Kirim laporan</button>
                <button type="button" onClick={() => setBlocked(!blocked)} className="px-4 py-2.5 border border-slate-200 text-slate-700 rounded-xl text-sm font-bold inline-flex items-center gap-2">
                  {blocked ? <ShieldOff className="w-4 h-4" /> : <Shield className="w-4 h-4" />}{blocked ? 'Batalkan blokir demo' : 'Blokir anggota demo'}
                </button>
              </div>
              {blocked && <p role="status" className="text-xs text-emerald-700">Anggota demo diblokir. Profilnya tidak akan muncul di discovery.</p>}
            </form>
            {reports.length > 0 && (
              <div className="mt-6 border-t border-slate-100 pt-4">
                <h3 className="text-sm font-bold text-slate-800">Laporan terkirim</h3>
                <div className="mt-3 space-y-2">
                  {reports.map((report) => <p key={report.id} className="text-xs text-slate-600">#{report.id.toString().slice(-5)} · {report.target} · {report.category} · <span className="text-emerald-700">Menunggu moderasi</span></p>)}
                </div>
              </div>
            )}
          </section>

          <div className="space-y-6">
            <section className="bg-white p-6 rounded-2xl border border-slate-200 shadow-md">
              <h2 className="flex items-center gap-2 font-bold text-slate-900"><Bell className="w-5 h-5 text-[#9F1239]" /> Notifikasi</h2>
              <div className="mt-4 divide-y divide-slate-100">
                {noticeItems.map((notice) => (
                  <article key={notice.title} className="py-3 first:pt-0 last:pb-0">
                    <h3 className="text-sm font-semibold text-slate-800">{notice.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">{notice.detail}</p>
                    <p className="mt-2 text-[11px] text-slate-400">{notice.time}</p>
                  </article>
                ))}
              </div>
            </section>

            <section className="bg-white p-6 rounded-2xl border border-slate-200 shadow-md">
              <h2 className="flex items-center gap-2 font-bold text-slate-900"><BookOpen className="w-5 h-5 text-[#9F1239]" /> Legal & bantuan</h2>
              <div className="mt-4 space-y-3 text-sm text-slate-600">
                <details className="border-b border-slate-100 pb-3">
                  <summary className="font-semibold cursor-pointer">Privasi dan penggunaan data</summary>
                  <p className="mt-2 text-xs leading-relaxed">Data pribadi demo disimpan lokal di browser. Jangan masukkan data sensitif ke prototype ini.</p>
                </details>
                <details className="border-b border-slate-100 pb-3">
                  <summary className="font-semibold cursor-pointer">Panduan komunitas</summary>
                  <p className="mt-2 text-xs leading-relaxed">Jaga adab, hormati batasan, dan libatkan wali atau pendamping pada setiap tahapan.</p>
                </details>
                <a href="mailto:admin@jodohfisabilillah.id" className="inline-flex items-center gap-2 text-[#9F1239] font-semibold"><Mail className="w-4 h-4" /> Hubungi admin</a>
                <p className="flex items-center gap-1 text-[11px] text-slate-400"><CheckCircle2 className="w-3.5 h-3.5" /> Prototipe; laporan hanya tersimpan di sesi browser.</p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}