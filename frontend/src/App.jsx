import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");

  const API_URL = "http://localhost:5000/api/todos";

  const fetchTodos = async () => {
    const response = await axios.get(API_URL);
    setTodos(response.data);
  };

  const addTodo = async () => {
    if (text.trim() === "") {
      alert("Please enter a task");
      return;
    }

    await axios.post(API_URL, { text });
    setText("");
    fetchTodos();
  };

  const toggleTodo = async (id) => {
    await axios.put(`${API_URL}/${id}`);
    fetchTodos();
  };

  const deleteTodo = async (id) => {
    await axios.delete(`${API_URL}/${id}`);
    fetchTodos();
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const completedCount = todos.filter((todo) => todo.completed).length;

  return (
    <div className="page">
      <div className="app-container">
        <div className="header">
          <div>
            <h1>TaskFlow</h1>
            <p>Simple Todo App for Docker & Kubernetes Project</p>
          </div>
          <div className="badge">K8s Ready</div>
        </div>

        <div className="stats">
          <div className="stat-card">
            <h3>{todos.length}</h3>
            <p>Total Tasks</p>
          </div>
          <div className="stat-card">
            <h3>{completedCount}</h3>
            <p>Completed</p>
          </div>
          <div className="stat-card">
            <h3>{todos.length - completedCount}</h3>
            <p>Pending</p>
          </div>
        </div>

        <div className="todo-box">
          <div className="input-area">
            <input
              type="text"
              placeholder="Add a new task..."
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addTodo()}
            />
            <button onClick={addTodo}>Add Task</button>
          </div>

          <div className="todo-list">
            {todos.length === 0 ? (
              <p className="empty">No tasks yet. Add your first task.</p>
            ) : (
              todos.map((todo) => (
                <div className="todo-item" key={todo.id}>
                  <div className="todo-left">
                    <input
                      type="checkbox"
                      checked={todo.completed}
                      onChange={() => toggleTodo(todo.id)}
                    />
                    <span className={todo.completed ? "done" : ""}>
                      {todo.text}
                    </span>
                  </div>

                  <button
                    className="delete-btn"
                    onClick={() => deleteTodo(todo.id)}
                  >
                    Delete
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;