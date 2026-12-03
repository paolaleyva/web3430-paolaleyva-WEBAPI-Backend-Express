// routes = which URL + HTTP method runs which controller function.
// the real work lives in ../controllers/projects.js
// (video: "Architecting Routes and Controllers")
import express from "express";
import {
  allProjectsAPI,
  addProjectAPI,
  updateProjectAPI,
  delProjectAPI,
} from "../controllers/projects.js";

const router = express.Router();

// called once from server.js: configureRoutes(app)
export function configureRoutes(app) {
  // these match exactly what the React app calls in src/api/projectsApi.js
  router.get("/api/projects", allProjectsAPI); // list every project
  router.post("/api/projects", addProjectAPI); // add one (body = project JSON)
  router.put("/api/projects/:id", updateProjectAPI); // update one (:id = its _id)
  router.delete("/api/projects/:id", delProjectAPI); // delete one (:id = its _id)

  app.use("/", router);
}
