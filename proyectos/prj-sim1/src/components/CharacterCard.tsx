import type { Character } from "../types/character";

type CharacterCardProps = {
  character: Character;
  onDelete: (id: number) => void;
};

function CharacterCard({ character, onDelete }: CharacterCardProps) {
  return (
    <li>
      <img src={character.image} alt={character.name} />
      <span>{character.name}</span>
      <button type="button" onClick={() => onDelete(character.id)}>
        Eliminar
      </button>
    </li>
  );
}

export default CharacterCard;
