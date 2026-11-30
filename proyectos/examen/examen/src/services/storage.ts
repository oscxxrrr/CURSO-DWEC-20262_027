// @author Oscar Martinez
// @fecha 20/11/2026
// @modelo A
// Bloque F · Guardar y cargar la lista en localStorage.

import type { Trail } from "../types/trail";

const KEY = "examen-modelo-a:trails"; // clave obligatoria

// Guarda la lista como texto JSON con la clave KEY.
export function saveTrails(trails: readonly Trail[]): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(trails));
  } catch {
  }
}

// Devuelve la lista guardada, o null si no hay nada, si el JSON está roto
// (try/catch) o si lo guardado no es un array (Array.isArray).
export function loadTrails(): Trail[] | null {
  const text = localStorage.getItem(KEY);
  if (text === null) return null;
  try {
    const data = JSON.parse(text);
    return data;
  } catch {
    return null;
  }
}
