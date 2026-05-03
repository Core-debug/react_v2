import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
// 1. Add Routes to your imports
import { BrowserRouter as Router } from "react-router-dom";
import { StoreProvider } from "easy-peasy";
import store from "./store.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <StoreProvider store={store}>
      <Router>
        <App />
      </Router>
    </StoreProvider>
  </StrictMode>,
);
