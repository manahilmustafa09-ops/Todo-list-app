import { useState } from "react";
import "./TodoItem.css";

function TodoItem({ todo, deleteTodo, toggleTodo, updateTodo }) {
  const [isEditing, setIsEditing] = useState(false);
  const [newText, setNewText] = useState(todo.text);

  const handleUpdate = () => {
    if (!newText.trim()) return;
    updateTodo(todo.id, newText);
    setIsEditing(false);
  };

  return (
    <div className="todo-item">
      {isEditing ? (
        <input
          value={newText}
          onChange={(e) => setNewText(e.target.value)}
          className="btn"
        />
      ) : (
        <span
          onClick={() => toggleTodo(todo.id)}
          className={`text ${todo.completed ? "completed" : ""}`}
        >
          {todo.text}
        </span>
      )}

      <div className="actions">
        {isEditing ? (
          <button onClick={handleUpdate} className="save">Save</button>
        ) : (
          <button onClick={() => setIsEditing(true)} className="edit">Edit</button>
        )}
        <button onClick={() => deleteTodo(todo.id)} className="delete">
          Delete
        </button>
      </div>
    </div>
  );
}

export default TodoItem;
