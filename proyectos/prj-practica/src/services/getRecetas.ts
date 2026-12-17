import type { Receta, RecetaResponse } from "../types/receta";

export const API_URL = "https://dummyjson.com/recipes";

export async function getRecetas(signal: AbortSignal): Promise<Receta[]> {
  const response = await fetch(API_URL, { signal });
  if (!response.ok) throw new Error("Error en fetch a la api");
  const data: RecetaResponse = await response.json();
  return data.recipes;
}
