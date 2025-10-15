import React, { useEffect, useState } from "react";

const API_BASE = "http://localhost:5000/todos";

function App() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");

  // Fetch all todos from backend
  const fetchTodos = async () => {
    try {
      const res = await fetch(API_BASE);
      const data = await res.json();
      setTodos(data);
    } catch (err) {
      console.error("Failed to fetch todos:", err);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  // Add todo
  const handleAddTodo = async () => {
  
    if (!input.trim()) return;
   // ye apn jo task likenge na vo database me add hoga matlab hm yaha post request mar rahe h
    try {
      const res = await fetch(API_BASE, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: input }),
      });
      const newTodo = await res.json();
      setTodos((prev) => [...prev, newTodo]);
      setInput("");
    } catch (err) {
      console.error("Failed to add todo:", err);
    }
  };

  // Toggle complete
  const toggleComplete = async (id, currentStatus) => {
    try {
      const res = await fetch(`${API_BASE}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ completed: !currentStatus }),
      });
      const updated = await res.json();
      setTodos((prev) =>
        prev.map((todo) => (todo._id === id ? updated : todo))
      );
    } catch (err) {
      console.error("Failed to toggle complete:", err);
    }
  };

  // Delete
  const handleDelete = async (id) => {
    try {
      await fetch(`${API_BASE}/${id}`, {
        method: "DELETE",
      });
      setTodos((prev) => prev.filter((todo) => todo._id !== id));
    } catch (err) {
      console.error("Failed to delete todo:", err);
    }
  };

  // Edit
  const handleEdit = (id, currentText) => {
    setEditId(id);
    setEditText(currentText);
  };

  const handleSaveEdit = async (id) => {
    if (!editText.trim()) return;

    try {
      const res = await fetch(`${API_BASE}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: editText }),
      });
      const updated = await res.json();

      setTodos((prev) =>
        prev.map((todo) => (todo._id === id ? updated : todo))
      );
      setEditId(null);
      setEditText("");
    } catch (err) {
      console.error("Failed to update todo:", err);
    }
  };

  const handleCancelEdit = () => {
    setEditId(null);
    setEditText("");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>My ToDo App</h1>

      <input
        type="text"
        placeholder="Add a task..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button onClick={handleAddTodo}>Add</button>

      <ul>
        {todos.map((todo) => (
          <li key={todo._id}>
            {editId === todo._id ? (
              <>
                <input
                  type="text"
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                />
                <button onClick={() => handleSaveEdit(todo._id)}>Save</button>
                <button onClick={handleCancelEdit}>Cancel</button>
              </>
            ) : (
              <>
                <span
                  onClick={() => toggleComplete(todo._id, todo.completed)}
                  style={{
                    textDecoration: todo.completed ? "line-through" : "none",
                    cursor: "pointer",
                    marginRight: "10px",
                  }}
                >
                  {todo.title}
                </span>
                <button onClick={() => handleEdit(todo._id, todo.title)}>
                  ✏️
                </button>
                <button onClick={() => handleDelete(todo._id)}>❌</button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
