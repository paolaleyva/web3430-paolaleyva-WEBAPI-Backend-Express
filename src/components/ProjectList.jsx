import { useNavigate } from "react-router-dom";
import { useProjects } from "../context/ProjectsContext";
import { projectFields } from "../config/projectFields";

// project list page ("/list")
// heading + Add Project button + table with Edit/Delete buttons on each row
export default function ProjectList() {
  const { projects, loading, error, deleteProject } = useProjects();
  const navigate = useNavigate(); // lets me change pages from a button click

  return (
    <section className="page">
      <h1>Your Projects</h1>

      {/* no id in the URL = the form knows it's adding */}
      <button type="button" onClick={() => navigate("/project")}>
        Add Project
      </button>

      {/* while the API is loading / if it failed / if there's nothing yet */}
      {loading ? (
        <p>Loading projects...</p>
      ) : error ? (
        <p className="error">{error}</p>
      ) : projects.length === 0 ? (
        <p>No projects yet. Click Add Project to make one.</p>
      ) : (
        <table className="project-table">
          <thead>
            <tr>
              {/* headers come from projectFields so they always match the form */}
              {projectFields.map((field) => (
                <th key={field.name} scope="col">{field.label}</th>
              ))}
              {/* empty headers for the Edit / Delete columns (hidden text is for screen readers) */}
              <th><span className="visually-hidden">Edit</span></th>
              <th><span className="visually-hidden">Delete</span></th>
            </tr>
          </thead>
          <tbody>
            {/* one row per project - key needs to be unique so React can track rows */}
            {projects.map((project) => (
              <tr key={project._id ?? project.id}>
                {projectFields.map((field) => (
                  <td key={field.name}>{project[field.name]}</td>
                ))}
                <td>
                  {/* goes to /project/<id> and the form loads that project */}
                  <button type="button" className="edit-btn" onClick={() => navigate(`/project/${project.id}`)}>
                    Edit
                  </button>
                </td>
                <td>
                  {/* arrow function so it only runs on click, not on every render */}
                  <button type="button" className="delete-btn" onClick={() => deleteProject(project.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}
