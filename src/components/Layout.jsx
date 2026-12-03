import { NavLink, Outlet } from "react-router-dom";

// the frame that shows on every page: title, nav, current page, footer
export default function Layout() {
  return (
    <div>
      <header>
        <h2>Mongo, Express, React CRUD App</h2>
      </header>

      <header className="App-header">
        {/* NavLink = Link but it adds an "active" class to the current page's link
            (used in index.css to highlight it). no full page reload either, which
            matters because a reload would wipe out the projects since they're only in state */}
        <nav aria-label="Main">
          <ul>
            {/* `end` so Home is only active on exactly "/" (otherwise it matches every page) */}
            <li><NavLink to="/" end>Home</NavLink></li>
            <li><NavLink to="/list">Project List</NavLink></li>
            <li><NavLink to="/about">About</NavLink></li>
          </ul>
        </nav>
      </header>

      <main>
        {/* Outlet = whatever child route matched in App.jsx gets rendered here */}
        <Outlet />
      </main>

      <footer className="App-footer">
        <p>Copyright 2026</p>
      </footer>
    </div>
  );
}
