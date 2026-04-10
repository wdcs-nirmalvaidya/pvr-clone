"use client";

import React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ahmedabadCinemas } from "../../../data/cinemas";
import { nowShowingMovies } from "../../../data/movies";

export default function CinemaDetailsPage() {
  const params = useParams();
  const id = params.id;
  const cinema = ahmedabadCinemas.find((c) => c.id.toString() === id);

  if (!cinema) {
    return <div className="min-h-screen flex items-center justify-center">Cinema not found</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Cinema Header */}
      <div className="bg-white border-b border-gray-100 pt-10 pb-12 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row gap-8 items-start md:items-center">
          <div className="w-full md:w-48 h-48 rounded-3xl overflow-hidden shadow-lg">
            <img src={cinema.imageUrl} alt={cinema.name} className="w-full h-full object-cover" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <span className="bg-amber-500 text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wider">
                PVR Premium
              </span>
              <span className="text-gray-400 text-xs font-bold uppercase tracking-widest">• Ahmedabad</span>
            </div>
            <h1 className="text-4xl font-black text-gray-900 mb-2 tracking-tight">{cinema.name}</h1>
            <p className="text-gray-500 font-medium mb-6 flex items-center gap-2">
               <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
               {cinema.address}
            </p>
            <div className="flex flex-wrap gap-2">
              {cinema.amenities.map((amenity, idx) => (
                <span key={idx} className="bg-gray-50 text-gray-600 text-[11px] font-bold px-4 py-2 rounded-xl border border-gray-100 shadow-sm">
                  {amenity}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Movie List */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex items-center gap-3 mb-12">
            <div className="w-1.5 h-8 bg-amber-500 rounded-full"></div>
            <h2 className="text-3xl font-black text-gray-900 tracking-tight uppercase">Movies & Showtimings</h2>
        </div>

        <div className="space-y-8">
          {nowShowingMovies.map((movie) => (
            <div key={movie.id} className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-all flex flex-col md:flex-row">
              <div className="w-full md:w-64 h-80 md:h-auto overflow-hidden">
                <img src={movie.posterUrl} alt={movie.title} className="w-full h-full object-cover" />
              </div>
              <div className="p-8 flex-1">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-2xl font-black text-gray-900 mb-2 tracking-tight group-hover:text-amber-600 transition-colors">
                      {movie.title}
                    </h3>
                    <div className="flex gap-2">
                      {movie.genres.map((genre, idx) => (
                        <span key={idx} className="text-gray-400 text-xs font-bold uppercase tracking-wider">{genre}{idx < movie.genres.length - 1 ? ' •' : ''}</span>
                      ))}
                    </div>
                  </div>
                  <div className="bg-gray-900 text-white text-xs font-black px-3 py-1 rounded-lg">
                    {movie.format}
                  </div>
                </div>

                <div className="pt-8 border-t border-gray-50">
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-4">Select Showtime</p>
                  <div className="flex flex-wrap gap-4">
                    {cinema.showtimes.map((time, idx) => (
                      <Link 
                        key={idx} 
                        href={`/seats?movie=${encodeURIComponent(movie.title)}&cinema=${encodeURIComponent(cinema.name)}&time=${encodeURIComponent(time)}`}
                      >
                        <button className="px-6 py-3 bg-white border border-gray-200 text-green-600 font-black text-xs rounded-xl hover:bg-amber-500 hover:text-white hover:border-amber-500 transition-all active:scale-95 shadow-sm">
                          {time}
                        </button>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
