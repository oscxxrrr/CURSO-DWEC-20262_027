import type { Receta } from "../types/receta";

type RecetasCardProps = {
  receta: Receta;
  onDelete: (id: number) => void;
  onSelect: (id: number) => void;
};

const difficultyColor: Record<Receta["difficulty"], string> = {
  Easy: "bg-green-100 text-green-700",
  Medium: "bg-yellow-100 text-yellow-700",
  Hard: "bg-red-100 text-red-700",
};

function RecetasCard({ receta, onDelete, onSelect }: RecetasCardProps) {
  return (
    <li className="flex flex-col bg-white rounded-xl shadow hover:shadow-lg hover:-translate-y-1 transition overflow-hidden">
      <button
        type="button"
        onClick={() => onSelect(receta.id)}
        className="text-left cursor-pointer group"
      >
        <img
          src={receta.image}
          alt={receta.name}
          className="w-full h-44 object-cover group-hover:opacity-90 transition"
        />
        <div className="p-3">
          <p className="font-semibold text-gray-800 group-hover:text-amber-600">
            {receta.name}
          </p>
          <div className="flex gap-2 mt-2 text-xs">
            <span className="bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full">
              {receta.cuisine}
            </span>
            <span className={`px-2 py-0.5 rounded-full ${difficultyColor[receta.difficulty]}`}>
              {receta.difficulty}
            </span>
          </div>
        </div>
      </button>

      <button
        type="button"
        onClick={() => onDelete(receta.id)}
        className="mx-3 mb-3 mt-auto bg-red-500 hover:bg-red-600 text-white text-sm py-1.5 rounded-lg cursor-pointer transition"
      >
        Eliminar
      </button>
    </li>
  );
}

export default RecetasCard;
