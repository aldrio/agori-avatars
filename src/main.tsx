import React from "react";
import ReactDOM from "react-dom/client";

import "@fontsource/lilita-one";

import { App } from "./app/app.tsx";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
