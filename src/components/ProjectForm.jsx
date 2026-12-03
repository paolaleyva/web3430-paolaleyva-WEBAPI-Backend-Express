import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useProjects } from "../context/ProjectsContext";
import { projectFields, emptyProject } from "../config/projectFields";

// Same form is used for adding AND editing:
//   /project      -> no id in the URL -> adding a new project
//   /project/26   -> id = "26"        -> editing project 26

// next id = highest id + 1 (or 1 if the list is empty)
// Number() just in case an id ended up as a string
function getNextId(projects) {
  if (projects.length === 0) {
    return 1;
  }
  return Math.max(...projects.map((project) => Number(project.id))) + 1;
}

// this outer part just waits for the projects to load before showing the form.
// why: useState only uses its starting value on the FIRST render. if the form
// rendered before the API answered, it'd start blank and never fill in
// (happens when you refresh while on /project/2)
export default function ProjectForm() {
  const { id } = useParams();
  const isEditing = Boolean(id); // if there's an id we're editing
  const { projects, loading, error, getProjectById } = useProjects();

  if (loading) {
    return <p className="page">Loading...</p>;
  }
  if (error) {
    return <p className="page error">{error}</p>;
  }

  const existingProject = isEditing ? getProjectById(id) : null;

  // someone typed a bad id in the URL
  if (isEditing && !existingProject) {
    return <p className="page">That project couldn't be found.</p>;
  }

  // editing -> start with the project's current values
  // adding  -> start blank but with the next id already filled in
  const initialData = existingProject ?? { ...emptyProject, id: getNextId(projects) };

  return <ProjectFormFields isEditing={isEditing} id={id} initialData={initialData} />;
}

// the actual form - only renders once the data is ready
function ProjectFormFields({ isEditing, id, initialData }) {
  const navigate = useNavigate();
  const { addProject, updateProject } = useProjects();
  const [formData, setFormData] = useState(initialData);
  const [saving, setSaving] = useState(false); // disables Submit so you can't double-click it
  const [saveError, setSaveError] = useState(null);

  // one handler for all inputs - works because each input's name
  // matches a key in formData (title, description, etc.)
  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
  }

  // async because saving goes to the server now - wait for it to finish
  // before going back to the table, and stay on the form if it fails
  async function handleSubmit(event) {
    event.preventDefault(); // stop the page from reloading on submit
    setSaving(true);
    setSaveError(null);

    try {
      if (isEditing) {
        await updateProject(id, formData);
      } else {
        await addProject(formData);
      }
      navigate("/list"); // back to the table
    } catch (err) {
      console.error(err);
      setSaveError("Couldn't save the project. Is the backend server running?");
      setSaving(false);
    }
  }

  return (
    <section className="page">
      <h1>Project Form</h1>

      <form onSubmit={handleSubmit} className="project-form">
        {/* inputs are generated from projectFields so I only define fields in one place */}
        {projectFields.map((field) => (
          <div className="field" key={field.name}>
            <label htmlFor={field.name}>{field.label}:</label>
            <input
              id={field.name}
              name={field.name}
              type={field.type}
              value={formData[field.name] ?? ""}
              onChange={handleChange}
              readOnly={field.readOnly}
            />
          </div>
        ))}

        {saveError && <p className="error">{saveError}</p>}

        <button type="submit" disabled={saving}>
          {saving ? "Saving..." : "Submit"}
        </button>
      </form>
    </section>
  );
}
