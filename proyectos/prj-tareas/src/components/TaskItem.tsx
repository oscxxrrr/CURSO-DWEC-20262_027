function TaskItem({ task, onToggle, onDelete }) {
  return (
    <div className="flex items-center justify-between p-3 bg-white border border-gray-300 rounded-lg shadow-sm">
      <label className="flex items-center gap-3 cursor-pointer select-none">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
          className="w-5 h-5 accent-indigo-600 rounded cursor-pointer"
        />
        <span
          className={
            task.completed ? "line-through text-gray-400" : "text-gray-800"
          }
        >
          {task.title}
        </span>
      </label>

      <button
        onClick={() => onDelete(task.id)}
        className="text-sm font-medium text-gray-700 underline hover:text-red-600 cursor-pointer"
      >
        Borrar
      </button>
    </div>
  );
}

export default TaskItem;
