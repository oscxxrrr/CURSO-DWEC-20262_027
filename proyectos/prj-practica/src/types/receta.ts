export type Receta = {
  id: number;
  name: string;
  cuisine: string;
  difficulty: "Easy" | "Medium" | "Hard";
  image: string;
  ingredients: string[];
};

export type RecetaResponse = {
  recipes: Receta[];
  total: number;
};
