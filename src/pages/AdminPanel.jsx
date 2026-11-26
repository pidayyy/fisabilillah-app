import React, { useState } from 'react';
import { mockAdminReports, mockAdminUsers } from '../data/mockData';
import ManajemenUser from './ManajemenUser.jsx';
import ModerasiLaporan from './ModerasiLaporan.jsx';
import AuditTrail from './AuditTrail.jsx';
import TestingEndpoints from './TestingEndpoints.jsx';
import { Activity, CheckCircle2, ClipboardList, ShieldCheck, Users } from 'lucide-react';

const statusStyles = {
  Baru: 'bg-rose-100 dark:bg-rose-950/60 text-rose-800 dark:text-rose-200',
  Ditinjau: 'bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-200',
  Berjalan: 'bg-sky-100 dark:bg-sky-950/60 text-sky-800 dark:text-sky-200',
  Selesai: 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-200',
  Aktif: 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-200',
  Suspended: 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300',
  Menunggu: 'bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-200',
};

function StatusBadge({ status }) {
  return (
    <span className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ${statusStyles[status] || 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300'}`}>
      {status}
    </span>
  );
}

function TableCard({ title, subtitle, headers, children, isDarkMode = false }) {
  return (
    <section className={`overflow-hidden rounded-3xl border shadow-md ${isDarkMode ? 'border-slate-800 bg-slate-900' : 'border-slate-200 bg-white'}`}>
      <div className={`border-b px-5 py-5 sm:px-6 ${isDarkMode ? 'border-slate-800' : 'border-slate-200'}`}>
        <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">{title}</h2>
        {subtitle && <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{subtitle}</p>}
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[680px] border-collapse text-left text-xs sm:text-sm">
          <thead className="bg-slate-50 dark:bg-slate-800 text-xs uppercase tracking-wide text-slate-600 dark:text-slate-400">
            <tr>{headers.map((header) => <th key={header} className="whitespace-nowrap px-4 py-3.5 font-semibold sm:px-5">{header}</th>)}</tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">{children}</tbody>
        </table>
      </div>
    </section>
  );
}

export default function AdminPanel({ activeTab = 'overview', onTabChange, isDarkMode = false }) {
  const [users] = useState(mockAdminUsers);
  const [reports, setReports] = useState(mockAdminReports);
  const activeUsers = users.filter((user) => user.status === 'Aktif').length;
  const pendingVerification = users.filter((user) => user.verifikasi !== 'Terverifikasi Wali').length;
  const activeReports = reports.filter((report) => report.status === 'Baru').length;

  const tabTitles = {
    overview: 'Ringkasan',
    users: 'Manajemen User',
    moderation: 'Moderasi Laporan',
    audit: 'Audit Trail',
    testing: 'Testing Endpoints',
  };
  const currentTab = tabTitles[activeTab] ? activeTab : 'overview';

  const markReportReviewed = (reportId) => {
    setReports((current) => current.map((report) => (
      report.id === reportId ? { ...report, status: 'Ditinjau' } : report
    )));
  };

  const summaryCards = [
    { label: 'Total anggota', value: users.length, icon: Users },
    { label: 'Anggota aktif', value: activeUsers, icon: CheckCircle2 },
    { label: 'Perlu verifikasi', value: pendingVerification, icon: ShieldCheck },
    { label: 'Laporan baru', value: activeReports, icon: Activity },
  ];

  const renderOverview = () => (
    <div className="space-y-6">
      <section aria-label="Statistik admin" className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {summaryCards.map(({ label, value, icon: Icon }) => (
          <article key={label} className={`rounded-2xl border p-5 shadow-md ${isDarkMode ? 'border-slate-800 bg-slate-900' : 'border-slate-200 bg-white'}`}>
            <div className="flex items-center justify-between gap-3">
              <span className={`text-sm font-medium ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>{label}</span>
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-rose-100 dark:bg-rose-950/60 text-rose-800 dark:text-rose-200"><Icon className="h-5 w-5" /></span>
            </div>
            <p className={`mt-4 text-3xl font-bold tracking-tight ${isDarkMode ? 'text-slate-100' : 'text-slate-950'}`}>{value}</p>
          </article>
        ))}
      </section>

      <TableCard isDarkMode={isDarkMode} title="Tabel Aktivitas & Laporan Terbaru" subtitle="Ringkasan aktivitas yang perlu diketahui pengurus." headers={['Waktu', 'Nama User', 'Aktivitas / Laporan', 'Status', 'Aksi']}>
        {reports.slice(0, 4).map((report) => (
          <tr key={report.id} className="transition hover:bg-slate-50/80 dark:hover:bg-slate-800/70">
            <td className="whitespace-nowrap px-4 py-3.5 text-slate-600 dark:text-slate-400 sm:px-5">{report.waktu}</td>
            <td className="whitespace-nowrap px-4 py-3.5 font-semibold text-slate-800 dark:text-slate-200 sm:px-5">{report.pelapor}</td>
            <td className="px-4 py-3.5 text-slate-700 dark:text-slate-300 sm:px-5">{report.kategori} · {report.profil}</td>
            <td className="px-4 py-3.5 sm:px-5"><StatusBadge status={report.status} /></td>
            <td className="px-4 py-3.5 sm:px-5">
              <button type="button" onClick={() => onTabChange?.('moderation')} disabled={report.status !== 'Baru'} className="whitespace-nowrap rounded-lg border border-slate-200 dark:border-slate-800 px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-300 transition hover:border-rose-300 dark:hover:border-rose-700 hover:bg-rose-50 dark:hover:bg-rose-950/40 hover:text-rose-800 dark:hover:text-rose-200 disabled:cursor-default disabled:opacity-60">
                {report.status === 'Baru' ? 'Tinjau' : 'Diperiksa'}
              </button>
            </td>
          </tr>
        ))}
      </TableCard>
    </div>
  );

  const renderUsers = () => <ManajemenUser isDarkMode={isDarkMode} />;

  const renderModeration = () => <ModerasiLaporan isDarkMode={isDarkMode} reports={reports} onMarkReviewed={markReportReviewed} />;

  const renderAudit = () => <AuditTrail isDarkMode={isDarkMode} />;

  const renderTesting = () => <TestingEndpoints isDarkMode={isDarkMode} />;

  const tabContent = {
    overview: renderOverview,
    users: renderUsers,
    moderation: renderModeration,
    audit: renderAudit,
    testing: renderTesting,
  }[currentTab]();

  return (
    <div className={`admin-panel-root admin-theme-surface min-h-screen py-8 ${isDarkMode ? 'theme-dark bg-slate-950 text-slate-100' : 'theme-light bg-[#F8FAFC] text-slate-900'}`}>
      <div className="mx-auto max-w-6xl space-y-6 px-4 sm:px-6 lg:px-8">
        <header className={`rounded-3xl border p-6 shadow-md ${isDarkMode ? 'border-slate-800 bg-slate-900' : 'border-slate-200 bg-white'}`}>
          <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-[#FFE4E6] px-3 py-1 text-xs font-bold text-[#9F1239]">
            Modul 8 · Panel Admin
          </div>
          <h1 className={`admin-page-title text-2xl font-bold ${isDarkMode ? 'text-slate-100' : 'text-slate-900'}`}>{tabTitles[currentTab]}</h1>
          <p className={`mt-1 text-sm ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>{currentTab === 'overview' ? 'Ringkasan operasional komunitas.' : `Kelola ${tabTitles[currentTab].toLowerCase()} komunitas.`}</p>
        </header>
        {tabContent}
      </div>
    </div>
  );
}
