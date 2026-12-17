import { useEffect, useState } from "react";
import { getCharacters } from "./services/getCharacter";
import type { Character } from "./types/character";
import { ClipLoader } from "react-spinners";
import CharacterList from "./components/CharacterList";
import CharacterDetail from "./components/CharacterDetail";

function App() {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<number | null>(null);
  useEffect(() => {
    const controller = new AbortController();
    async function load(): Promise<void> {
      try {
        const data = await getCharacters(controller.signal);
        setCharacters(data);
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
    setCharacters((cPrev) => cPrev.filter((m) => m.id !== id));
  }

  const visible = characters.filter((c) =>
    c.name.toLowerCase().includes(query.trim().toLowerCase()),
  );
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950 text-white">
      <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <h1 className="mb-10 text-center text-5xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl">
          <span className="bg-gradient-to-r from-lime-300 via-emerald-400 to-cyan-400 bg-clip-text text-transparent">
            Rick y Morty
          </span>{" "}
          {loading && (
            <span className="inline-block align-middle">
              <ClipLoader color="#a3e635" size={36} />
            </span>
          )}
        </h1>

        {error && (
          <p className="mx-auto max-w-md rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-center text-red-300">
            {error}
          </p>
        )}
        {!loading && !error && selectedId === null && (
          <CharacterList
            characters={visible}
            onDelete={handleDelete}
            onSelect={setSelectedId}
            query={query}
            onSearch={setQuery}
          />
        )}
        {selectedId !== null && (
          <CharacterDetail
            id={selectedId}
            onClose={() => setSelectedId(null)}
          />
        )}
      </main>
    </div>
  );
}

export default App;
