import React, { useState } from "react";
import { useTodos } from "../contexts/TodoContext";
import "./TodoItem.css";

const TodoItem = ({ todo }) => {
  const { updateTodo, deleteTodo, toggleTodo } = useTodos();
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const handleUpdate = (e) => {
    e.preventDefault();
    if (editText.trim()) {
      updateTodo(todo.id, editText.trim());
      setIsEditing(false);
    }
  };

  const handleToggle = () => {
    toggleTodo(todo.id);
  };

  const handleDelete = () => {
    deleteTodo(todo.id);
  };

  return (
    <div className={`todo-item ${todo.completed ? "completed" : ""}`}>
      <div className="todo-content">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={handleToggle}
          className="todo-checkbox"
        />

        {isEditing ? (
          <form onSubmit={handleUpdate} className="edit-form">
            <input
              type="text"
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
              className="form-control edit-input"
              autoFocus
            />
            <div className="edit-buttons">
              <button type="submit" className="btn btn-small">
                Save
              </button>
              <button
                type="button"
                className="btn btn-small btn-secondary"
                onClick={() => {
                  setIsEditing(false);
                  setEditText(todo.text);
                }}
              >
                Cancel
              </button>
            </div>
          </form>
        ) : (
          <div className="todo-text" onDoubleClick={() => setIsEditing(true)}>
            {todo.text}
          </div>
        )}
      </div>

      {!isEditing && (
        <div className="todo-actions">
          <button
            className="btn-icon"
            onClick={() => setIsEditing(true)}
            title="Edit"
          >
            ✏️
          </button>
          <button
            className="btn-icon btn-danger"
            onClick={handleDelete}
            title="Delete"
          >
            🗑️
          </button>
        </div>
      )}
    </div>
  );
};

export default TodoItem;
