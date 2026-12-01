// @author Oscar Martinez Cabrera
// @fecha 20/11/2026
// @modelo A

// Bloque C · Componentes: funciones que reciben datos y DEVUELVEN un elemento.
// No leen el estado ni añaden nada a la página (eso lo hace main.ts).
// Los nombres, parámetros y tipos de retorno son obligatorios: escribe el cuerpo.
// El HTML exacto que debe generar cada una está al principio de style.css.

import { DIFFICULTIES } from "../services/trails";
import type { Trail } from "../types/trail";

// Busca un elemento con querySelector y comprueba que es del tipo pedido.
// Si no existe o no es de ese tipo, lanza un Error con un mensaje claro.
/**
 *  Comprobar la instancia de un elemento.
 * @param selector el id del elemento
 * @param type una funcion que devolvera un T (Element)
 * @returns Devuelve el T -> element
 */
export function getElement<T extends Element>(selector: string, type: new () => T): T {
  const element = document.querySelector(selector);
  if (!(element instanceof type)) {
    throw new Error("Por hacer: getElement");
  }
  return element;
}

// <h1> con el texto recibido.
/**
 *  Pasado un titulo y un type de H1,2,3,4
 * @param text string textcontent
 * @param type h1 h2 h3 o h4
 * @returns HTMLHeadingElement
 */
export function createTitle(text: string, type: "h1" | "h2" | "h3" | "h4"): HTMLHeadingElement {
  const title = document.createElement(type);
  title.textContent = text;
  return title;
}

// <input type="search"> con placeholder "Buscar por nombre o provincia".
/**
 *  Crear un input
 * @returns HTMLInputElement
 */
export function createSearchInput(): HTMLInputElement {
  const input = document.createElement("input");
  input.type = "search";
  input.placeholder = "Buscar por nombre o provincia";
  return input;
}

// <form> con cinco <label>Texto <control></label> (name: name, province, km,
// elevation y difficulty) y un <button type="submit">Añadir ruta</button>.
// El <select> de dificultad lleva una opción "Elige..." con valor "" y una por
// cada valor de DIFFICULTIES (impórtalo de ../services/trails).
// El <p> del error NO va aquí: lo añade main.ts.
/**
 *  crear un formulario
 * @returns HTMLFormElement
 */
export function createTrailForm(): HTMLFormElement {
  const form = document.createElement("form");
  const name = document.createElement("label");
  const province = document.createElement("label");
  const km = document.createElement("label");
  const elevation = document.createElement("label");
  const difficulty = document.createElement("label");
  const btnAdd = document.createElement("button");

  const inputName = document.createElement("input");
  inputName.name = "name";
  const inputProvince = document.createElement("input");
  inputProvince.name = "province";
  const inputKm = document.createElement("input");
  inputKm.name = "km";
  const inputElevation = document.createElement("input");
  inputElevation.name = "elevation";

  name.textContent = "Nombre";
  name.append(inputName);


  province.textContent = "Provincia";
  province.append(inputProvince);

  km.textContent = "KM";
  km.append(inputKm);

  elevation.textContent = "Desnivel (m)";
  elevation.append(inputElevation);



  const select = document.createElement("select");
  select.id = "seleccionDif";
  select.add(new Option("Elige...", ""));
  for (const diff of DIFFICULTIES) {
    select.add(new Option(diff, diff));
  }

  difficulty.appendChild(select);

  btnAdd.textContent = "Añadir ruta";
  btnAdd.type = "submit";

  form.append(name, province, km, elevation, difficulty, btnAdd);
  return form;
}

// <ul class="trails"> vacía: render() la rellenará.
/**
 *  Crear una UList 
 * @returns HTMLUListElement
 */
export function createList(): HTMLUListElement {
  const list = document.createElement("ul");
  list.className = "trails";
  return list;
}

// Un dato del panel: <p><span>etiqueta</span><strong>valor</strong></p>
/**
 * Datos del panel
 * @param label string
 * @param value string
 * @returns HTMParagraphElement
 */
export function createStat(label: string, value: string): HTMLParagraphElement {
  const p = document.createElement("p");
  const span = document.createElement("span");
  const strong = document.createElement("strong");

  span.textContent = label;
  strong.textContent = value;
  p.append(span, strong);
  return p;
}

// La tarjeta de una ruta: <li data-id data-difficulty> con img, strong, span,
// small y dos botones (toggle y delete). Mira la tabla del enunciado.
/**
 *  creando li por cada ruta
 * @param trail Objeto ruta 
 * @returns LI
 */
export function createTrailCard(trail: Trail): HTMLLIElement {
  const item = document.createElement("li");
  item.dataset.id = String(trail.id);
  item.dataset.difficulty;

  const img = document.createElement("img");
  img.src = trail.image;

  const strong = document.createElement("strong");
  strong.textContent = trail.name;

  const span = document.createElement("span");
  span.textContent = `${trail.province} · ${trail.km} · ${trail.elevation}`;

  const small = document.createElement("small");
  small.textContent = trail.difficulty;

  const btnDone = document.createElement("button");
  btnDone.dataset.action = "toggle";
  btnDone.textContent = trail.done ? "Hecha" : "Pendiente";
  btnDone.type = "button";
  // btnDone.addEventListener("click", () => toggleDoneTrail(trail.id));

  const btnDel = document.createElement("button");
  btnDel.dataset.action = "delete";
  btnDel.textContent = "Borrar";
  btnDel.type = "button";
  // btnDel.addEventListener("click", () => onDeleteTrail(trail.id));

  item.append(img, strong, span, small, btnDone, btnDel);

  return item;
}
