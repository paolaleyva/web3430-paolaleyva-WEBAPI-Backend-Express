// all the fetch calls to the backend live in this file
// the backend is the Node/Express/MongoDB server running on port 8080.
// the URL is just "/api/projects" (no localhost:8080) because vite.config.js
// proxies /api requests to 8080 - that way the browser doesn't block them (CORS)
//
// heads up: MongoDB gives every project an `_id` - the update/delete
// URLs need that one, NOT our own `id` field

const BASE_URL = "/api/projects";

// helper: throws an error if the server sends back an error status,
// otherwise returns the JSON (or null if the response is empty)
async function handleResponse(response) {
  if (!response.ok) {
    throw new Error(`Request failed: ${response.status} ${response.statusText}`);
  }
  const text = await response.text();
  return text ? JSON.parse(text) : null;
}

// GET all projects -> array like [{ _id, id, title, description }, ...]
export async function getProjects() {
  const response = await fetch(BASE_URL);
  return handleResponse(response);
}

// POST a new project as JSON
// the server only sends back { success, message, _id } - not the whole project
export async function createProject(project) {
  const response = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" }, // tells express it's JSON
    body: JSON.stringify(project),
  });
  return handleResponse(response);
}

// PUT updated fields for one project - needs the MongoDB _id in the URL
export async function updateProject(_id, project) {
  const response = await fetch(`${BASE_URL}/${_id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(project),
  });
  return handleResponse(response);
}

// DELETE one project - needs the MongoDB _id in the URL
export async function deleteProject(_id) {
  const response = await fetch(`${BASE_URL}/${_id}`, { method: "DELETE" });
  return handleResponse(response);
}
