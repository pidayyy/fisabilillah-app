import React, { useMemo, useState } from 'react';
import { Ban, Eye, Search, ShieldCheck, UserCheck, X } from 'lucide-react';
import { mockAdminUsers } from '../data/mockData';

const badgeStyles = {
  Aktif: 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-200',
  Suspended: 'bg-rose-100 dark:bg-rose-950/60 text-rose-800 dark:text-rose-200',
  'Terverifikasi Wali': 'bg-sky-100 dark:bg-sky-950/60 text-sky-800 dark:text-sky-200',
  'Belum Lengkap': 'bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-200',
};

function Badge({ children }) {
  return <span className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ${badgeStyles[children] || 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300'}`}>{children}</span>;
}

export default function ManajemenUser({ isDarkMode = false }) {
  const [users, setUsers] = useState(mockAdminUsers);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('Semua');
  const [selectedUser, setSelectedUser] = useState(null);

  const filteredUsers = useMemo(() => {
    const normalizedSearch = search.trim().toLocaleLowerCase('id');
    return users.filter((user) => {
      const matchesSearch = !normalizedSearch || [user.nama, user.email, user.id]
        .some((value) => value?.toLocaleLowerCase('id').includes(normalizedSearch));
      const matchesRole = roleFilter === 'Semua' || user.role === roleFilter;
      return matchesSearch && matchesRole;
    });
  }, [users, search, roleFilter]);

  const toggleStatus = (userId) => {
    setUsers((current) => current.map((user) => (
      user.id === userId
        ? { ...user, status: user.status === 'Aktif' ? 'Suspended' : 'Aktif' }
        : user
    )));
    setSelectedUser((current) => current?.id === userId
      ? { ...current, status: current.status === 'Aktif' ? 'Suspended' : 'Aktif' }
      : current);
  };

  return (
    <div className={`admin-theme-surface ${isDarkMode ? 'theme-dark bg-slate-950 text-slate-100' : 'theme-light bg-[#F8FAFC] text-slate-900'}`}>
      <section className={`overflow-hidden rounded-3xl border shadow-md ${isDarkMode ? 'border-slate-800 bg-slate-900' : 'border-slate-200 bg-white'}`}>
        <div className="space-y-4 border-b border-slate-200 dark:border-slate-800 px-5 py-5 sm:px-6">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">Daftar Anggota</h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">Cari, filter, dan kelola status akun anggota komunitas.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <label className="relative block w-full sm:max-w-md">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-slate-500" aria-hidden="true" />
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Cari nama atau email..."
                aria-label="Cari nama, email, atau ID user"
                className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-2.5 pl-10 pr-3 text-sm text-slate-800 dark:text-slate-200 outline-none transition placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-rose-400 focus:ring-2 focus:ring-rose-100 dark:focus:ring-rose-900/60"
              />
            </label>
            <label className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
              <ShieldCheck className="h-4 w-4 shrink-0 text-rose-800 dark:text-rose-200" aria-hidden="true" />
              <span className="sr-only">Filter berdasarkan peran</span>
              <select
                value={roleFilter}
                onChange={(event) => setRoleFilter(event.target.value)}
                aria-label="Filter berdasarkan peran"
                className="min-w-40 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3 py-2.5 text-sm text-slate-700 dark:text-slate-300 outline-none transition focus:border-rose-400 focus:ring-2 focus:ring-rose-100 dark:focus:ring-rose-900/60"
              >
                <option value="Semua">Semua peran</option>
                <option value="Ikhwan">Ikhwan</option>
                <option value="Akhwat">Akhwat</option>
              </select>
            </label>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">Menampilkan {filteredUsers.length} dari {users.length} anggota</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] border-collapse text-left text-xs sm:text-sm">
            <thead className="bg-slate-50 dark:bg-slate-800 text-xs uppercase tracking-wide text-slate-600 dark:text-slate-400">
              <tr>
                <th className="whitespace-nowrap px-4 py-3.5 font-semibold sm:px-5">Nama User</th>
                <th className="whitespace-nowrap px-4 py-3.5 font-semibold">Peran</th>
                <th className="whitespace-nowrap px-4 py-3.5 font-semibold">Status Akun</th>
                <th className="whitespace-nowrap px-4 py-3.5 font-semibold">Verifikasi</th>
                <th className="whitespace-nowrap px-4 py-3.5 font-semibold">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filteredUsers.length ? filteredUsers.map((user) => (
                <tr key={user.id} className="transition hover:bg-slate-50/80 dark:hover:bg-slate-800/70">
                  <td className="px-4 py-3.5 sm:px-5">
                    <div className="font-semibold text-slate-800 dark:text-slate-200">{user.nama}</div>
                    <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{user.email}</div>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5 text-slate-700 dark:text-slate-300">{user.role}</td>
                  <td className="px-4 py-3.5"><Badge>{user.status}</Badge></td>
                  <td className="px-4 py-3.5"><Badge>{user.verifikasi}</Badge></td>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-2">
                      <button type="button" onClick={() => setSelectedUser(user)} className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-200 dark:border-slate-800 px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-300 transition hover:border-rose-300 dark:hover:border-rose-700 hover:bg-rose-50 dark:hover:bg-rose-950/40 hover:text-rose-800 dark:hover:text-rose-200">
                        <Eye className="h-3.5 w-3.5" /> Detail
                      </button>
                      <button type="button" onClick={() => toggleStatus(user.id)} className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-2 text-xs font-semibold transition ${user.status === 'Aktif' ? 'border border-rose-300 bg-rose-50 text-rose-800 hover:border-rose-400 hover:bg-rose-100 dark:border-rose-700 dark:bg-rose-950/50 dark:text-rose-200 dark:hover:bg-rose-900/70' : 'bg-emerald-700 dark:bg-emerald-800 text-white hover:bg-emerald-800 dark:hover:bg-emerald-700'}`}>
                        {user.status === 'Aktif' ? <><Ban className="h-3.5 w-3.5" /> Suspend</> : <><UserCheck className="h-3.5 w-3.5" /> Aktifkan</>}
                      </button>
                    </div>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={5} className="px-4 py-10 text-center text-sm text-slate-500 dark:text-slate-400">Tidak ada user yang cocok dengan pencarian atau filter ini.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {selectedUser && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/40 p-4" onClick={() => setSelectedUser(null)}>
          <section role="dialog" aria-modal="true" aria-labelledby="user-detail-title" className="w-full max-w-md rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-xl" onClick={(event) => event.stopPropagation()}>
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-rose-800 dark:text-rose-200">Detail anggota</span>
                <h2 id="user-detail-title" className="mt-1 text-xl font-bold text-slate-900 dark:text-slate-100">{selectedUser.nama}</h2>
              </div>
              <button type="button" onClick={() => setSelectedUser(null)} aria-label="Tutup detail" className="rounded-lg p-2 text-slate-500 dark:text-slate-400 transition hover:bg-slate-100 dark:hover:bg-slate-700 hover:text-slate-800 dark:hover:text-slate-100"><X className="h-5 w-5" /></button>
            </div>
            <dl className="mt-5 space-y-3 rounded-2xl bg-slate-50 dark:bg-slate-800 p-4 text-sm">
              <div className="flex justify-between gap-4"><dt className="text-slate-500 dark:text-slate-400">ID User</dt><dd className="font-medium text-slate-800 dark:text-slate-200">{selectedUser.id}</dd></div>
              <div className="flex justify-between gap-4"><dt className="text-slate-500 dark:text-slate-400">Email</dt><dd className="break-all text-right font-medium text-slate-800 dark:text-slate-200">{selectedUser.email}</dd></div>
              <div className="flex justify-between gap-4"><dt className="text-slate-500 dark:text-slate-400">Peran</dt><dd className="font-medium text-slate-800 dark:text-slate-200">{selectedUser.role}</dd></div>
              <div className="flex justify-between gap-4"><dt className="text-slate-500 dark:text-slate-400">Status</dt><dd><Badge>{selectedUser.status}</Badge></dd></div>
              <div className="flex justify-between gap-4"><dt className="text-slate-500 dark:text-slate-400">Verifikasi</dt><dd><Badge>{selectedUser.verifikasi}</Badge></dd></div>
            </dl>
          </section>
        </div>
      )}
    </div>
  );
}
