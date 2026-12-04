import { useActionState } from "react";

//react llama a esta funcionn cuando envias el formulario
function comprobarLogin(
  /*guion bajo es q no la usaremos*/ _mensajeAnterior: string,
  datos: FormData,
): string {
  const usuario = datos.get("usuario");
  const password = datos.get("clave");

  // usamos credenciales ficticias de prueba
  if (usuario === "root" && password === "12345") {
    return `Bienvenido ${usuario}`;
  }

  return `Usuario o contrase�a incorrectos`;
}

function Login() {
  // function inicioSesion(datos: FormData): void {
  //   const usuario = datos.get("usuario");
  //   const password = datos.get("password");
  // }

  // useActionState es un hooks que permite obtener los elementos del formulario y guardarlos en variales.
  // - mensaje --> contiene el texto que devolvio la funcion a ejecutar
  // - enviar --> es la funcion que conectamos al formulario
  // - valor iniciar --> es el mensaje inicial antes del primer input
  //  const [ mensaje , enviar  ] = useActionState(funcion_a_ejecutar, valor_inicial)

  const [mensaje, enviar] = useActionState(comprobarLogin, "");

  return (
    <div className="flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg border border-slate-100">
        <h1 className="text-2xl font-bold text-slate-900 text-center mb-6">
          Inicia Sesion
        </h1>

        <form action={enviar} className="space-y-5">
          <label className="block text-sm font-medium text-slate-700">
            Usuario
            <input
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-slate-900 text-sm shadow-sm placeholder:text-slate-400 focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 transition"
              type="text"
              name="usuario"
              required
            />
          </label>

          <label className="block text-sm font-medium text-slate-700">
            Password
            <input
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-slate-900 text-sm shadow-sm placeholder:text-slate-400 focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 transition"
              type="password"
              name="clave"
              required
            />
          </label>

          <button
            type="submit"
            className="w-full rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 active:scale-[0.99] transition cursor-pointer"
          >
            Iniciar sesion
          </button>

          {mensaje && (
            <p className="text-center text-sm font-medium text-slate-700 bg-slate-100 py-2.5 px-3 rounded-lg border border-slate-200">
              {mensaje}
            </p>
          )}
        </form>
      </div>
    </div>
  );
}

export default Login;
