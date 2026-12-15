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
      } catch (e) {
        if (controller.signal.aborted) return;
        setError(e instanceof Error ? e.message : "Error desconocido");
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    load();
    // antes de salir del efecto limpiamos la respuesta
    return () => controller.abort();
  }, []);

  function handleDelete(id: number): void {
    setMovies((moviesPrev) => moviesPrev.filter((m) => m.id !== id));
  }

  const visible = movies.filter((m) =>
    m.title.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white">
      <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <h1 className="mb-10 text-center text-5xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl">
          <span className="bg-gradient-to-r from-rose-400 via-fuchsia-400 to-violet-400 bg-clip-text text-transparent">
            Cartelera
          </span>{" "}
          {loading && (
            <span className="inline-block align-middle">
              <ClipLoader color="#f43f5e" size={36} />
            </span>
          )}
        </h1>
        {error && (
          <p className="mb-6 text-center text-red-400">{error}</p>
        )}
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
