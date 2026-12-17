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
