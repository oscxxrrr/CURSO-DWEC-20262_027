import type { Receta, RecetaResponse } from "../types/receta";

export const API_URL = "https://dummyjson.com/recipes";

export async function getRecetas(signal: AbortSignal): Promise<Receta[]> {
  const response = await fetch(API_URL, { signal });
  if (!response.ok) throw new Error("Error conexion API");
  const data: RecetaResponse = await response.json();
  return data.recipes;
}
