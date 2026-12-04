import { useState } from "react";

type ContadorProps = {
  room: string;
  capacity: number;
};

function Contador({ room, capacity }: ContadorProps) {
  const [people, setPeople] = useState(0);
  const [isFull, setIsFull] = useState(false);

  return (
    <section className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-300">
      <h2 className="text-xl font-bold text-slate-900">{room}</h2>

      <p className="mt-3 text-4xl font-bold text-indigo-600">{people}</p>

      <div className="mt-4 flex gap-3">
        <button
          className="rounded-lg bg-lime-400 px-4 py-2 hover:bg-lime-800"
          type="button"
          disabled={people === capacity}
          onClick={() => {
            setPeople(people + 1);
          }}
        >
          Aumentar
        </button>

        <button
          className="rounded-lg bg-red-400 px-4 py-2 hover:bg-red-950 text-white"
          type="button"
          onClick={() => {
            setPeople(people - 1);
          }}
        >
          Disminuir
        </button>
      </div>
    </section>
  );
}

export default Contador;
