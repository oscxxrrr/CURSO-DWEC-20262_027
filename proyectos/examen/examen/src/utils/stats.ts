// @author  Oscar Martinez Cabrera
// @fecha 20/11/2026
// @modelo A
// Bloque B · Funciones de cálculo. NO cambies los nombres ni los parámetros:
// se corrigen ejecutándolas con datos de prueba.
// Son puras: no tocan el DOM, no leen el estado y no modifican la lista.
// Cada función devuelve ahora un valor provisional para que la app arranque.

import type { Trail } from "../types/trail";

// B1 · Suma de los km de todas las rutas. Lista vacía: 0.
/**
 *  La suma de los kilometros de todas las rutas y si esta vacia un error controlado
 * @param trails Lista de Trail
 * @returns number -> total km
 */
export function totalKm(trails: readonly Trail[]): number {
  let cont = 0;
  if (trails.length === 0) {
    throw new Error("La hay rutas para calcular el total de km");
  }
  trails.map((t) => cont = cont + t.km);
  return cont;
}

// B2 · Desnivel medio redondeado al entero más cercano. Lista vacía: 0.
// Documentación JSDoc obligatoria (bloque A).
/**
 *  Una media total de elevation y si la lista esta vacia error controlado
 * @param trails lista Trail
 * @returns number -> media de desnivel
 */
export function averageElevation(trails: readonly Trail[]): number {
  const cont = 0;
  if (trails.length === 0) {
    throw new Error("La hay rutas para calcular la media del desnivel");
  }
  trails.map((t) => t.elevation += cont);
  return cont / trails.length;
}

// B3 · La ruta con más desnivel. Empate: la primera. Lista vacía: undefined.
// Documentación JSDoc obligatoria (bloque A).
/**
 *  La ruta mas dificil por su inclinacion
 * @param trails list Trail
 * @returns Trail -> si da una lista con rutas o undefined si esta vacia
 */
export function hardestTrail(trails: readonly Trail[]): Trail | undefined {
  if (trails.length === 0) {
    return undefined;
  }

  const elevation = (Math.max(...trails.map(t => t.elevation)));
  const trail = trails.find(t => t.elevation === elevation);
  return trail;
}

// B4 · Rutas cuyo nombre o provincia contienen el texto, sin distinguir
// mayúsculas e ignorando los espacios del principio y del final. Texto vacío: todas.
/**
 *  Sacar las rutas de la lista pasada que incluyen el texto
 * @param trails lista de Trail
 * @param text String con el texto que quiere buscar
 * @returns Trail -> lista con las rutas que tengan ese texto.
 */
export function searchTrails(trails: readonly Trail[], text: string): Trail[] {
  if (trails.length === 0) return [...trails];
  text.trim().toLowerCase();
  return trails.filter((t) => t.name.toLowerCase().includes(text) || t.province.toLowerCase().includes(text));
}

// B5 · Provincias sin repetir (usa un Set), ordenadas alfabéticamente.
/**
 *  Crear un Set con provincias sin repetir
 * @param trails list Trail
 * @returns string[] -> lista de provincias
 */
export function uniqueProvinces(trails: readonly Trail[]): string[] {
  const provincias = new Set<string>();
  trails.map((t) => provincias.add(t.province));
  // return provincias;
  return ["", ""];
}
