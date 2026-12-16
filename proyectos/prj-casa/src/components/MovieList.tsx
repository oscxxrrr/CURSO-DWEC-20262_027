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
      <search>
        <form action={handleSearch}>
          <div>
            <label htmlFor="q">Buscar por título</label>
            <input id="q" name="q" type="search" defaultValue={query} />
          </div>
          <button type="submit">Buscar</button>
        </form>
      </search>

      <p>
        Número de películas: <span>{movies.length}</span>
      </p>
      <ul>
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
