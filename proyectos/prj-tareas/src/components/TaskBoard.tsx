import { useState } from "react";
import TaskItem from "./TaskItem";

const INITIAL_TASKS = [
  { id: 1, title: "Instalar Tailwind", completed: true },
  { id: 2, title: "Repasar map y filter", completed: false },
  { id: 3, title: "Hacer los deberes", completed: false },
];

export default function TaskBoard() {
  const [tasks, setTasks] = useState(INITIAL_TASKS);

  // Estado derivado (se calcula, no se guarda en useState)
  const pendingCount = tasks.filter((task) => !task.completed).length;

  // Alternar completado/pendiente
  const handleToggle = (id) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  };

  // Eliminar tarea
  const handleDelete = (id) => {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
  };

  return (
    <section className="space-y-4">
      <p className="text-gray-700 font-medium">
        {pendingCount} de {tasks.length} pendientes
      </p>

      <div className="space-y-3">
        {tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            onToggle={handleToggle}
            onDelete={handleDelete}
          />
        ))}
      </div>
    </section>
  );
}
