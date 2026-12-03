# Projects CRUD App: React + Express

A web app for keeping track of projects, with a React frontend and a Node.js/Express backend in the same repo. The frontend gets its list of projects from the backend's REST API.

There's no database yet. The backend sends back a hardcoded list of projects, and the add, edit and delete endpoints are stubs: they answer "success" so the app keeps working, but nothing is saved. A refresh brings back the original list.

## Features

- Project list page that loads its projects from `GET /api/projects`
- Add, edit and delete buttons that call the matching API endpoints
- Express routes and controllers kept in their own files
- Express serves the built React app in production, and refreshing on any page works

## Tech stack

| Part | Tools |
|---|---|
| Frontend | React 19, React Router 7, Vite |
| Backend | Node.js, Express 5 |
| Dev tools | nodemon (restarts the server on save), concurrently (runs frontend and backend together) |

## Running it

You need Node.js (LTS).

```bash
npm install
npm run dev:all       # React on http://localhost:3000, API on http://localhost:8080
```

In development, Vite forwards any `/api` request from port 3000 to the backend on 8080 (see `vite.config.js`).

To run it the way it runs in production:

```bash
npm run build
npm run server        # everything on http://localhost:8080
```

## API

| Method | Endpoint | What it does |
|---|---|---|
| GET | `/api/projects` | Returns the hardcoded list of projects |
| POST | `/api/projects` | Stub: logs the new project and returns `{ success, message, _id }` |
| PUT | `/api/projects/:id` | Stub: logs the update and returns `{ success, message }` |
| DELETE | `/api/projects/:id` | Stub: logs the delete and returns `{ success, message }` |
| GET | `/api/test` | Quick check that the server is running |

Each project looks like `{ _id, id, title, description }`. The `:id` in the URL is the project's `_id`.

## Project structure

```
├── index.html, vite.config.js      Vite entry point + /api proxy for development
├── src/                            React app
│   ├── components/                 pages: home, project list, project form, about
│   ├── context/ProjectsContext.jsx shared project state, talks to the API
│   ├── api/projectsApi.js          fetch calls to the backend
│   └── config/projectFields.js     the project fields (used by the table and form)
├── server.js                       Express setup: JSON parsing, request logging, routes, serves the React build
└── server/
    ├── config/routes.js            API routes -> controllers
    └── controllers/projects.js     hardcoded projects + stub controllers
```

---

Built for WEB 3430 at Weber State University.
