import type { Character } from "../types/character";

type CharacterCardProps = {
  character: Character;
  onDelete: (id: number) => void;
  onSelect: (id: number) => void;
};

function CharacterCard({ character, onDelete, onSelect }: CharacterCardProps) {
  return (
    <li>
      <button type="button" onClick={() => onSelect(character.id)}>
        <img src={character.image} alt={character.name} />
        <span>{character.name}</span>
      </button>
      <button type="button" onClick={() => onDelete(character.id)}>
        Eliminar
      </button>
    </li>
  );
}

export default CharacterCard;
