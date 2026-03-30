import Banner from "../components/Banner";
import MovieCard from "../components/MovieCard";
import { nowShowingMovies, comingSoonMovies } from "../data/movies";


export default function Home() {
  return (
    <div className="min-h-screen bg-white text-gray-900 flex flex-col font-sans pb-24">

      <Banner />

      <main className="flex-grow w-full max-w-7xl mx-auto px-6 lg:px-10 pt-16 space-y-20">

        {/* Now Showing Section */}
        <section>
          <div className="flex items-end justify-between mb-8 pb-4 border-b border-gray-100">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="w-1.5 h-7 bg-[#ffc107] rounded-sm inline-block shadow-sm"></span>
                <h1 className="text-3xl font-black uppercase tracking-tight text-[#1a1a1a]">
                  Now Showing
                </h1>
              </div>
              <p className="text-gray-500 text-sm font-medium ml-4 tracking-wide">Experience the latest blockbusters</p>
            </div>

            <button className="hidden sm:flex items-center gap-1.5 text-gray-900 hover:text-black text-sm font-extrabold uppercase tracking-widest transition-colors group">
              View All
              <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5 md:gap-7">
            {nowShowingMovies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        </section>

        {/* Coming Soon Section */}
        <section>
          <div className="flex items-end justify-between mb-8 pb-4 border-b border-gray-100">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="w-1.5 h-7 bg-gray-200 rounded-sm inline-block"></span>
                <h1 className="text-3xl font-black uppercase tracking-tight text-[#1a1a1a]">
                  Coming Soon
                </h1>
              </div>
              <p className="text-gray-500 text-sm font-medium ml-4 tracking-wide">Mark your calendars for these epic releases</p>
            </div>

            <button className="hidden sm:flex items-center gap-1.5 text-gray-900 hover:text-black text-sm font-extrabold uppercase tracking-widest transition-colors group">
              Explore
              <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5 md:gap-7">
            {comingSoonMovies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        </section>

      </main>

    </div>
  );
}