import { useEffect, useState } from "react";
import type { Movie } from "../types/movie";
import { getMovies } from "../services/moviesApi";

// listar o tener un listado de todas las peliculas
function MovieList() {
  const [movies, setMovies] = useState<Movie[]>([]);

  // hook cuando cargo mi componente:
  useEffect(() => {
    // lo q ponga aqui es lo q quiero hacer cuando cargue el componente segun las dependencias []
    // tenemos 3 opciones:
    // 1. No poner nada despues de la coma ( sin dependencias ) ==>  se ejecuta siempre que se carga el componente y con cualquier cambio en el estado
    // 2. Poner array de dependencias vacio --> ,[] ==> se ejecuta solo 1 vez... al cargar el componente por primera vez
    // 3. Poner array de dependencias con valores separados por comas --> ,[a ,b ,c ,d] ==> se ejecuta al cargar el componente y cada vez que una dependencia
    // cambie (variables)

    getMovies().then((data) => setMovies(data));
  }, []);

  return (
    <div>
      <p>{movies.length}</p>
      {movies.map((movie) => return (
        <div>
          <p>{movie.id}</p>
          <p>{movie.title}</p>
        </div>
      )

    </div>
  );
}

export default MovieList;
