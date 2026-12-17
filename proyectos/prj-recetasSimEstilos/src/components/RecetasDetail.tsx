import type { Receta } from "../types/receta";

type RecetasDetailProps = {
  receta: Receta;
  onBack: () => void;
};

function RecetasDetail({ receta, onBack }: RecetasDetailProps) {
  return (
    <article className="bg-white rounded-xl shadow overflow-hidden max-w-2xl mx-auto">
      <img src={receta.image} alt={receta.name} className="w-full h-72 object-cover" />
      <div className="p-6">
        <button
          type="button"
          onClick={onBack}
          className="mb-4 text-amber-600 hover:text-amber-700 font-semibold cursor-pointer"
        >
          ← Volver
        </button>
        <h2 className="text-3xl font-bold text-gray-800 mb-3">{receta.name}</h2>
        <div className="flex gap-3 mb-6 text-sm">
          <span className="bg-amber-100 text-amber-700 px-3 py-1 rounded-full">
            Cocina: {receta.cuisine}
          </span>
          <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full">
            Dificultad: {receta.difficulty}
          </span>
        </div>
        <h3 className="text-lg font-semibold text-gray-800 mb-2">Ingredientes</h3>
        <ul className="list-disc list-inside space-y-1 text-gray-700 marker:text-amber-500">
          {receta.ingredients.map((ing) => (
            <li key={ing}>{ing}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export default RecetasDetail;
