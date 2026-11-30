import type { Book } from "../types/book";

// cargamos y guardamos todos los libros en el local storage
const VITE_STORAGE_KEY = import.meta.env.VITE_STORAGE_KEY ?? "biblioteca-books";


export function load(): Book[] | null {
  const text = localStorage.getItem(VITE_STORAGE_KEY);
  if (text === null) return null;
  try {
    const data = JSON.parse(text);
    return data;
  } catch {
    return null;
  }
}

export function save(book: readonly Book[]): boolean {
  try {
    localStorage.setItem(VITE_STORAGE_KEY, JSON.stringify(book));
    return true;
  } catch {
    return false;
  }
}
