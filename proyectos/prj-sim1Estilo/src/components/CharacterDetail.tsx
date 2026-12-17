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
    <div className="mx-auto max-w-3xl">
      <button
        type="button"
        onClick={onClose}
        className="mb-6 inline-flex items-center gap-2 rounded-lg bg-slate-800 px-4 py-2 text-sm font-medium text-slate-200 transition hover:bg-slate-700 active:scale-95"
      >
        ← Volver
      </button>
      {error && (
        <p className="rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-red-300">
          {error}
        </p>
      )}
      {!character && !error && (
        <p className="animate-pulse text-center text-slate-400">Cargando...</p>
      )}
      {character && (
        <div className="flex flex-col overflow-hidden rounded-2xl bg-slate-800/60 shadow-2xl backdrop-blur-sm sm:flex-row">
          <img
            src={character.image}
            alt={character.name}
            className="w-full object-cover sm:w-72"
          />
          <div className="flex-1 space-y-4 p-6">
            <h2 className="text-3xl font-bold text-emerald-300">
              {character.name}
            </h2>
            <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-slate-300">
              <dt className="font-semibold text-slate-400">Estado</dt>
              <dd>{character.status}</dd>
              <dt className="font-semibold text-slate-400">Especie</dt>
              <dd>{character.species}</dd>
              <dt className="font-semibold text-slate-400">Género</dt>
              <dd>{character.gender}</dd>
              <dt className="font-semibold text-slate-400">Origen</dt>
              <dd>{character.origin.name}</dd>
              <dt className="font-semibold text-slate-400">Ubicación</dt>
              <dd>{character.location.name}</dd>
            </dl>
          </div>
        </div>
      )}
    </div>
  );
}

export default CharacterDetail;
