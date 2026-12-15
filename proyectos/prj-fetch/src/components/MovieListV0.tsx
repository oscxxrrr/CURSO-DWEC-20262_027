import type { Movie } from "../types/movie";
import MovieCard from "./MovieCard";

type MovieListV0Props = {
  movies: Movie[];
  selectId: (id: number) => void;
  onDelete: (id: number) => void;
};

function MovieListV0({ movies, selectId, onDelete }: MovieListV0Props) {
  return (
    <section>
      <p>{`Numero de peliculas: ${movies.length}`}</p>
      <ul>
        {movies.map((m) => (
          <MovieCard
            key={m.id}
            movie={m}
            onDelete={onDelete}
            onSelect={selectId}
          />
        ))}
      </ul>
    </section>
  );
}

export default MovieListV0;
