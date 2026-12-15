import { API_URL } from "../services/moviesApi";
import type { Movie } from "../types/movie";

type MovieCardProps = {
  movie: Movie;
  onSelect: (id: number) => void;
  onDelete: (id: number) => void;
};

function MovieCard({ movie, onSelect, onDelete }: MovieCardProps) {
  return (
    <li className="group relative overflow-hidden rounded-2xl bg-slate-800/60 shadow-lg backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-rose-500/10">
      <button
        onClick={() => onSelect(movie.id)}
        className="w-full cursor-pointer text-left"
      >
        <div className="relative overflow-hidden">
          <img
            src={`${API_URL}${movie.poster_path} `}
            alt={movie.title}
            width={300}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        </div>
        <div className="p-4">
          <h3 className="mb-1 text-lg font-semibold text-white line-clamp-2">
            {movie.title}
          </h3>
          <div className="flex items-center gap-3 text-sm">
            <span className="text-slate-400">
              {movie.release_date.slice(0, 4)}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-2 py-0.5 text-xs font-medium text-emerald-400">
              ★ {movie.vote_average.toFixed(1)}
            </span>
          </div>
        </div>
      </button>

      <div className="absolute top-3 right-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <button
          type="button"
          onClick={() => onDelete(movie.id)}
          aria-label={`Eliminar ${movie.title} de la tienda`}
          className="rounded-lg bg-red-600/90 px-3 py-1.5 text-xs font-semibold text-white shadow-md backdrop-blur-sm transition-all duration-200 hover:bg-red-500 hover:shadow-lg hover:shadow-red-500/25 active:scale-95"
        >
          Eliminar
        </button>
      </div>
    </li>
  );
}

export default MovieCard;
