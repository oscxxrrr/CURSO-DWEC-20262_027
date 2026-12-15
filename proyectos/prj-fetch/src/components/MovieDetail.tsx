import { useEffect, useState } from "react";
import { API_URL, getMovie } from "../services/moviesApi";
import type { Movie } from "../types/movie";

type MovieDetailProps = {
  id: number;
  onClose: () => void;
};

function MovieDetail({ id, onClose }: MovieDetailProps) {
  const [movie, setMovie] = useState<Movie | null>(null);
  const [error, setError] = useState("");
  useEffect(() => {
    const controller = new AbortController();
    getMovie(id, controller.signal)
      .then((data) => setMovie(data))
      .catch((e) => {
        if (!controller.signal.aborted)
          setError(e instanceof Error ? e.message : "Error desconocido");
      });
    return () => controller.abort();
  }, [id]);

  return (
    <aside className="mx-auto max-w-3xl">
      <button
        type="button"
        onClick={onClose}
        className="mb-8 inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800/50 px-5 py-2.5 font-medium text-slate-300 backdrop-blur-sm transition-all duration-200 hover:border-slate-600 hover:bg-slate-700/60 hover:text-white active:scale-[0.97]"
      >
        ← Volver
      </button>
      {error && (
        <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-5 py-4 text-red-400">
          {error}
        </div>
      )}

      {!error && movie && (
        <div className="overflow-hidden rounded-2xl bg-slate-800/60 shadow-2xl backdrop-blur-sm">
          <div className="relative">
            <img
              src={`${API_URL}${movie.poster_path}`}
              alt={movie.title}
              width={200}
              height={300}
              className="w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
          </div>
          <div className="relative -mt-16 p-6 sm:p-8">
            <h2 className="mb-4 text-3xl font-bold text-white sm:text-4xl">
              {movie.title}
            </h2>
            <div className="mb-6 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-700/60 px-3 py-1 text-sm text-slate-300">
                📆 {movie.release_date}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-3 py-1 text-sm font-semibold text-emerald-400">
                ★ {movie.vote_average.toFixed(1)}
              </span>
            </div>
            <p className="leading-relaxed text-slate-400">
              {movie.overview}
            </p>
          </div>
        </div>
      )}
    </aside>
  );
}

export default MovieDetail;
