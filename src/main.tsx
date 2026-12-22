import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.tsx";
import "@fontsource-variable/inter/wght.css";
import "@fontsource-variable/space-grotesk/wght.css";
import "./index.css";

const root = document.getElementById("root")!;
const app = (
  <BrowserRouter>
    <App />
  </BrowserRouter>
);

// Em produção o HTML já vem pré-renderizado; em desenvolvimento a raiz está vazia.
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
