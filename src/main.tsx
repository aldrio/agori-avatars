import React from "react";
import ReactDOM from "react-dom/client";

import "@fontsource/lilita-one/latin-400.css";

import { App } from "./app/app.tsx";
import "./index.css";

import "./utils/analytics";
import "./utils/monitoring";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
