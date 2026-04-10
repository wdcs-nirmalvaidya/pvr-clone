"use client";

import Link from "next/link";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-[100] w-full bg-white/80 backdrop-blur-xl border-b border-slate-100 transition-all duration-500">
      <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">

        {/* Logo and Main Nav */}
        <div className="flex items-center gap-12">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-11 h-11 bg-[#0f172a] rounded-xl flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 shadow-lg shadow-slate-900/20">
              <span className="text-white font-black text-xs tracking-tighter uppercase">PVR</span>
            </div>
            <span className="hidden sm:block text-lg font-black tracking-tighter text-[#0f172a] uppercase">Cinema<span className="text-amber-500">Plus</span></span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link href="/" className="flex items-center gap-2.5 bg-amber-400 text-[#0f172a] px-5 py-2.5 rounded-2xl text-[11px] font-black uppercase tracking-widest transition-all shadow-lg shadow-amber-200 hover:-translate-y-0.5">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" /></svg>
              Home
            </Link>
            <Link href="/movies" className="text-[#0f172a] hover:text-amber-500 text-[11px] font-black uppercase tracking-widest flex items-center gap-2 px-3 py-2 transition-all">
              Showtimes
            </Link>
            <Link href="/cinemas" className="text-[#0f172a] hover:text-amber-500 text-[11px] font-black uppercase tracking-widest flex items-center gap-2 px-3 py-2 transition-all">
              Cinemas
            </Link>
          </nav>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-8">
          <AuthStatus />
        </div>

      </div>
    </header>
  );
}

function AuthStatus() {
  const { isLoggedIn, user, logout } = useAuth();

  if (isLoggedIn) {
    return (
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-3 bg-slate-50 border border-slate-100 pl-4 pr-1 py-1 rounded-2xl transition-all group">
          <span className="text-[10px] font-black text-[#0f172a] uppercase tracking-widest">{user?.name}</span>
          <div className="w-9 h-9 bg-gradient-to-tr from-amber-400 to-amber-600 rounded-xl flex items-center justify-center text-white text-xs font-black shadow-lg shadow-amber-500/20 transition-transform group-hover:scale-110">
            {user?.name[0].toUpperCase()}
          </div>
        </div>
        <button 
          onClick={logout}
          className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400 hover:text-red-500 hover:border-red-100 transition-all p-2.5 grayscale hover:grayscale-0"
          title="Logout"
        >
          <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
        </button>
      </div>
    );
  }

  return (
    <Link href="/login">
      <button className="bg-[#0f172a] text-white text-[10px] font-black px-8 py-3.5 rounded-2xl flex items-center gap-2 transition-all transform hover:-translate-y-1 shadow-xl shadow-slate-900/10 uppercase tracking-[0.2em]">
        <span>Member Access</span>
      </button>
    </Link>
  );
}