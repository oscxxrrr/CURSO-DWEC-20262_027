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
    <aside>
      <button type="button" onClick={onClose}>
        ← Volver
      </button>
      {error && <div>{error}</div>}

      {!error && movie && (
        <div>
          <div>
            <img
              src={`${API_URL}${movie.poster_path}`}
              alt={movie.title}
              width={200}
              height={300}
            />
          </div>
          <div>
            <h2>{movie.title}</h2>
            <div>
              <span>📆 {movie.release_date}</span>
              <span>★ {movie.vote_average.toFixed(1)}</span>
            </div>
            <p>{movie.overview}</p>
          </div>
        </div>
      )}
    </aside>
  );
}

export default MovieDetail;
