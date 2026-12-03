import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { ProjectsProvider } from "./context/ProjectsContext";
import App from "./App";
import "./index.css";

// entry point - this is where React gets attached to the #root div in index.html
// BrowserRouter    -> needed for routing stuff (Routes, Link, useNavigate, useParams)
// ProjectsProvider -> gives every page access to the projects + CRUD functions
//                     so I don't have to pass props down through everything
// StrictMode runs some things twice in dev to catch bugs (doesn't affect the build)
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <ProjectsProvider>
        <App />
      </ProjectsProvider>
    </BrowserRouter>
  </StrictMode>
);
