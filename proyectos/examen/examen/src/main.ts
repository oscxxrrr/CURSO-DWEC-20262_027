// @author Oscar Martinez Cabrera
// @fecha 20/11/2026
// @modelo A

// Estado, render() y eventos. Regla: un evento cambia el estado,
// guarda si cambia la lista y llama a render(). Nunca toca la pantalla.

import { createList, createSearchInput, createStat, createTitle, createTrailCard, createTrailForm, getElement } from "./components/dom";
import { loadTrails, saveTrails } from "./services/storage";
import { DEFAULT_IMAGE, DIFFICULTIES, initialTrails } from "./services/trails";
import "./style.css";
import type { AppState, Difficulty, Trail } from "./types/trail";
import { averageElevation, hardestTrail, searchTrails, totalKm } from "./utils/stats";

// ---------------------------------------------------------------------
// Bloque C · Montaje: crea los elementos fijos y añádelos a #app UNA vez,
// en este orden: título, buscador, formulario (con su <p> de error al
// final), <p class="counter">, <section class="stats"> y la lista.
// ---------------------------------------------------------------------

const app = getElement("#app", HTMLDivElement);
const input = createSearchInput();
const form = createTrailForm();
const list = createList();
const p = document.createElement("p");
const panelKM = createStat("KILOMETROS: ", String(totalKm(initialTrails)));
const panelAverage = createStat("DESNIVEL MEDIO: ", String(averageElevation(initialTrails)));
const panelHardTrail = createStat("RUTA MAS DURA: ", String(hardestTrail(initialTrails)));
const formStats = document.createElement("table");
formStats.append(panelKM, panelAverage, panelHardTrail);
app.append(createTitle("Rutas de senderismo", "h1"), input, form, p, formStats, list);

// ---------------------------------------------------------------------
// Bloque C · Estado: let state: AppState = { ... }
// ---------------------------------------------------------------------
let state: AppState = {
  trails: loadTrails() ?? initialTrails,
  search: ""
};
// ---------------------------------------------------------------------
// Bloque C · render(): lista, contador y panel.
// ---------------------------------------------------------------------
function render(): void {
  const text = state.search.trim().toLowerCase();
  const visibles = searchTrails(state.trails, text);
  const item = visibles.map(t => createTrailCard(t));
  list.replaceChildren(...item);
  let cont = 0;
  visibles.map((t) => t.done === true ? cont++ : cont);
  p.textContent = `Mostrando ${visibles.length} de ${state.trails.length} · Hechas: ${cont}`;
}
// ---------------------------------------------------------------------
// Bloque D · Eventos de la lista (delegación) y buscador.
// ---------------------------------------------------------------------
// fucniones
// function toggleDone(id: number): void {
//   const updateTrails = state.trails.map((t) => t.id === id ? { ...t, done: !t.done } : t);
//   state = {
//     ...state,
//     trails: [...state.trails, ...updateTrails]
//   };
//   render();
// }
//
// function onDelete(id: number): void {
//   const updateTrails = state.trails.filter((t) => t.id !== id);
//   state = {
//     ...state,
//     trails: [...state.trails, ...updateTrails]
//   };
//   render();
// }

// buscador:
input.addEventListener("input", () => {
  const valor = input.value.trim().toLowerCase();
  state = {
    ...state,
    search: valor
  };
  render();
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const data = new FormData(form);
  const name = String(data.get("name") ?? "").trim();
  const province = String(data.get("province") ?? "").trim();
  const km = Number(data.get("km"));
  const elevation = Number(data.get("elevation"));
  const dif = getElement("#seleccionDif", HTMLSelectElement);
  const valorDif = dif.value;
  const parsedDif = DIFFICULTIES.find((d) => d === valorDif) ?? DIFFICULTIES[0];


  const newTrail: Trail = {
    id: Math.max(...state.trails.map(t => t.id)) + 1,
    name,
    province,
    km,
    elevation,
    difficulty: parsedDif,
    done: false,
    image: DEFAULT_IMAGE
  };

  state = {
    ...state,
    trails: [...state.trails, newTrail]
  };
  form.reset();
  saveTrails(state.trails);
  render();
});








// ---------------------------------------------------------------------
// Bloque E · Formulario de alta.
// ---------------------------------------------------------------------

// Al final: render();
render();
