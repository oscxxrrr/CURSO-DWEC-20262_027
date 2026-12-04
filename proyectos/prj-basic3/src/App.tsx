import FormBasico from "./components/FormBasico";
import Login from "./components/Login";

function App() {
  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-5xl mx-auto px-6 py-8">
          <h1 className="text-4xl font-bold text-slate-900 text-center">
            Ejemplo del uso de Formularios en React 19
          </h1>
          <p className="mt-2 text-center text-slate-500">
            Formulario básico y login con <code className="text-indigo-600 font-mono">useActionState</code>
          </p>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-10 space-y-12">
        <section>
          <h2 className="text-xl font-semibold text-slate-800 mb-4">Formulario básico</h2>
          <FormBasico />
        </section>
        <section>
          <h2 className="text-xl font-semibold text-slate-800 mb-4">Otro formulario básico</h2>
          <FormBasico />
        </section>
        <section>
          <h2 className="text-xl font-semibold text-slate-800 mb-4">Login</h2>
          <Login />
        </section>
      </main>
    </div>
  );
}

export default App;
