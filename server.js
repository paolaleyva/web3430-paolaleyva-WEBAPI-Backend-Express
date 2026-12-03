// server.js - the Express backend. Lives in the same repo as the React app.
//   dev:  `npm run dev:server` (API on :8080) + `npm run dev` (React on :3000, proxies /api here)
//   prod: `npm run build` then `npm run server` -> Express serves the API AND the built React app
import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { configureRoutes } from "./server/config/routes.js";

// ES modules don't have __dirname built in, so rebuild it
// (video: "Serving Static Pages" + the __dirname adjunct reading)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 8080;

// --- middleware (runs on every request, in order) ---
app.use(express.json()); // lets controllers read JSON from req.body

// tiny logger so you can watch the React app's calls in the terminal
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// --- API routes: must come BEFORE the static files / SPA fallback ---
configureRoutes(app);

// quick sanity-check endpoint (video: "Initial Express Install")
app.get("/api/test", (req, res) => {
  res.json({ message: "Express is working" });
});

// --- serve the built React app (video: "Hosting the Frontend on the Backend") ---
const distDir = path.join(__dirname, "dist");
app.use(express.static(distDir, { index: false }));

// SPA fallback: any GET that isn't /api gets index.html so React Router can handle the URL.
// heads up: the videos use app.get('*', ...) - that's Express 4. Express 5 (installed here)
// doesn't accept a bare '*', so this uses a regex instead. Same behavior.
app.get(/^\/(?!api).*/, (req, res) => {
  res.sendFile(path.join(distDir, "index.html"), (err) => {
    if (err) res.status(404).send("No build found - run `npm run build` first.");
  });
});

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
