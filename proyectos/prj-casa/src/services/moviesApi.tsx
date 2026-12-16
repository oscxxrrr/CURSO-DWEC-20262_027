import type { Movie, MoviesResponse } from "../types/movie";

// funciones que se traen la data de la api
export const API_URL = "http://192.168.50.119:1492";

export async function getMovies(signal: AbortSignal): Promise<Movie[]> {
  const response = await fetch(`${API_URL}/api/movies/`, { signal });
  if (!response.ok) throw new Error(`Error: ${response.status}`);
  const data: MoviesResponse = await response.json();
  return data.results;
}

export async function getMovie(
  id: number,
  signal: AbortSignal,
): Promise<Movie> {
  const response = await fetch(`${API_URL}/api/movies/${id}`, { signal });
  if (!response.ok) throw new Error(`Error: ${response.status}`);
  const movie: Movie = await response.json();
  return movie;
}
