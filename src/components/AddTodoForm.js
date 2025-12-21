import React, { useState } from "react";
import { useTodos } from "../contexts/TodoContext";
import "./AddTodoForm.css";

const AddTodoForm = () => {
  const [text, setText] = useState("");
  const { addTodo } = useTodos();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim()) {
      addTodo(text.trim());
      setText("");
    }
  };

  return (
    <form className="add-todo-form" onSubmit={handleSubmit}>
      <div className="input-group">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add a new task..."
          className="form-control"
        />
        <button type="submit" className="btn">
          Add
        </button>
      </div>
    </form>
  );
};

export default AddTodoForm;
