import { useState } from "react";
import ProjectList from "./ProjectList";
import ProjectForm from "./ProjectForm";
import SearchBar from "./SearchBar";
import "./App.css";

function App() {
  const [projects, setProjects] = useState([]);

  function addProject(newProject) {
    setProjects([...projects, newProject]);
  }
    return (
    <div className="container">
      <h1>Personal Project Showcase App</h1>

      <div className="card">
        <h2>Add Project</h2>
        <ProjectForm addProject={addProject} />
      </div>

      <SearchBar />

      <ProjectList projects={projects} />
    </div>
  );
}

export default App;
    