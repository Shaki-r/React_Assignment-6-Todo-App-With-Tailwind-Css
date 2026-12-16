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
    <div className="container">
      <div className="todo-box">
        <h1>Todo</h1>
        <div>
          <form className="todo-form" onSubmit={addTodo}>
            <input type="text" placeholder="Write a task..." />
            <button>Add</button>
          </form>

          <ul className="todo-list">
            {todos.map((element, index) => {
              return <li key={index}>{element}</li>;
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default App;