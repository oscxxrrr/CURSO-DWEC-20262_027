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

  const [selectedId, setSelectedId] = useState<number | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function load(): Promise<void> {
      try {
        const data = await getRecetas(controller.signal);
        setRecetas(data);
      } catch (e) {
        if (controller.signal.aborted) return;
        setError(e instanceof Error ? e.message : "Error desconocido");
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    load();
    return () => controller.abort();
  }, []);

  function handleDelete(id: number): void {
    setRecetas((rPrev) => rPrev.filter((r) => r.id !== id));
  }

  const selected = recetas.find((r) => r.id === selectedId);

  const visible = recetas.filter((r) =>
    r.name.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <div className="min-h-screen bg-amber-50">
      <header className="bg-amber-500 shadow">
        <div className="max-w-5xl mx-auto px-6 py-5">
          <h1 className="text-3xl font-bold text-white tracking-tight">
            🍳 Recetas
          </h1>
        </div>
      </header>
      <main className="max-w-5xl mx-auto p-6">
        {loading && (
          <p className="text-center text-gray-500 animate-pulse py-10">Cargando...</p>
        )}
        {error && (
          <p className="bg-red-100 border border-red-300 text-red-700 p-3 rounded-lg">
            {error}
          </p>
        )}
        {!loading && !error && selectedId === null && (
          <RecetasList
            recetas={visible}
            onDelete={handleDelete}
            onSelect={setSelectedId}
            query={query}
            onSearch={setQuery}
          />
        )}
        {selected && (
          <RecetasDetail receta={selected} onBack={() => setSelectedId(null)} />
        )}
      </main>
    </div>
  );
}

export default App;
