// controllers = the code that runs for each endpoint.
// THIS assignment: no database. GET sends back a hardcoded array; the other three
// are "stub" controllers - they log what they got and answer "success" so the
// frontend keeps working, but nothing is actually saved (refresh = original list).
// (next assignment swaps all of this for Mongoose queries)
//
// every controller gets (req, res):
//   req.params.id -> the :id from the URL (a string!)
//   req.body      -> the JSON the frontend sent (thanks to express.json() in server.js)
//   res.json(...) -> send JSON back

// hardcoded projects. field names match src/config/projectFields.js (id, title, description).
// _id is there because the React app uses it for edit/delete URLs - MongoDB will
// generate real _ids in the next assignment, these are just fake unique strings.
const projects = [
  { _id: "p1", id: 1, title: "Portfolio Site", description: "Personal site built with React" },
  { _id: "p2", id: 2, title: "Recipe Finder", description: "Search recipes by ingredient" },
  { _id: "p3", id: 3, title: "Budget Tracker", description: "Track monthly income and expenses" },
];

// GET /api/projects
export const allProjectsAPI = (req, res) => {
  res.json(projects);
};

// POST /api/projects  (stub)
export const addProjectAPI = (req, res) => {
  console.log("addProjectAPI got:", req.body);
  // the React app reads `_id` from this response so it can edit/delete the new
  // project without a refresh, so make up a unique one (timestamp is good enough here)
  res.json({
    success: true,
    message: "POST stub - nothing saved yet",
    method: "POST",
    _id: `stub-${Date.now()}`,
  });
};

// PUT /api/projects/:id  (stub)
export const updateProjectAPI = (req, res) => {
  console.log(`updateProjectAPI got id ${req.params.id}:`, req.body);
  res.json({
    success: true,
    message: "PUT stub - nothing saved yet",
    method: "PUT",
    _id: req.params.id,
  });
};

// DELETE /api/projects/:id  (stub)
export const delProjectAPI = (req, res) => {
  console.log(`delProjectAPI got id ${req.params.id}`);
  res.json({
    success: true,
    message: "DELETE stub - nothing deleted yet",
    method: "DELETE",
    _id: req.params.id,
  });
};
