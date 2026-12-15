function App() {
  /**
   * Promesas:
   * Tienen 3 estados:
   * 1.- Pendiente(pending)
   * 2.- Rechazado(rejected)
   * 3.- Cumplida(fulfilled)
   */

  fetch("http://192.168.50.119:1492/api/movies")
  .then((response) => {
      if (!response.ok) throw new Error(`Error: ${response.status}`);
      return response.json();
    })
    .then((data) => console.log(data.results[0].title))
    .catch((error) =>
      console.log(`No se han podido cargar las peliculas, ${error.message}`),
    );

  return (
    <div className="max-w-xl mx-auto p-8">
      <h1 className="text-4xl font-bold text-amber-600 mb-6">Ejemplo Fetch</h1>
    </div>
  );
}

export default App;
