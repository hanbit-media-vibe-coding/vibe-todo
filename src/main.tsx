import React from "react";
import ReactDOM from "react-dom/client";
import { App } from "./app/App";
import "./main.css";
import { registerSW } from "virtual:pwa-register";

// PWA 서비스 워커 등록 (자동 업데이트)
registerSW({
  immediate: true,
});

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);

