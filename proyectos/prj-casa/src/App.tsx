import { useEffect, useState } from "react";
import type { Movie } from "./types/movie";
import { getMovies } from "./services/moviesApi";
import { ClipLoader } from "react-spinners";
import MovieList from "./components/MovieList";
import MovieDetail from "./components/MovieDetail";

function App() {
  // estados basicos
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");

  // estado guarda el id que seleccione
  const [selectedId, setSelectedId] = useState<number | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    async function load(): Promise<void> {
      try {
        const data = await getMovies(controller.signal);
        setMovies(data);
      } catch (error) {
        setError(error instanceof Error ? error.message : "Error desconocido");
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    load();
    return () => controller.abort();
  }, []);

  function handleDelete(id: number): void {
    setMovies((moviesPrev) => moviesPrev.filter((m) => m.id !== id));
  }

  const visible = movies.filter((m) =>
    m.title.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <div>
      <main>
        <h1>
          <span>Cartelera</span>{" "}
          {loading && (
            <span>
              <ClipLoader color="#f43f5e" size={36} />
            </span>
          )}
        </h1>
        {error && <p>{error}</p>}
        {!loading &&
          !error &&
          (selectedId === null ? (
            <MovieList
              movies={visible}
              onSelect={setSelectedId}
              onDelete={handleDelete}
              query={query}
              onSearch={setQuery}
            />
          ) : (
            <MovieDetail id={selectedId} onClose={() => setSelectedId(null)} />
          ))}
      </main>
    </div>
  );
}

export default App;
