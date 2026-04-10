import Banner from "../components/Banner";
import MovieCard from "../components/MovieCard";
import { nowShowingMovies, comingSoonMovies } from "../data/movies";


export default function Home() {
  return (
    <div className="min-h-screen bg-white text-[#0f172a] flex flex-col font-sans pb-32 selection:bg-amber-100 overflow-x-hidden">

      <Banner />

      <main className="flex-grow w-full max-w-7xl mx-auto px-6 lg:px-12 pt-24 space-y-32">

        {/* Now Showing Section */}
        <section className="animate-in fade-in slide-in-from-bottom-10 duration-1000 fill-mode-both">
          <div className="flex items-end justify-between mb-12 pb-6 border-b border-slate-100">
            <div>
              <div className="flex items-center gap-4 mb-3">
                <span className="w-10 h-[2px] bg-amber-400 rounded-full inline-block"></span>
                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-amber-600">Critics' Choice</span>
              </div>
              <h1 className="text-5xl font-black uppercase tracking-tighter text-[#0f172a] leading-none mb-4">
                Now <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-amber-700">Showing</span>
              </h1>
              <p className="text-slate-400 text-sm font-medium tracking-wide">Handpicked blockbusters currently lighting up our screens.</p>
            </div>

            <button className="hidden sm:flex items-center gap-3 text-[#0f172a] hover:text-amber-600 text-[11px] font-black uppercase tracking-[0.2em] transition-all group">
              <span>See Collection</span>
              <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center group-hover:bg-amber-50 transition-colors">
                <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
              </div>
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8">
            {nowShowingMovies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        </section>

        {/* Coming Soon Section */}
        <section className="animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-300 fill-mode-both">
          <div className="flex items-end justify-between mb-12 pb-6 border-b border-slate-100">
            <div>
              <div className="flex items-center gap-4 mb-3">
                <span className="w-10 h-[2px] bg-slate-200 rounded-full inline-block"></span>
                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400">Coming Soon</span>
              </div>
              <h1 className="text-5xl font-black uppercase tracking-tighter text-[#0f172a] leading-none mb-4">
                Watch <span className="opacity-30">List</span>
              </h1>
              <p className="text-slate-400 text-sm font-medium tracking-wide">Secure your spot for the most anticipated releases.</p>
            </div>

            <button className="hidden sm:flex items-center gap-3 text-[#0f172a] hover:text-amber-600 text-[11px] font-black uppercase tracking-[0.2em] transition-all group">
              <span>View Trailers</span>
              <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center group-hover:bg-amber-50 transition-colors">
                <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
              </div>
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8">
            {comingSoonMovies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        </section>

      </main>

    </div>
  );
}