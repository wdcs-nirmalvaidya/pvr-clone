"use client";

import { useState } from "react";
import Link from "next/link";

export interface MovieProps {
  id: string | number;
  title: string;
  posterUrl: string;
  rating: number;
  genres: string[];
  format?: string;
}

export default function MovieCard({ movie }: { movie: MovieProps }) {
  const [imageError, setImageError] = useState(false);

  if (!movie) {
    return (
      <div className="bg-[#111] border border-gray-800 rounded-xl overflow-hidden h-full flex items-center justify-center p-4">
        <p className="text-gray-500 text-sm italic">Movie data unavailable</p>
      </div>
    );
  }

  const fallbackPoster = "https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=500&auto=format&fit=crop";

  return (
    <div className="bg-white border border-gray-100 rounded-xl overflow-hidden group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 flex flex-col h-full">

      {/* Poster Container */}
      <div className="relative aspect-[2/3] w-full overflow-hidden bg-gray-100">
        <img
          src={imageError ? fallbackPoster : (movie.posterUrl || fallbackPoster)}
          alt={`${movie.title || 'Movie'} Poster`}
          onError={() => setImageError(true)}
          className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-110"
        />

        {/* Rating Badge */}
        <div className="absolute top-3 left-3 bg-[#ffc107] px-2.5 py-1 rounded text-xs font-bold text-black flex items-center gap-1 shadow-md">
          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
          {movie.rating ? movie.rating.toFixed(1) : "N/A"}
        </div>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-grow justify-between bg-white border-t border-gray-50">
        <div>
          <h2 className="text-lg font-extrabold text-[#1a1a1a] line-clamp-1 group-hover:text-[#ffc107] transition-colors" title={movie.title}>
            {movie.title || "Untitled"}
          </h2>
          <div className="flex flex-wrap items-center gap-2 mt-2">
            <span className="bg-gray-100 border border-gray-200 px-1.5 py-0.5 rounded text-[10px] font-bold text-gray-600 uppercase tracking-widest">
              {movie.format || "2D"}
            </span>
            <p className="text-gray-500 text-xs font-medium tracking-wide truncate flex-1 uppercase">
              {movie.genres?.join(" • ") || "No genres available"}
            </p>
          </div>
        </div>

        <Link href={`/movie/${movie.id}`} className="mt-5 block w-full">
          <button className="w-full bg-[#ffc107] hover:bg-[#e6ae06] text-black font-extrabold text-sm px-4 py-3 rounded-lg transition-all shadow-sm active:scale-95 flex items-center justify-center gap-2 group-hover:shadow-md border border-amber-400">
            <span>Book Ticket</span>
            <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
          </button>
        </Link>
      </div>

    </div>
  );
}