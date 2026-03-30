import MovieCard from "../../components/MovieCard";
import { nowShowingMovies } from "../../data/movies";

export default function Movies() {
  return (
    <div className="p-10">

      <h1 className="text-3xl font-bold mb-6">🎬 Now Showing</h1>

      <div className="grid grid-cols-4 gap-6">
        {nowShowingMovies.map(movie => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>

    </div>
  );
}