import type { Receta } from "../types/receta";
import RecetasCard from "./RecetasCard";

type RecetasListaProps = {
  recetas: Receta[];
  onDelete: (id: number) => void;
  onSelect: (id: number) => void;
  query: string;
  onSearch: (query: string) => void;
};

function RecetasList({
  recetas,
  onDelete,
  onSelect,
  query,
  onSearch,
}: RecetasListaProps) {
  function handleSearch(formData: FormData) {
    onSearch(String(formData.get("q")).trim());
  }

  return (
    <section>
      <search className="mb-8">
        <form
          action={handleSearch}
          className="flex flex-col gap-2 sm:flex-row sm:items-end"
        >
          <div className="flex flex-1 flex-col gap-1">
            <label htmlFor="q" className="text-sm font-medium text-stone-600">
              Busca por nombre:
            </label>
            <input
              id="q"
              name="q"
              type="search"
              defaultValue={query}
              placeholder="Ej: pizza, curry..."
              className="rounded-lg border border-stone-300 bg-white px-4 py-2 shadow-sm outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200"
            />
          </div>
          <button
            type="submit"
            className="rounded-lg bg-orange-600 px-5 py-2 font-semibold text-white shadow-sm transition hover:bg-orange-700"
          >
            Buscar
          </button>
        </form>
      </search>

      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {recetas.map((r) => (
            <RecetasCard
              key={r.id}
              receta={r}
              onDelete={onDelete}
              onSelect={onSelect}
            />
          ))}
      </ul>
    </section>
  );
}

export default RecetasList;
