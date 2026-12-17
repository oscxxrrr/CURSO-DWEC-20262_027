import type { Character } from "../types/character";

const statusColor: Record<Character["status"], string> = {
  Alive: "bg-emerald-400",
  Dead: "bg-red-500",
  unknown: "bg-slate-400",
};

type CharacterCardProps = {
  character: Character;
  onDelete: (id: number) => void;
  onSelect: (id: number) => void;
};

function CharacterCard({ character, onDelete, onSelect }: CharacterCardProps) {
  return (
    <li className="group relative overflow-hidden rounded-2xl bg-slate-800/60 shadow-lg backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-emerald-500/20">
      <button
        type="button"
        onClick={() => onSelect(character.id)}
        className="w-full cursor-pointer text-left"
      >
        <div className="overflow-hidden">
          <img
            src={character.image}
            alt={character.name}
            className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
        <div className="flex items-center justify-between gap-2 p-4">
          <span className="line-clamp-1 text-lg font-semibold text-white">
            {character.name}
          </span>
          <span
            title={character.status}
            className={`h-3 w-3 shrink-0 rounded-full ${statusColor[character.status]}`}
          />
        </div>
      </button>
      <button
        type="button"
        onClick={() => onDelete(character.id)}
        aria-label={`Eliminar ${character.name}`}
        className="absolute top-3 right-3 rounded-lg bg-red-600/90 px-3 py-1.5 text-xs font-semibold text-white opacity-0 shadow-md transition-all duration-200 group-hover:opacity-100 hover:bg-red-500 focus:opacity-100 active:scale-95"
      >
        Eliminar
      </button>
    </li>
  );
}

export default CharacterCard;
