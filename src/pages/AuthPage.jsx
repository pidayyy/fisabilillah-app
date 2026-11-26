import React, { useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Heart, UserCheck, Mail, Lock, KeyRound } from 'lucide-react';

export default function AuthPage({ onLoginSuccess }) {
  const [searchParams] = useSearchParams();
  const isRegister = searchParams.get('mode') === 'register';
  const [role, setRole] = useState('ikhwan');
  const [email, setEmail] = useState('');
  const [showResetMessage, setShowResetMessage] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onLoginSuccess) onLoginSuccess({ nama: email.split('@')[0] || 'Pengguna Demo', email, role });
    navigate('/buku-pranikah');
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-200 max-w-md w-full space-y-6">
        <div className="text-center">
          <div className="inline-flex p-3 bg-[#9F1239] text-white rounded-2xl shadow-lg shadow-rose-200 mb-3">
            <Heart className="w-6 h-6 fill-current" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900">
            {isRegister ? 'Daftar Akun Ta'aruf' : 'Masuk ke Platform'}
          </h2>
          <p className="text-xs text-slate-500 mt-1">Komunitas Jodoh Fisabilillah</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {isRegister && (
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-2">Pilih Peran Perjalanan</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setRole('ikhwan')}
                  className={`p-3 rounded-xl border text-xs font-bold transition flex items-center justify-center gap-2 ${
                    role === 'ikhwan' ? 'bg-[#9F1239] text-white border-[#9F1239]' : 'border-slate-200 text-slate-600'
                  }`}
                >
                  <UserCheck className="w-4 h-4" /> Ikhwan (Pria)
                </button>
                <button
                  type="button"
                  onClick={() => setRole('akhwat')}
                  className={`p-3 rounded-xl border text-xs font-bold transition flex items-center justify-center gap-2 ${
                    role === 'akhwat' ? 'bg-[#9F1239] text-white border-[#9F1239]' : 'border-slate-200 text-slate-600'
                  }`}
                >
                  <UserCheck className="w-4 h-4" /> Akhwat (Wanita)
                </button>
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Email</label>
            <input type="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="email@contoh.com" className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-[#9F1239]" />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Kata Sandi</label>
            <input type="password" required placeholder="••••••••" className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-[#9F1239]" />
          </div>

          <button type="submit" className="w-full py-3 bg-[#9F1239] hover:bg-rose-700 text-white font-bold rounded-xl shadow-lg shadow-rose-200 transition text-sm">
            {isRegister ? 'Daftar Sekarang' : 'Masuk Akun'}
          </button>
          {!isRegister && (
            <div className="text-center">
              <button type="button" onClick={() => setShowResetMessage(true)} className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-[#9F1239]">
                <KeyRound className="w-3.5 h-3.5" /> Lupa kata sandi?
              </button>
              {showResetMessage && <p role="status" className="mt-2 text-xs text-emerald-700">Instruksi pemulihan demo akan dikirim ke {email || 'email yang didaftarkan'}.</p>}
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
