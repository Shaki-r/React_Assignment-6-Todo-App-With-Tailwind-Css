import { useState } from "react";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([]);

  const addTodo = (event) => {
    event.preventDefault();

    const inputElement = event.target.children[0];
    const todo = inputElement.value;
    if (todo.trim() === "") return;
    setTodos([...todos, todo]);
    inputElement.value = "";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-950 flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-6 sm:p-8">
        <h1 className="text-3xl font-bold text-slate-800 text-center mb-6 tracking-tight">
          Todo
        </h1>
        <div>
          <form
            className="flex flex-col sm:flex-row gap-2.5"
            onSubmit={addTodo}
          >
            <input
              type="text"
              placeholder="Write a task..."
              className="flex-1 rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
            />
            <button className="bg-indigo-600 hover:bg-indigo-700 active:scale-[0.98] text-white font-semibold text-sm px-5 py-2.5 rounded-xl shadow-sm transition cursor-pointer">
              Add
            </button>
          </form>

          <ul className="mt-6 space-y-2.5 max-h-72 overflow-y-auto">
            {todos.map((element, index) => {
              return (
                <li
                  key={index}
                  className="bg-slate-50 border border-slate-200 hover:bg-indigo-50/70 rounded-xl px-4 py-3 text-sm text-slate-700 break-words transition"
                >
                  {element}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default App;
