function FormBasico() {
  function mostrarTexto(datos: FormData): void {
    // 1.- declaro una variable por cada elemento que quiero extraer del formulario
    const texto = datos.get("texto");
    // 2.- validamos los datos porque todo lo que pongamos en un input es texto
    if (typeof texto === "string") {
      console.log(texto);
    }
  }

  return (
    <div className="max-w-xl mx-auto p-8">
      <form
        action={mostrarTexto}
        className="bg-white rounded-2xl shadow-lg border border-slate-100 p-8 space-y-5"
      >
        <label className="block text-sm font-medium text-slate-700">
          Texto
          <input
            name="texto"
            aria-label="texto"
            type="text"
            placeholder="Escribe algo aqui..."
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-slate-900 text-sm shadow-sm placeholder:text-slate-400 focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 transition"
          />
        </label>
        <button
          type="submit"
          className="w-full rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 active:scale-[0.99] transition cursor-pointer"
        >
          Enviar
        </button>
        <p></p>
      </form>
    </div>
  );
}

export default FormBasico;
