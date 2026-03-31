"use client";

import React from "react";
import Link from "next/link";
import { ahmedabadCinemas, Cinema } from "../../data/cinemas";

export default function CinemasPage() {
  return (
    <div className="min-h-screen bg-gray-50 pt-10 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h1 className="text-4xl font-black text-gray-900 mb-2">Cinemas in Ahmedabad</h1>
            <p className="text-gray-500 font-medium">Explore the best movie experiences near you</p>
          </div>
          <div className="hidden md:flex gap-4">
             <div className="bg-white px-4 py-2 rounded-full border border-gray-200 text-sm font-bold shadow-sm flex items-center gap-2">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                6 Cinemas Available
             </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {ahmedabadCinemas.map((cinema) => (
            <CinemaCard key={cinema.id} cinema={cinema} />
          ))}
        </div>
      </div>
    </div>
  );
}

function CinemaCard({ cinema }: { cinema: Cinema }) {
  return (
    <div className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all group cursor-pointer">
      <div className="relative h-64 overflow-hidden">
        <img 
          src={cinema.imageUrl} 
          alt={cinema.name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        <div className="absolute bottom-4 left-4">
           <span className="bg-[#ffc107] text-black text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wider">
             Premium
           </span>
        </div>
      </div>
      
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-1 group-hover:text-amber-600 transition-colors">
          {cinema.name}
        </h3>
        <p className="text-gray-500 text-sm mb-4 flex items-center gap-2">
          <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
          {cinema.address}
        </p>
        
        <div className="flex flex-wrap gap-2 mb-6">
          {cinema.amenities.map((amenity, idx) => (
            <span key={idx} className="bg-gray-50 text-gray-500 text-[10px] font-bold px-3 py-1 rounded-lg border border-gray-100">
              {amenity}
            </span>
          ))}
        </div>

        <button className="w-full bg-gray-900 hover:bg-black text-white font-bold py-3.5 rounded-2xl transition-all shadow-lg shadow-gray-900/10 active:scale-[0.98] text-sm">
          Book Show
        </button>
      </div>
    </div>
  );
}
