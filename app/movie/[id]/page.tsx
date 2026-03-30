import Link from "next/link";
import { allMovies } from "../../../data/movies";

const cinemas = [
  {
    name: "PVR Vegas, Dwarka",
    showtimes: ["10:30 AM", "01:45 PM", "05:00 PM", "08:15 PM", "11:30 PM"]
  },
  {
    name: "PVR INOX, Himalya Mall",
    showtimes: ["11:00 AM", "02:15 PM", "06:30 PM", "09:45 PM"]
  },
  {
    name: "PVR Priya, Vasant Vihar",
    showtimes: ["12:30 PM", "03:45 PM", "07:00 PM", "10:15 PM"]
  }
];

export default async function MovieDetails({ params }: any) {

  const { id } = await params;
  const movie = allMovies.find(m => m.id.toString() === id.toString());
  const movieTitle = movie?.title || "Movie";

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Movie Hero Section */}
      <div className="relative h-[450px] w-full bg-[#1a1a1a]">
        <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent z-10" />
        <img
          src={movie?.posterUrl || "https://m.media-amazon.com/images/I/81p+xe8cbnL._AC_SY679_.jpg"}
          className="w-full h-full object-cover opacity-50"
          alt={movieTitle}
        />
        <div className="absolute bottom-16 left-10 z-20">
          <h1 className="text-7xl font-black uppercase tracking-tighter mb-4 text-[#1a1a1a]">
            {movieTitle}
          </h1>
          <p className="text-gray-700 text-xl font-bold uppercase tracking-wide bg-white/80 backdrop-blur-sm inline-block px-4 py-2 rounded-lg">
            {movie?.genres?.join(" • ") || "Action • Sci-Fi"} • 2h 30m • UA
          </p>
        </div>
      </div>

      {/* Cinema and Showtime Selection */}
      <div className="max-w-7xl mx-auto px-10 py-20">
        <div className="flex items-center gap-3 mb-12 pb-5 border-b border-gray-100">
          <span className="w-1.5 h-8 bg-[#ffc107] rounded-sm inline-block"></span>
          <h2 className="text-4xl font-black uppercase tracking-tight text-[#1a1a1a]">Select Cinema & Showtime</h2>
        </div>

        <div className="space-y-10">
          {cinemas.map((cinema, idx) => (
            <div key={idx} className="bg-white border border-gray-100 rounded-3xl p-10 shadow-sm hover:shadow-md transition-all">
              <h3 className="text-2xl font-black mb-8 flex items-center gap-3 text-[#1a1a1a]">
                <div className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center">
                  <svg className="w-5 h-5 text-[#ffc107]" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" /></svg>
                </div>
                {cinema.name}
              </h3>
              <div className="flex flex-wrap gap-5">
                {cinema.showtimes.map((time, tIdx) => (
                  <Link
                    key={tIdx}
                    href={`/seats?movie=${encodeURIComponent(movieTitle)}&cinema=${encodeURIComponent(cinema.name)}&time=${encodeURIComponent(time)}`}
                  >
                    <button className="px-8 py-4 border-2 border-gray-100 rounded-2xl text-sm font-black text-green-600 hover:bg-[#ffc107] hover:text-black hover:border-[#ffc107] transition-all active:scale-95 shadow-sm">
                      {time}
                    </button>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}