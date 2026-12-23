import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { ChangeContext } from "./context/ChangeContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ChangeContext>
      <App />
    </ChangeContext>
  </StrictMode>,
);
