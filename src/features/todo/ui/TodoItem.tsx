import React from "react";
import type { Todo } from "../model/types";
import "./TodoItem.css";

type Props = {
  todo: Todo;
  onToggle: (id: Todo["id"]) => void;
  onRemove: (id: Todo["id"]) => void;
};

export const TodoItem: React.FC<Props> = ({ todo, onToggle, onRemove }) => {
  const handleToggle = () => {
    onToggle(todo.id);
  };

  const handleRemove = (event: React.MouseEvent) => {
    event.stopPropagation();
    onRemove(todo.id);
  };

  return (
    <li className="todo-item">
      <button
        type="button"
        className={`todo-item-body ${todo.completed ? "is-completed" : ""}`}
        onClick={handleToggle}
        aria-pressed={todo.completed}
      >
        <span
          className={`todo-check ${todo.completed ? "is-completed" : ""}`}
          aria-hidden="true"
        >
          {todo.completed && <span className="todo-check-mark" />}
        </span>
        <span className="todo-text">{todo.text}</span>
        <span className="todo-remove" onClick={handleRemove} aria-label="삭제">
          ×
        </span>
      </button>
    </li>
  );
};

