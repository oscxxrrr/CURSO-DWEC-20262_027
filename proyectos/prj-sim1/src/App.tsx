import { useEffect, useState } from "react";
import type { Character } from "./types/character";

function App() {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
  }, []);

  return (
    <div className="max-w-xl mx-auto p-8">
      <h1 className="text-4xl font-bold text-amber-600 mb-6">
        Personajes de Rick y Morty
      </h1>
    </div>
  );
}

export default App;
