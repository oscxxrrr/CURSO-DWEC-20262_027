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
      <search>
        <form action={handleSearch}>
          <div>
            <label htmlFor="q">Buscar por nombre</label>
            <input id="q" name="q" type="search" defaultValue={query} />
          </div>

          <button type="submit">Buscar</button>
        </form>
      </search>

      <p>Número de personajes: {characters.length}</p>
      <ul>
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
