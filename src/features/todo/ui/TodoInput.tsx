import React, { FormEvent, useState } from "react";
import "./TodoInput.css";

type Props = {
  onAdd: (value: string) => void;
};

export const TodoInput: React.FC<Props> = ({ onAdd }) => {
  const [value, setValue] = useState("");

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = value.trim();
    if (!trimmed) return;
    onAdd(trimmed);
    setValue("");
  };

  return (
    <form className="todo-input-row" onSubmit={handleSubmit}>
      <div className="todo-input-shell">
        <span className="todo-input-accent" aria-hidden="true" />
        <input
          className="todo-input-field"
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="지금 떠오르는 할 일을 적어 보세요"
          aria-label="새 할 일 입력"
        />
      </div>
      <button
        className="todo-input-submit"
        type="submit"
        disabled={!value.trim()}
      >
        추가
      </button>
    </form>
  );
};

