import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";
import { SavedJobsProvider } from "./context/SavedJobsContext";
import { ThemeProvider } from "./context/ThemeContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ThemeProvider>
      <SavedJobsProvider>
        <App />
      </SavedJobsProvider>
    </ThemeProvider>
  </React.StrictMode>
);