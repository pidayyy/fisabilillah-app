import React from 'react';
import { mockAdminAuditTrail } from '../data/mockData';

const statusStyles = {
  Baru: 'bg-rose-100 dark:bg-rose-950/60 text-rose-800 dark:text-rose-200',
  Ditinjau: 'bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-200',
  Berjalan: 'bg-sky-100 dark:bg-sky-950/60 text-sky-800 dark:text-sky-200',
  Selesai: 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-200',
};

export default function AuditTrail({ isDarkMode = false }) {
  return (
    <section className={`admin-theme-surface overflow-hidden rounded-3xl border shadow-md ${isDarkMode ? 'theme-dark bg-slate-900 text-slate-100 border-slate-800' : 'theme-light bg-white text-slate-900 border-slate-200'}`}>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] border-collapse text-left text-xs sm:text-sm">
          <thead className="bg-slate-50 dark:bg-slate-800 text-xs uppercase tracking-wide text-slate-600 dark:text-slate-400">
            <tr>
              <th className="whitespace-nowrap px-4 py-3.5 font-semibold sm:px-5">Waktu</th>
              <th className="whitespace-nowrap px-4 py-3.5 font-semibold">Admin</th>
              <th className="px-4 py-3.5 font-semibold">Aktivitas</th>
              <th className="whitespace-nowrap px-4 py-3.5 font-semibold">Target</th>
              <th className="whitespace-nowrap px-4 py-3.5 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {mockAdminAuditTrail.map((item) => (
              <tr key={item.id} className="transition hover:bg-slate-50/80 dark:hover:bg-slate-800/70">
                <td className="whitespace-nowrap px-4 py-3.5 text-slate-600 dark:text-slate-400 sm:px-5">{item.waktu}</td>
                <td className="whitespace-nowrap px-4 py-3.5 font-semibold text-slate-800 dark:text-slate-200">{item.admin}</td>
                <td className="px-4 py-3.5 text-slate-700 dark:text-slate-300">{item.aktivitas}</td>
                <td className="whitespace-nowrap px-4 py-3.5 text-slate-600 dark:text-slate-400">{item.target}</td>
                <td className="px-4 py-3.5">
                  <span className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ${statusStyles[item.status] || 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300'}`}>
                    {item.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
