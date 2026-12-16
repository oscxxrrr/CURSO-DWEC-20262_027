import { useEffect, useState } from "react";
import { getCharacters } from "./services/getCharacter";
import type { Character } from "./types/character";
import { ClipLoader } from "react-spinners";
import CharacterList from "./components/CharacterList";

function App() {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    async function load(): Promise<void> {
      try {
        const data = await getCharacters(controller.signal);
        console.log(data);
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
        {!loading && !error && (
          <CharacterList characters={characters} onDelete={handleDelete} />
        )}
      </main>
    </div>
  );
}

export default App;
