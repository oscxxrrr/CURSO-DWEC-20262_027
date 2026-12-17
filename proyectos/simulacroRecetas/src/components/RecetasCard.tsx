import type { Receta } from "../types/receta";

type RecetaCardProps = {
  receta: Receta;
  onDelete: (id: number) => void;
  onSelect: (id: number) => void;
};

function RecetasCard({ receta, onDelete, onSelect }: RecetaCardProps) {
  return (
    <li className="flex flex-col overflow-hidden rounded-xl bg-white shadow-md transition hover:-translate-y-1 hover:shadow-xl">
      <button
        type="button"
        onClick={() => onSelect(receta.id)}
        className="group flex flex-1 flex-col text-left cursor-pointer"
      >
        <img
          src={receta.image}
          alt={receta.name}
          className="aspect-video w-full object-cover transition group-hover:brightness-90"
        />
        <p className="p-4 text-lg font-semibold group-hover:text-orange-600">
          {receta.name}
        </p>
      </button>

      <button
        type="button"
        onClick={() => onDelete(receta.id)}
        className="m-4 mt-0 rounded-lg border border-red-300 px-3 py-1.5 text-sm font-medium text-red-600 transition hover:bg-red-600 hover:text-white cursor-pointer"
      >
        Borrar
      </button>
    </li>
  );
}

export default RecetasCard;
