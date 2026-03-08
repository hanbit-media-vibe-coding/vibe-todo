import React from "react";
import type { Todo } from "../model/types";
import { TodoItem } from "./TodoItem";
import "./TodoList.css";

type Props = {
  todos: Todo[];
  onToggle: (id: Todo["id"]) => void;
  onRemove: (id: Todo["id"]) => void;
};

export const TodoList: React.FC<Props> = ({ todos, onToggle, onRemove }) => {
  const hasTodos = todos.length > 0;

  if (!hasTodos) {
    return (
      <div className="todo-empty">
        <div className="todo-empty-orbit" aria-hidden="true" />
        <p className="todo-empty-title">아직 할 일이 없어요</p>
        <p className="todo-empty-subtitle">
          오늘 꼭 하고 싶은 한 가지를 먼저 적어 보는 건 어때요?
        </p>
      </div>
    );
  }

  return (
    <div className="todo-list-scroll">
      <ul className="todo-list" aria-label="할 일 목록">
        {todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onToggle={onToggle}
            onRemove={onRemove}
          />
        ))}
      </ul>
    </div>
  );
};

