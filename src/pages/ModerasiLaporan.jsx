import React from 'react';

const statusStyles = {
  Baru: 'bg-rose-100 dark:bg-rose-950/60 text-rose-800 dark:text-rose-200',
  Ditinjau: 'bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-200',
  Selesai: 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-200',
};

export default function ModerasiLaporan({ reports, onMarkReviewed, isDarkMode = false }) {
  return (
    <section className={`admin-theme-surface overflow-hidden rounded-3xl border shadow-md ${isDarkMode ? 'theme-dark bg-slate-900 text-slate-100 border-slate-800' : 'theme-light bg-white text-slate-900 border-slate-200'}`}>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[820px] border-collapse text-left text-xs sm:text-sm">
          <thead className="bg-slate-50 dark:bg-slate-800 text-xs uppercase tracking-wide text-slate-600 dark:text-slate-400">
            <tr>
              <th className="whitespace-nowrap px-4 py-3.5 font-semibold sm:px-5">Waktu</th>
              <th className="whitespace-nowrap px-4 py-3.5 font-semibold">Pelapor</th>
              <th className="whitespace-nowrap px-4 py-3.5 font-semibold">Profil Terkait</th>
              <th className="px-4 py-3.5 font-semibold">Kategori</th>
              <th className="whitespace-nowrap px-4 py-3.5 font-semibold">Status</th>
              <th className="whitespace-nowrap px-4 py-3.5 font-semibold">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {reports.length ? reports.map((report) => (
              <tr key={report.id} className="transition hover:bg-slate-50/80 dark:hover:bg-slate-800/70">
                <td className="whitespace-nowrap px-4 py-3.5 text-slate-600 dark:text-slate-400 sm:px-5">{report.waktu}</td>
                <td className="whitespace-nowrap px-4 py-3.5 font-semibold text-slate-800 dark:text-slate-200">{report.pelapor}</td>
                <td className="whitespace-nowrap px-4 py-3.5 text-slate-700 dark:text-slate-300">{report.profil}</td>
                <td className="px-4 py-3.5 text-slate-700 dark:text-slate-300">{report.kategori}</td>
                <td className="px-4 py-3.5">
                  <span className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ${statusStyles[report.status] || 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300'}`}>
                    {report.status}
                  </span>
                </td>
                <td className="px-4 py-3.5">
                  <button
                    type="button"
                    onClick={() => onMarkReviewed(report.id)}
                    disabled={report.status !== 'Baru'}
                    className="whitespace-nowrap rounded-lg border border-slate-200 dark:border-slate-800 px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-300 transition hover:border-rose-300 dark:hover:border-rose-700 hover:bg-rose-50 dark:hover:bg-rose-950/40 hover:text-rose-800 dark:hover:text-rose-200 disabled:cursor-default disabled:opacity-60"
                  >
                    {report.status === 'Baru' ? 'Tandai ditinjau' : report.status === 'Selesai' ? 'Selesai' : 'Sudah ditinjau'}
                  </button>
                </td>
              </tr>
            )) : (
              <tr><td colSpan={6} className="px-4 py-10 text-center text-sm text-slate-500 dark:text-slate-400">Belum ada laporan untuk ditinjau.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
