import { useEffect, useState } from "react";
import type { Todo } from "../model/types";

const STORAGE_KEY = "vibe-todo-items";

// LocalStorage에서 초기 할 일 목록을 불러오는 함수
const loadInitialTodos = (): Todo[] => {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: Todo[] = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed;
    }
    return [];
  } catch {
    // 파싱 오류 시 조용히 초기화
    return [];
  }
};

// LocalStorage에 할 일 데이터를 보관하는 커스텀 훅
export const useTodoStorage = () => {
  const [todos, setTodos] = useState<Todo[]>(loadInitialTodos);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    } catch {
      // 저장 실패는 UI에 영향을 주지 않음
    }
  }, [todos]);

  const addTodo = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setTodos((prev) => [
      {
        id: crypto.randomUUID(),
        text: trimmed,
        completed: false,
        createdAt: Date.now(),
      },
      ...prev,
    ]);
  };

  const toggleTodo = (id: string) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  };

  const removeTodo = (id: string) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  const clearCompleted = () => {
    setTodos((prev) => prev.filter((todo) => !todo.completed));
  };

  return {
    todos,
    addTodo,
    toggleTodo,
    removeTodo,
    clearCompleted,
  };
};

