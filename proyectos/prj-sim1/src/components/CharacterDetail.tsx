import { useEffect, useState } from "react";
import type { Character } from "../types/character";
import { getCharacter } from "../services/getCharacter";

type CharacterDetailProps = {
  id: number;
  onClose: () => void;
};

function CharacterDetail({ id, onClose }: CharacterDetailProps) {
  const [character, setCharacter] = useState<Character | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    async function load(): Promise<void> {
      try {
        const data = await getCharacter(id, controller.signal);
        setCharacter(data);
      } catch (e) {
        if (!controller.signal.aborted) {
          setError(e instanceof Error ? e.message : "Error desconocido");
        }
      }
    }
    load();
    return () => controller.abort();
  }, [id]);

  return (
    <div>
      <button type="button" onClick={onClose}>
        Volver
      </button>
      {error && <p>{error}</p>}
      {!character && !error && <p>Cargando...</p>}
      {character && (
        <div>
          <img src={character.image} alt={character.name} />
          <h2>{character.name}</h2>
          <p>Estado: {character.status}</p>
          <p>Especie: {character.species}</p>
          <p>Género: {character.gender}</p>
          <p>Origen: {character.origin.name}</p>
          <p>Ubicación: {character.location.name}</p>
        </div>
      )}
    </div>
  );
}

export default CharacterDetail;
