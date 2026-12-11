import { API_URL } from "../services/moviesApi";
import type { Movie } from "../types/movie";

type MovieCardProps = {
  movie: Movie;
  onSelect: (id: number) => void;
  onDelete: (id: number) => void;
};

function MovieCard({ movie, onSelect, onDelete }: MovieCardProps) {
  return (
    <li>
      <button onClick={() => onSelect(movie.id)}>
        <img
          src={`${API_URL}${movie.poster_path} `}
          alt={movie.title}
          width={300}
        />
        <div>
          <h3>{movie.title}</h3>
          <p>
            {movie.release_date.slice(0, 4)} -- {movie.vote_average.toFixed(1)}
          </p>
        </div>
      </button>

      <div>
        <button
          type="button"
          onClick={() => onDelete(movie.id)}
          aria-label={`Eliminar ${movie.title} de la tienda`}
          className="border-2 bg-red-600 "
        >
          Eliminar
        </button>
      </div>
    </li>
  );
}

export default MovieCard;
