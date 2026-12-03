// about page ("/about")
export default function About() {
  return (
    <section className="page">
      <h1>About</h1>
      <p>
        A practice app for create, read, update and delete. You can add, edit,
        and delete projects from the Project List page.
      </p>
      <p>
        Built with React, React Router, and Vite. Projects are saved in a
        MongoDB database through a Node/Express API, so they stick around even
        after a refresh.
      </p>
    </section>
  );
}
