import type { Receta } from "../types/receta";

type RecetasDetailProps = {
  receta: Receta;
  onBack: () => void;
};

function RecetasDetail({ receta, onBack }: RecetasDetailProps) {
  return (
    <div>
      <button type="button" onClick={onBack}>
        Volver
      </button>
      <h2>{receta.name}</h2>
      <img src={receta.image} alt={receta.name} />
      <p>Cocina: {receta.cuisine}</p>
      <p>Dificultad: {receta.difficulty}</p>
      <ul>
        {receta.ingredients.map((ing) => (
          <li key={ing}>{ing}</li>
        ))}
      </ul>
    </div>
  );
}

export default RecetasDetail;
