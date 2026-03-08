import React from "react";
import { useTodoStorage } from "../lib/useTodoStorage";
import type { Todo } from "../model/types";
import { TodoInput } from "./TodoInput";
import { TodoList } from "./TodoList";
import "./TodoPage.css";

export const TodoPage: React.FC = () => {
  // 할 일 목록과 LocalStorage 동기화를 담당하는 페이지 컴포넌트
  const { todos, addTodo, toggleTodo, removeTodo, clearCompleted } =
    useTodoStorage();

  const activeCount = todos.filter((todo) => !todo.completed).length;
  const completedCount = todos.length - activeCount;

  const handleAdd = (value: string) => {
    addTodo(value);
  };

  const handleToggle = (id: Todo["id"]) => {
    toggleTodo(id);
  };

  const handleRemove = (id: Todo["id"]) => {
    removeTodo(id);
  };

  const handleClearCompleted = () => {
    clearCompleted();
  };

  return (
    <section className="todo-panel" aria-label="할 일 목록">
      <TodoInput onAdd={handleAdd} />

      <div className="todo-meta">
        <span className="todo-count">
          남은 일 <strong>{activeCount}</strong>개
        </span>
        {completedCount > 0 && (
          <button
            type="button"
            className="todo-clear"
            onClick={handleClearCompleted}
          >
            완료 {completedCount}개 비우기
          </button>
        )}
      </div>

      <TodoList
        todos={todos}
        onToggle={handleToggle}
        onRemove={handleRemove}
      />
    </section>
  );
};

