import { useState } from "react";
import todoListData from "../../JSON/TodoList.json"
export default function TodoList() {
  const [tasks, setTasks] = useState(todoListData);
  {todoListData.map((task) => (
    <div key={task.id}>
      <input 
      type="checkbox"
      defaultChecked = {task.completed}
      />
      <span>{task.title}</span>
      <p>{task.date}</p>
    </div>
  ))}
  const [newTask, setNewTask] = useState("");
  const addTask = () => {
    if (!newTask.trim()) return;
    setTasks((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        title: newTask.trim(),
        date: new Date().toISOString().slice(0, 10),
        completed: false,
      },
    ]);

    setNewTask("");
  };
  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };
  return (
    <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
      <div className="flex justify-between items-center p-4 border-b">
        <h3 className="font-semibold text-gray-700">To Do List</h3>
        <button
          type="button"
          onClick={() => document.getElementById("todo-input")?.focus()}
          className="bg-blue-500 text-white w-9 h-9 rounded-md text-xl"
        >
          +
        </button>
      </div>
      {/* Add Task */}
      <div className="p-3 flex gap-2">
        <input
          id="todo-input"
          type="text"
          value={newTask}
          maxLength={150}
          onChange={(e) => setNewTask(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") addTask();
          }}
          placeholder="New task..."
          className="border rounded-md p-2 w-full text-sm"
        />
        <button
          type="button"
          onClick={addTask}
          className="bg-blue-600 text-white px-3 rounded-md"
        >
          Add
        </button>
      </div>
      {/* Task List */}
      {tasks.map((task) => (
        <div
          key={task.id}
          className={`p-4 border-b ${task.completed ? "bg-gray-50" : ""}`}
        >
          <div className="flex gap-3">
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => toggleTask(task.id)}
              className="w-4 h-4"
            />
            <div className="flex-1">
              <p
                className={`text-sm ${
                  task.completed
                    ? "line-through text-gray-400"
                    : "text-gray-700"
                }`}
              >
                {task.title}
              </p>

              <p className="text-xs text-gray-400 mt-2">▢ {task.date}</p>

              <button
                type="button"
                onClick={() => deleteTask(task.id)}
                className="text-red-500 text-xs mt-2"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
