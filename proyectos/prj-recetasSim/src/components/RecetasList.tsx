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
    <div>
      <main>
        <search>
          <form action={handleSearch}>
            <label htmlFor="q">Busca tu receta por su nombre: </label>
            <input id="q" name="q" type="search" defaultValue={query} />
            <button type="submit">Buscar</button>
          </form>
        </search>
        <p>Numero de recetas: {recetas.length}</p>
        <ul>
          {recetas.map((r) => (
            <RecetasCard
              key={r.id}
              receta={r}
              onDelete={onDelete}
              onSelect={onSelect}
            />
          ))}
        </ul>
      </main>
    </div>
  );
}

export default RecetasList;
