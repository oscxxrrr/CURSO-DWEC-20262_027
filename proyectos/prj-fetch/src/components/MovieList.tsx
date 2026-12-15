import type { Movie } from "../types/movie";
import MovieCard from "./MovieCard";

type MovieListProps = {
  movies: Movie[];
  onSelect: (id: number) => void;
  onDelete: (id: number) => void;
  query: string;
  onSearch: (query: string) => void;
};

// listar o tener un listado de todas las peliculas
function MovieList({
  movies,
  onSelect,
  onDelete,
  query,
  onSearch,
}: MovieListProps) {
  function handleSearch(formData: FormData) {
    onSearch(String(formData.get("q")).trim());
  }

  return (
    <section>
      <search className="mb-8">
        <form
          action={handleSearch}
          className="flex flex-col gap-3 sm:flex-row sm:items-end"
        >
          <div className="flex flex-1 flex-col gap-1.5">
            <label htmlFor="q" className="text-sm font-medium text-slate-400">
              Buscar por título
            </label>
            <input
              id="q"
              name="q"
              type="search"
              defaultValue={query}
              placeholder="Ej: Interstellar…"
              className="rounded-xl border border-slate-700 bg-slate-800/50 px-4 py-2.5 text-white placeholder-slate-500 backdrop-blur-sm transition-all duration-200 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/30 focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="rounded-xl bg-gradient-to-r from-rose-600 to-fuchsia-600 px-6 py-2.5 font-semibold text-white shadow-lg shadow-rose-500/20 transition-all duration-200 hover:shadow-xl hover:shadow-rose-500/30 active:scale-[0.97]"
          >
            Buscar
          </button>
        </form>
      </search>

      <p className="mb-6 text-sm font-medium text-slate-500">
        Número de películas: <span className="text-white">{movies.length}</span>
      </p>
      <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {movies.slice(0, 48).map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
            onSelect={onSelect}
            onDelete={onDelete}
          />
        ))}
      </ul>
    </section>
  );
}

export default MovieList;
