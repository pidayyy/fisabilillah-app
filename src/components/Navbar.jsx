import React from 'react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Heart, ShieldCheck, LogOut, Menu, X } from 'lucide-react';

export function MemberProgressWidget({ activePage }) {
  if (activePage === 'admin') return null;

  return (
    <div className="date-chip">
      <span className="live-dot" /> Perjalanan baikmu, hari ke-12
    </div>
  );
}

export default function Navbar({ user, onLogout }) {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const links = [
    ['/', 'Beranda'],
    ['/buku-pranikah', 'Buku Pra-Nikah'],
    ['/amaliyah', 'Amaliyah'],
    ['/kuis-kesiapan', 'Kuis Kesiapan'],
    ['/cv', 'Form CV'],
    ['/cari', 'Cari Pasangan'],
    ['/taaruf', "Status Ta'aruf"],
    ['/keamanan', 'Keamanan'],
    ['/admin', 'Panel Admin']
  ];

  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-16 flex items-center justify-between gap-4">
        <button type="button" className="flex items-center space-x-2 shrink-0" onClick={() => navigate('/')}>
          <div className="bg-[#9F1239] text-white p-2 rounded-xl shadow-md shadow-rose-200">
            <Heart className="w-5 h-5 fill-current" />
          </div>
          <span className="font-bold text-lg text-slate-800 tracking-tight">
            Ta'aruf <span className="text-[#9F1239]">Fisabilillah</span>
          </span>
        </button>

        <div className="hidden xl:flex items-center gap-4 text-xs font-medium text-slate-600">
          {links.map(([href, label]) => (
            <Link key={href} to={href} className="hover:text-[#9F1239] transition whitespace-nowrap">
              {href === '/buku-pranikah' && <ShieldCheck className="inline w-3.5 h-3.5 mr-1 text-[#9F1239]" />}{label}
            </Link>
          ))}
        </div>

        <div className="flex items-center space-x-3">
          {user ? (
            <div className="flex items-center gap-3">
              <span className="text-xs bg-[#FFE4E6] text-[#9F1239] px-3 py-1.5 rounded-full font-semibold">
                {user.role ? user.role.toUpperCase() : 'MEMBER'}
              </span>
              <button 
                onClick={() => { onLogout(); navigate('/'); }}
                className="flex items-center gap-1 text-slate-600 hover:text-[#9F1239] text-sm font-medium transition"
              >
                <LogOut className="w-4 h-4" /> Keluar
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link 
                to="/auth?mode=login" 
                className="px-4 py-2 text-sm font-semibold text-[#9F1239] hover:bg-[#FFE4E6]/50 rounded-xl transition"
              >
                Masuk
              </Link>
              <Link 
                to="/auth?mode=register" 
                className="px-4 py-2 text-sm font-semibold text-white bg-[#9F1239] hover:bg-rose-700 rounded-xl shadow-lg shadow-rose-200 transition"
              >
                Daftar Sekarang
              </Link>
            </div>
          )}
          <button
            type="button"
            aria-label={menuOpen ? 'Tutup navigasi' : 'Buka navigasi'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
            className="xl:hidden p-2 text-slate-600 hover:text-[#9F1239]"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>
      {menuOpen && (
        <div className="xl:hidden border-t border-slate-200 bg-white px-4 py-3 grid grid-cols-2 sm:grid-cols-4 gap-2 text-sm">
          {links.map(([href, label]) => (
            <Link key={href} to={href} onClick={() => setMenuOpen(false)} className="px-3 py-2 rounded-lg text-slate-600 hover:bg-rose-50 hover:text-[#9F1239]">
              {label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
