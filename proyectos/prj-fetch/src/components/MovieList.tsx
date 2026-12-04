import { useState } from "react";
import type { Movie } from "../types/movie";

// listar o tener un listado de todas las peliculas
function MovieList() {
  const [movies, setMovies] = useState<Movie[]>([]);
}

export default MovieList;
