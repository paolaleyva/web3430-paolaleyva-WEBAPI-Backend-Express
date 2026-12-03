import { createContext, useContext, useEffect, useState } from "react";
import * as projectsApi from "../api/projectsApi";

// Context = shared state any page can use without passing props down manually.
// Usage in a component:
//   const { projects, addProject, updateProject, deleteProject } = useProjects();
// projects get loaded from the backend (MongoDB) when the app starts,
// so they stick around after a refresh now.

const ProjectsContext = createContext(null);

// wrap the app in this (done in main.jsx) so every page can get to the projects
export function ProjectsProvider({ children }) {
  const [projects, setProjects] = useState([]); // starts empty until the API answers
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // useEffect with an empty [] runs once after the first render -> load from the API.
  // can't just call fetch in the component body because setProjects causes a
  // re-render, which would fetch again, which re-renders... infinite loop
  // (note: StrictMode runs this twice in dev on purpose, so you'll see 2 GETs - that's fine)
  useEffect(() => {
    projectsApi
      .getProjects()
      .then((data) => setProjects(data))
      .catch((err) => {
        console.error(err);
        setError("Couldn't load projects. Is the backend server running?");
      })
      .finally(() => setLoading(false));
  }, []);

  // add: save to the server first, then add to state.
  // the server only returns the new _id, so stick it on the project ourselves
  // (need it later for edit/delete). throws if it fails so the form can show an error
  async function addProject(newProject) {
    const { _id, ...fields } = newProject; // don't send an _id for a new project
    const result = await projectsApi.createProject(fields);
    // spread into a NEW array, never push into state directly
    // (React won't notice the change if you mutate the old array)
    setProjects((prevProjects) => [...prevProjects, { ...fields, _id: result._id }]);
  }

  // update: save to the server first, then update state.
  // map over everything, swap in the new values for the one with a matching id,
  // leave the rest alone
  async function updateProject(id, updatedFields) {
    const project = getProjectById(id);
    if (!project) return;

    // only send the real fields (not _id / __v that mongo added)
    const { _id, __v, ...fields } = { ...project, ...updatedFields };
    await projectsApi.updateProject(project._id, fields);

    setProjects((prevProjects) =>
      prevProjects.map((p) => (String(p.id) === String(id) ? { ...p, ...fields } : p))
    );
  }

  // delete on the server FIRST, then remove it from state.
  // that way if the server call fails, the table doesn't lie about it
  async function deleteProject(id) {
    const project = getProjectById(id);
    if (!project) return;

    try {
      await projectsApi.deleteProject(project._id); // server wants _id, not our id
      // filter keeps everything EXCEPT the one we deleted
      setProjects((prevProjects) =>
        prevProjects.filter((p) => String(p.id) !== String(id))
      );
    } catch (err) {
      console.error(err);
      setError("Couldn't delete that project. Is the backend server running?");
    }
  }

  // used by the edit form to load a project
  // note: comparing as strings because ids from the URL (useParams) are strings
  function getProjectById(id) {
    return projects.find((project) => String(project.id) === String(id));
  }

  const value = {
    projects,
    loading,
    error,
    addProject,
    updateProject,
    deleteProject,
    getProjectById,
  };

  return <ProjectsContext.Provider value={value}>{children}</ProjectsContext.Provider>;
}

// custom hook so I don't have to import useContext + ProjectsContext everywhere
export function useProjects() {
  const context = useContext(ProjectsContext);
  if (!context) {
    // this happens if a component isn't inside <ProjectsProvider>
    throw new Error("useProjects must be used inside <ProjectsProvider>");
  }
  return context;
}
