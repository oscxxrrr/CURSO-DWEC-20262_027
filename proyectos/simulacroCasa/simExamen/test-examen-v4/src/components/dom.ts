import type { Book } from "../types/book";

export function getElement<T extends Element>(selector: string, type: new () => T): T {
  const element = document.querySelector(selector);
  if (!(element instanceof type)) {
    throw new Error(`El selector ${selector} no se ha encontrado o no es una instancia de ${type}`);
  }
  return element;
}

export function createTittle(text: string, type: "h1" | "h2" | "h3" | "h4"): HTMLHeadingElement {
  const title = document.createElement(type);
  title.textContent = text;
  return title;
}

export function createInputSearch(): HTMLInputElement {
  const input = document.createElement("input");
  input.type = "search";
  input.placeholder = "Escribe el titulo o el autor del libro";
  return input;
}

export function createUlist(): HTMLTableElement {
  const list = document.createElement("ul");
  list.className = "catalog";
  return list;
}

export function createForm(): HTMLFormElement {
  const form = document.createElement("form");

  const inputTitle = document.createElement("input");
  inputTitle.name = "title";
  inputTitle.placeholder = "Nombre autor... ";
  inputTitle.required = true;

  const inputYear = document.createElement("input");
  inputYear.placeholder = "Año del libro... ";
  inputYear.type = "number";
  inputYear.name = "year";

  const inputAuthor = document.createElement("input");
  inputAuthor.placeholder = "Nombre del autor... ";
  inputAuthor.required = true;
  inputAuthor.name = "author";

  const btnAdd = document.createElement("button");
  btnAdd.type = "submit";
  btnAdd.textContent = "Añadir";

  form.append(inputTitle, inputAuthor, inputYear, btnAdd);
  return form;
}

export function createItem(book: Book, onToggleFavorite: (id: number) => void, onDelete: (id: number) => void): HTMLLIElement {
  const item = document.createElement("li");
  const cover = document.createElement("img");
  const title = document.createElement("strong");
  const span = document.createElement("span");
  const btnFav = document.createElement("button");
  const btnDelete = document.createElement("button");

  cover.alt = `Portada de ${book.title}`;
  cover.src = book.cover;

  title.textContent = book.title;

  span.textContent = `${book.title}, ${book.author}`;


  btnFav.type = "button";
  btnFav.textContent = book.favorite ? "★ Favorito" : "☆ Favorito";
  btnFav.addEventListener("click", () => onToggleFavorite(book.id));

  btnDelete.type = "button";
  btnDelete.textContent = "Eliminar";
  btnDelete.addEventListener("click", () => onDelete(book.id));

  item.append(cover, title, span, btnFav, btnDelete);
  return item;
}
