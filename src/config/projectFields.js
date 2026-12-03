// defines the fields every project has (id, title, description)
// the table headers AND the form inputs are both built by looping over this list,
// so to add/change a field, this is the only place that needs updating.
//   name     -> the key on the project object (project.id, project.title, ...)
//   label    -> text shown in the table header + form label
//   type     -> input type in the form (text, number, etc.)
//   readOnly -> user can see it but not edit it (id is generated automatically)
export const projectFields = [
  { name: "id", label: "id", type: "number", readOnly: true },
  { name: "title", label: "title", type: "text" },
  { name: "description", label: "description", type: "text" },
];

// blank project - starting point for the add form (ProjectForm fills in the id)
export const emptyProject = { id: "", title: "", description: "" };
