import React, { useState } from "react";
import { useTodos } from "../contexts/TodoContext";
import TodoItem from "../components/TodoItem";
import AddTodoForm from "../components/AddTodoForm";
import "./TodoList.css";

const TodoList = () => {
  const { todos } = useTodos();
  const [filter, setFilter] = useState("all"); // all, completed, incomplete

  const filteredTodos = todos.filter((todo) => {
    if (filter === "completed") return todo.completed;
    if (filter === "incomplete") return !todo.completed;
    return true;
  });

  return (
    <div className="todo-page">
      <div className="todo-header">
        <h2 className="page-title">My Tasks</h2>
        <div className="filter-buttons">
          <button
            className={`btn btn-filter ${filter === "all" ? "active" : ""}`}
            onClick={() => setFilter("all")}
          >
            All
          </button>
          <button
            className={`btn btn-filter ${
              filter === "completed" ? "active" : ""
            }`}
            onClick={() => setFilter("completed")}
          >
            Completed
          </button>
          <button
            className={`btn btn-filter ${
              filter === "incomplete" ? "active" : ""
            }`}
            onClick={() => setFilter("incomplete")}
          >
            Incomplete
          </button>
        </div>
      </div>

      <AddTodoForm />

      <div className="todo-list">
        {filteredTodos.length === 0 ? (
          <div className="empty-state">
            <p>No tasks found. Add a new task to get started!</p>
          </div>
        ) : (
          filteredTodos.map((todo) => <TodoItem key={todo.id} todo={todo} />)
        )}
      </div>
    </div>
  );
};

export default TodoList;
