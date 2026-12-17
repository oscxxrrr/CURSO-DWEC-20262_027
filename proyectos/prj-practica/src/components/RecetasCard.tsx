import type { Receta } from "../types/receta";

type RecetasCardProps = {
  receta: Receta;
  onSelect: (id: number) => void;
  onDelete: (id: number) => void;
};

function RecetasCard({ receta, onSelect, onDelete }: RecetasCardProps) {
  return (
    <div>
      <main>
        <li>
          <button type="button" onClick={() => onSelect(receta.id)}>
            <img src={receta.image} alt={receta.name} />
          </button>

          <button type="button" onClick={() => onDelete(receta.id)}>
            Borrar
          </button>
        </li>
      </main>
    </div>
  );
}

export default RecetasCard;
