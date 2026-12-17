import type { Receta } from "../types/receta";
import RecetasCard from "./RecetasCard";

type RecetasListProps = {
  recetas: Receta[];
  onSelect: (id: number) => void;
  onDelete: (id: Number) => void;
  query: string;
  onSearch: (query: string) => void;
};

function RecetasList({
  recetas,
  onSelect,
  onDelete,
  query,
  onSearch,
}: RecetasListProps) {
  function handleSearch(formData: FormData) {
    onSearch(String(formData.get("q")).trim());
  }

  return (
    <div>
      <main>
        <search>
          <form action={handleSearch}>
            <label htmlFor="q">Busca por el nombre: </label>
            <input
              id="q"
              name="q"
              defaultValue={query}
              type="search"
              placeholder="Ej: cookies"
            />

            <button type="submit">Buscar</button>
          </form>

          <p>Total de recetas: {recetas.length}</p>
          <ul>
            {recetas.map((r) => (
              <RecetasCard
                key={r.id}
                receta={r}
                onSelect={onSelect}
                onDelete={onDelete}
              />
            ))}
          </ul>
        </search>
      </main>
    </div>
  );
}

export default RecetasList;
