import type { Movie, MoviesResponse } from "../types/movie";

// funciones que se traen la data de la api
export const API_URL = "http://192.168.50.119:1492";

// funcion que se traiga la data... Esa funcion es asincrona

// para hacer asincrona una funcion usamos la palabra async
export async function getMovies(
  signal: AbortSignal,
): Promise<Movie[] | string> {
  try {
    const response = await fetch(`${API_URL}/api/movies`, { signal });
    if (!response.ok) throw new Error(`Error: ${response.status}`);
    const data: MoviesResponse = await response.json();
    return data.results;
  } catch (error) {
    console.error(`Error al realizar la peticion ${error}`);
    return "Error";
  }
}

// export function getMoviesThen(): Promise<Movie[] | string> {
//   return fetch(`${API_URL}/api/movies`).then((response) => {
//     if (!response.ok) throw new Error("Error");
//     return response.json() as Promise<MoviesResponse>;
//   }).then;
// }

export async function getMovie(
  id: number,
  signal: AbortSignal,
): Promise<Movie> {
  const response = await fetch(`${API_URL}/api/movies/${id}`, { signal });
  if (!response.ok) throw new Error("Error");
  const movie: Movie = await response.json();
  return movie;
}
