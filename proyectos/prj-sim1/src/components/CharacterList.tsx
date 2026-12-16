import type { Character } from "../types/character";
import CharacterCard from "./CharacterCard";

type CharacterListProps = {
  characters: Character[];
  onDelete: (id: number) => void;
};

function CharacterList({ characters, onDelete }: CharacterListProps) {
  return (
    <ul>
      {characters.map((c) => (
        <CharacterCard key={c.id} character={c} onDelete={onDelete} />
      ))}
    </ul>
  );
}

export default CharacterList;
