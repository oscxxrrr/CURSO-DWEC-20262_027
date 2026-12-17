import { useEffect, useState } from "react";
import type { Receta } from "./types/receta";
import { getRecetas } from "./services/getRecetas";
import RecetasList from "./components/RecetasList";
import RecetasDetail from "./components/RecetasDetail";

function App() {
  const [recetas, setRecetas] = useState<Receta[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [selectId, setSelectId] = useState<number | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function load(): Promise<void> {
      try {
        const data = await getRecetas(controller.signal);
        setRecetas(data);
      } catch (error) {
        if (controller.signal.aborted) return;
        setError(error instanceof Error ? error.message : "Error desconocido");
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    load();
    return () => controller.abort();
  }, []);

  function handleDelete(id: number): void {
    setRecetas(rPreview => rPreview.filter((r) => r.id !== id));
  }

  const select = recetas.find((r) => r.id === selectId);

  const visible = recetas.filter((r) => r.name.toLowerCase().includes(query.trim().toLowerCase()));

  return (
    <div className="min-h-screen bg-amber-50 text-stone-800">
      <header className="bg-orange-600 text-white shadow-md">
        <div className="mx-auto max-w-6xl px-4 py-5">
          <h1 className="text-3xl font-bold tracking-tight">Recetas:</h1>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8">
        {loading && (
          <p className="text-center text-lg text-stone-500 animate-pulse">
            Loading...
          </p>
        )}

        {error && (
          <p className="rounded-lg border border-red-300 bg-red-100 p-4 text-red-700">
            {error}
          </p>
        )}

        {!error && !loading && selectId === null && (
          <RecetasList
            recetas={visible}
            onDelete={handleDelete}
            onSelect={setSelectId}
            query={query}
            onSearch={setQuery}
          />
        )}

        {select && (
          <RecetasDetail receta={select} onBack={() => setSelectId(null)} />
        )}
      </main>
    </div>
  );
}

export default App;
