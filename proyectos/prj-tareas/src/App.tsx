import TaskBoard from "./components/TaskBoard.jsx";

function App() {
  return (
    <div className="max-w-xl mx-auto p-8">
      <h1 className="text-4xl font-bold text-gray-900 mb-6">Mis tareas</h1>
      <TaskBoard />
    </div>
  );
}

export default App;
