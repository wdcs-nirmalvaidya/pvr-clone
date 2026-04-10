"use client";

import React from "react";
import Link from "next/link";
import { ahmedabadCinemas, Cinema } from "../../data/cinemas";

export default function CinemasPage() {
  return (
    <div className="min-h-screen bg-white text-[#0f172a] pt-16 pb-24 overflow-x-hidden relative">
      {/* Background abstract elements for real-world feel */}
      <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-[#fffbeb] to-white -z-10 blur-3xl opacity-60"></div>
      <div className="absolute top-20 right-[-10%] w-[40%] h-[400px] bg-amber-50 rounded-full blur-[100px] -z-10 opacity-40 animate-pulse"></div>

      <div className="max-w-7xl mx-auto px-6 relative">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
          <div className="animate-in fade-in slide-in-from-left-8 duration-700">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-[2px] bg-[#ffc107]"></span>
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-amber-600">Premium Experience</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-black text-[#0f172a] mb-4 tracking-tighter leading-none">
              Cinemas in <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-amber-700">Ahmedabad</span>
            </h1>
            <p className="text-gray-500 font-medium text-lg max-w-xl">
              Curating the finest cinematic destinations for your next unforgettable movie night.
            </p>
          </div>
          <div className="flex gap-4 animate-in fade-in slide-in-from-right-8 duration-700">
             <div className="glass px-6 py-3 rounded-2xl text-sm font-bold shadow-premium flex items-center gap-3 border-amber-100/50">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                </span>
                <span className="font-black text-[#0f172a]">6 Cinemas Found</span>
             </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {ahmedabadCinemas.map((cinema, idx) => (
            <div 
              key={cinema.id} 
              className="animate-in fade-in slide-in-from-bottom-8 duration-700 fill-mode-both"
              style={{ animationDelay: `${idx * 150}ms` }}
            >
              <CinemaCard cinema={cinema} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function CinemaCard({ cinema }: { cinema: Cinema }) {
  return (
    <div className="bg-white rounded-[2rem] overflow-hidden border border-gray-100 shadow-premium hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.15)] transition-all duration-500 group cursor-pointer flex flex-col h-full">
      <div className="relative h-72 overflow-hidden">
        <img 
          src={cinema.imageUrl} 
          alt={cinema.name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a]/90 via-[#0f172a]/20 to-transparent"></div>
        
        <div className="absolute top-6 right-6">
           <div className="glass px-3 py-1.5 rounded-xl border-white/20">
              <span className="flex items-center gap-1.5">
                <span className="text-amber-400">★</span>
                <span className="text-white text-[10px] font-black uppercase">4.8</span>
              </span>
           </div>
        </div>

        <div className="absolute bottom-6 left-6 right-6">
           <span className="bg-[#ffc107] text-black text-[9px] font-black px-4 py-1.5 rounded-lg uppercase tracking-widest mb-3 inline-block shadow-lg shadow-amber-500/20">
             Elite Experience
           </span>
           <h3 className="text-2xl font-black text-white leading-tight group-hover:text-amber-300 transition-colors">
            {cinema.name}
          </h3>
        </div>
      </div>
      
      <div className="p-8 flex flex-col flex-grow">
        <p className="text-gray-500 text-sm mb-6 flex items-start gap-4 font-medium leading-relaxed">
          <span className="mt-1 bg-amber-50 p-2 rounded-lg text-amber-600">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
          </span>
          {cinema.address}
        </p>
        
        <div className="flex flex-wrap gap-2 mb-8 mt-auto">
          {cinema.amenities.map((amenity, idx) => (
            <span key={idx} className="bg-gray-50 text-gray-400 text-[9px] font-black px-3 py-1.5 rounded-lg border border-gray-100 uppercase tracking-wider group-hover:bg-amber-50 group-hover:text-amber-600 group-hover:border-amber-100 transition-colors">
              {amenity}
            </span>
          ))}
        </div>

        <Link href={`/cinemas/${cinema.id}`}>
          <button className="w-full bg-[#0f172a] hover:bg-black text-white font-black py-4 rounded-[1.2rem] transition-all transform hover:-translate-y-1 active:scale-[0.98] text-xs uppercase tracking-widest shadow-xl shadow-slate-900/10 flex items-center justify-center gap-3 group/btn leading-none">
            <span>Explore Shows</span>
            <svg className="w-4 h-4 transform group-hover/btn:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
          </button>
        </Link>
      </div>
    </div>
  );
}
