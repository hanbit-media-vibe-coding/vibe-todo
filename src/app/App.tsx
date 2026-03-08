import React from "react";
import { TodoPage } from "../features/todo/ui/TodoPage";
import "./App.css";

export const App: React.FC = () => {
  // 전체 앱 레이아웃 컴포넌트
  return (
    <div className="app-root">
      <div className="app-shell">
        <header className="app-header">
          <span className="app-badge">오늘의 무드</span>
          <h1 className="app-title">Vibe 투두</h1>
          <p className="app-subtitle">
            지금 집중하고 싶은 일들만 담아서, 가볍게 하나씩 완성해 보세요.
          </p>
        </header>
        <main className="app-main">
          <TodoPage />
        </main>
        <footer className="app-footer">
          <span>카드 전체를 드래그하면 스크롤할 수 있어요.</span>
        </footer>
      </div>
    </div>
  );
};

