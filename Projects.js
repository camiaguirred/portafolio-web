
import React from "react";
import { Link } from "react-router-dom";
import projects from "../data/projects";

export default function Projects() {
  return (
    <main className="page projects-page">
      <h1>PROYECTOS</h1>
      <p className="page-subtitle">
        Selección de proyectos de cover arts, lettering e ilustración.
      </p>

      <div className="projects-grid">
        {projects.map((p) => (
          <article key={p.id} className="project-card">
            <h2>{p.title}</h2>
            <p>{p.description}</p>
            <Link to={`/projects/${p.id}`} className="btn-outline">
              VER PROYECTO
            </Link>
          </article>
        ))}
      </div>
    </main>
  );
}
