import React, { useState } from 'react';

export default function TestingEndpoints({ isDarkMode = false }) {
  const [testResponse, setTestResponse] = useState(null);

  const triggerTest = (type) => {
    setTestResponse(type === 'amaliyah'
      ? '[POST /api/test/auto-fill-amaliyah] Berhasil mengisi 30 hari data amaliyah!'
      : "[POST /api/test/simulate-taaruf] Status ta'aruf disimulasikan ke KHITBAH!");
  };

  return (
    <section className={`admin-theme-surface space-y-5 rounded-3xl border p-6 shadow-md sm:p-8 ${isDarkMode ? 'theme-dark bg-slate-900 text-slate-100 border-slate-800' : 'theme-light bg-white text-slate-900 border-slate-200'}`}>
      <div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">Simulasi data pengujian</h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">Endpoint mock untuk menguji alur tanpa mengubah data utama.</p>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <button type="button" onClick={() => triggerTest('amaliyah')} className="rounded-xl bg-rose-800 px-4 py-3 text-sm font-semibold text-white transition hover:bg-rose-900">
          Auto-fill 30 hari amaliyah
        </button>
        <button
          type="button"
          onClick={() => triggerTest('taaruf')}
          className={`rounded-xl border px-4 py-3 text-sm font-semibold transition ${isDarkMode
            ? 'border-slate-700 bg-slate-800 text-slate-100 hover:border-rose-700 hover:bg-slate-700'
            : 'border-slate-300 bg-white text-slate-700 hover:border-slate-400 hover:bg-slate-50'
          }`}
        >
          Simulasi status ta'aruf
        </button>
      </div>
      {testResponse && (
        <div role="status" className="rounded-xl border border-rose-200 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/35 px-4 py-3 text-sm font-mono text-rose-900 dark:text-rose-200">
          {testResponse}
        </div>
      )}
    </section>
  );
}
