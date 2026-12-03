# Coding the Web API Backend (Node.js and Express Only)

Projects CRUD app: React (Vite) frontend and Express backend in **one repo**. No database yet. The backend sends back a hardcoded array of projects, and the React app shows them in the list.

The React side (`src/`) is a copy of the finished Frontend CRUD App, so nothing in `src/` needs to change.

## Running it

```bash
npm install
npm run dev:all       # React on http://localhost:3000 + Express on http://localhost:8080
```

You can also run the two halves in separate terminals with `npm run dev` and `npm run dev:server`.

Vite forwards `/api/*` from :3000 to :8080 (see `vite.config.js`).

**Production-style check** (Express serves the built React app):

```bash
npm run build
npm run server        # open http://localhost:8080
```

## TODO checklist (in video order)

| # | Video | What to do | File |
|---|---|---|---|
| 1 | Initial Express Install | ✅ done for you: Express installed, `GET /api/test` works | `server.js` |
| 2 | Serving Static Pages | ✅ done for you: serves `dist/` with an SPA fallback | `server.js` |
| 3 | Frontend + Backend in Same Repo | ✅ done for you: one `package.json`, Vite proxy | `package.json`, `vite.config.js` |
| 4 | Speeding Up Development | ✅ done for you: `nodemon` restarts on save (`npm run dev:server`) | `package.json` |
| 5 | Creating api/projects | ✅ 3 hardcoded projects, `allProjectsAPI` sends them | `server/controllers/projects.js` |
| 6 | Architecting Routes and Controllers | ✅ GET, POST, PUT, DELETE routes wired | `server/config/routes.js` |
| 7 | Architecting Routes and Controllers | ✅ 3 stub controllers: log the request, respond `success` (POST includes `_id`) | `server/controllers/projects.js` |
| 8 | Refactoring server.js | ✅ `server.js` only does setup; routes and controllers are in their own files | `server.js` |

## API contract (what `src/api/projectsApi.js` expects)

| Method | URL | Controller | Should respond |
|---|---|---|---|
| GET | `/api/projects` | `allProjectsAPI` | array: `[{ _id, id, title, description }, ...]` |
| POST | `/api/projects` | `addProjectAPI` | `{ success, message, _id }` |
| PUT | `/api/projects/:id` | `updateProjectAPI` | `{ success, message }` |
| DELETE | `/api/projects/:id` | `delProjectAPI` | `{ success, message }` |

`:id` is the project's `_id`, not its numeric `id`.

## Smoke test before submitting

- [ ] `http://localhost:8080/api/projects` in the browser shows the JSON array
- [ ] `http://localhost:3000/list` shows the hardcoded projects in the table
- [ ] Add, edit, and delete don't crash. Stubs don't save anything, so a refresh brings the original list back.
- [ ] `npm run build && npm run server`, then `http://localhost:8080/list` works (including a refresh on `/list`)

## Deliverables

1. GitHub repo URL. Keep it **private** and share it with the instructor. If you used a branch, name it in a Canvas comment.
2. A ~1 min screencast of the app working (upload it, or paste the URL in a comment).
3. A short Canvas comment saying it's done and smoke tested.

## Files

```
├── index.html, vite.config.js     React/Vite entry + /api proxy
├── src/                           React app (unchanged from Frontend CRUD App)
├── server.js                      Express setup, static files, SPA fallback
└── server/
    ├── config/routes.js           URL -> controller mapping
    └── controllers/projects.js    hardcoded projects + stub controllers
```
