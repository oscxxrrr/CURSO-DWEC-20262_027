import type { Receta } from "../types/receta";
import RecetasCard from "./RecetasCard";

type RecetasListProps = {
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
}: RecetasListProps) {
  function handleSearch(formData: FormData) {
    onSearch(String(formData.get("q")).trim());
  }

  return (
    <section>
      <search>
        <form
          action={handleSearch}
          className="flex flex-wrap items-center gap-2 mb-4 bg-white p-4 rounded-xl shadow"
        >
          <label htmlFor="q" className="text-gray-700 w-full sm:w-auto">
            Busca tu receta por su nombre:
          </label>
          <input
            id="q"
            name="q"
            type="search"
            defaultValue={query}
            placeholder="Ej: pizza"
            className="flex-1 border border-amber-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-400"
          />
          <button
            type="submit"
            className="bg-amber-500 hover:bg-amber-600 text-white font-semibold px-4 py-2 rounded-lg cursor-pointer transition"
          >
            Buscar
          </button>
        </form>
      </search>
      <p className="text-sm text-gray-600 mb-4">
        Número de recetas: <span className="font-semibold">{recetas.length}</span>
      </p>
      {recetas.length === 0 ? (
        <p className="text-center text-gray-500 py-10">No se han encontrado recetas.</p>
      ) : (
        <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {recetas.map((r) => (
            <RecetasCard
              key={r.id}
              receta={r}
              onDelete={onDelete}
              onSelect={onSelect}
            />
          ))}
        </ul>
      )}
    </section>
  );
}

export default RecetasList;
