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

  const select = recetas.find((r) => r.id === selectId);

  const visible = recetas.filter((r) =>
    r.name.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <div>
      <main>
        <h1>
          Recetas:
          {loading && <p>Cargando...</p>}
        </h1>

        {error && <p>{error}</p>}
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
