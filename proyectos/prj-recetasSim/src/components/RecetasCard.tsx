import type { Receta } from "../types/receta";

type RecetasCardProps = {
  receta: Receta;
  onDelete: (id: number) => void;
  onSelect: (id: number) => void;
};

function RecetasCard({ receta, onDelete, onSelect }: RecetasCardProps) {
  return (
    <div>
      <main>
        <li>
          <button type="button" onClick={() => onSelect(receta.id)}>
            <img src={receta.image} alt={receta.name} />
            <p>{receta.name}</p>
          </button>

          <button type="button" onClick={() => onDelete(receta.id)}>
            Eliminar
          </button>
        </li>
      </main>
    </div>
  );
}

export default RecetasCard;
