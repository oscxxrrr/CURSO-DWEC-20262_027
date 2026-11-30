import { createForm, createInputSearch, createItem, createTittle, createUlist, getElement } from "./components/dom";
import { DEFAULT_COVER, initialBooks } from "./services/books";
import { load, save } from "./services/storage";
import "./style.css";
import type { AppState, Book } from "./types/book";
const app = getElement("#app", HTMLDivElement);

// creacion de elementos
const input = createInputSearch();
const form = createForm();
const list = createUlist();

app.append(createTittle("OSCAR MARTINEZ", "h1"), input, form, list);


// state
let state: AppState = {
  books: load() ?? initialBooks,
  search: ""
};

// funciones
function toggleFav(id: Number): void {
  const newBooks = state.books.map((b) => b.id === id ? { ...b, favorite: !b.favorite } : b);
  state = {
    ...state,
    books: newBooks
  };
  save(state.books);
  render();
}

function deleteBook(id: Number): void {
  const newBooks = state.books.filter((b) => b.id !== id);
  state = {
    ...state,
    books: newBooks
  };
  save(state.books);
  render();
}

// render
function render(): void {
  const text = state.search.trim().toLowerCase();
  const visibles = state.books.filter((b) => b.title.toLowerCase().includes(text) || b.author.toLowerCase().includes(text));
  const items = visibles.map(b => createItem(b, toggleFav, deleteBook));
  list.replaceChildren(...items);
};


// eventos
input.addEventListener("input", () => {
  const valor = input.value.trim().toLowerCase();

  state = {
    ...state,
    search: valor
  };
  render();
});

form.addEventListener("submit", (e) => {
  e.preventDefault;
  const data = new FormData(form);
  const title = String(data.get("title") ?? "").trim();
  const author = String(data.get("author") ?? "").trim();
  const year = Number(data.get("year"));

  const newBook: Book = {
    id: Math.max(...state.books.map(b => b.id)) + 1,
    title,
    author,
    year,
    cover: DEFAULT_COVER,
    favorite: false
  };

  state = {
    ...state,
    books: [...state.books, newBook]
  };
  save(state.books);
  form.reset();
  render();

});


render();
