import type { Receta } from "../types/receta";

type RecetasDetailProps = {
  receta: Receta;
  onBack: () => void;
};

function RecetasDetail({ receta, onBack }: RecetasDetailProps) {
  return (
    <article className="mx-auto max-w-3xl">
      <button
        type="button"
        onClick={onBack}
        className="mb-6 rounded-lg bg-stone-200 px-4 py-2 font-medium transition hover:bg-stone-300 cursor-pointer"
      >
        Volver
      </button>

      <div className="overflow-hidden rounded-2xl bg-white shadow-lg">
        <img
          src={receta.image}
          alt={receta.name}
          className="h-72 w-full object-cover sm:h-96"
        />
        <div className="p-6">
          <h2 className="mb-3 text-3xl font-bold">{receta.name}</h2>

          <div className="mb-6 flex flex-wrap gap-2 text-sm font-medium">
            <span className="rounded-full bg-orange-100 px-3 py-1 text-orange-700">
              Cocina: {receta.cuisine}
            </span>
            <span className="rounded-full bg-stone-100 px-3 py-1 text-stone-700">
              Dificultad: {receta.difficulty}
            </span>
          </div>

          <h3 className="mb-2 text-xl font-semibold">Ingredientes</h3>
          <ul className="list-inside list-disc space-y-1 text-stone-700">
            {receta.ingredients.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}

export default RecetasDetail;
