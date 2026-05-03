function ProjectList({ projects }) {
  return (
    <div>
      <h2>Projects</h2>

      {projects.map((project, index) => (
        <div key={index}>
          <h3>{project.name}</h3>
          <p>{project.description}</p>
        </div>
      ))}
    </div>
  );
}

export default ProjectList;