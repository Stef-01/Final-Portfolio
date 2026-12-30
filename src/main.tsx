import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { App } from "./App";
import "@fontsource-variable/schibsted-grotesk/index.css";
import "./index.css";

const root = document.getElementById("root");
if (!root) throw new Error("Root element #root not found in index.html");

const app = <App router={BrowserRouter} />;

// The build puts each page's finished HTML in #root. The dev server doesn't.
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
