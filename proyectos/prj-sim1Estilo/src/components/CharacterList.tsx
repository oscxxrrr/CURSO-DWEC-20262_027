import type { Character } from "../types/character";
import CharacterCard from "./CharacterCard";

type CharacterListProps = {
  characters: Character[];
  onDelete: (id: number) => void;
  onSelect: (id: number) => void;
  query: string;
  onSearch: (query: string) => void;
};

function CharacterList({
  characters,
  onDelete,
  onSelect,
  query,
  onSearch,
}: CharacterListProps) {
  function handleSearch(formData: FormData) {
    onSearch(String(formData.get("q")).trim());
  }

  return (
    <section>
      <search className="mb-8">
        <form
          action={handleSearch}
          className="flex flex-col gap-3 sm:flex-row sm:items-end"
        >
          <div className="flex flex-1 flex-col gap-1.5">
            <label htmlFor="q" className="text-sm font-medium text-slate-400">
              Buscar por nombre
            </label>
            <input
              id="q"
              name="q"
              type="search"
              defaultValue={query}
              placeholder="Ej: Rick Sanchez…"
              className="rounded-xl border border-slate-700 bg-slate-800/50 px-4 py-2.5 text-white placeholder-slate-500 backdrop-blur-sm transition-all duration-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/30 focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="rounded-xl bg-gradient-to-r from-emerald-600 to-cyan-600 px-6 py-2.5 font-semibold text-white shadow-lg shadow-emerald-500/20 transition-all duration-200 hover:shadow-xl hover:shadow-emerald-500/30 active:scale-[0.97]"
          >
            Buscar
          </button>
        </form>
      </search>

      <p className="mb-6 text-sm font-medium text-slate-500">
        Número de personajes:{" "}
        <span className="text-white">{characters.length}</span>
      </p>
      {characters.length === 0 && (
        <p className="text-center text-slate-400">
          No se encontraron personajes.
        </p>
      )}
      <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {characters.map((c) => (
          <CharacterCard
            key={c.id}
            character={c}
            onDelete={onDelete}
            onSelect={onSelect}
          />
        ))}
      </ul>
    </section>
  );
}

export default CharacterList;
