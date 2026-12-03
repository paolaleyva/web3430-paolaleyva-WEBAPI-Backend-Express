import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Main from "./components/Main";
import ProjectList from "./components/ProjectList";
import ProjectForm from "./components/ProjectForm";
import About from "./components/About";

// all the routes for the app:
//   /             -> home page
//   /list         -> projects table
//   /about        -> about page
//   /project      -> empty form (add)
//   /project/:id  -> filled-in form (edit)
// everything is nested inside Layout so the header/nav/footer only get written once.
// the matching page shows up wherever <Outlet /> is in Layout.jsx

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Main />} />
        <Route path="list" element={<ProjectList />} />
        <Route path="about" element={<About />} />
        <Route path="project" element={<ProjectForm />} />
        <Route path="project/:id" element={<ProjectForm />} />
        {/* * catches any URL that doesn't match the ones above */}
        <Route path="*" element={<h1>Page not found</h1>} />
      </Route>
    </Routes>
  );
}
