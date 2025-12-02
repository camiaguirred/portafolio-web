
import React from "react";
import { useParams, Link } from "react-router-dom";
import projects from "../data/projects";

export default function ProjectDetail() {
  const { id } = useParams();

  //  mensaje de error
  const project = projects.find((p) => p.id === id);

  if (!project) {
    return (
      <main className="page project-page">
        <h1>Proyecto no encontrado.</h1>
        <Link to="/projects" className="btn-outline">
          VOLVER A PROYECTOS
        </Link>
      </main>
    );
  }

  
  //  COVER ART KÉLOKE
  
  if (id === "keloke") {
    return (
      <main className="page project-page">
        <header className="project-header">
          <h1>Cover Art KÉLOKE</h1>
          <p className="project-subtitle">
            Cover art inspirado en la marca AAPE, con un enfoque íntimo y
            femenino. El celeste refleja la identidad del artista.
          </p>
        </header>

        <section className="project-layout">
          <div className="project-image">
            <img
              src="/images/keloke-slide.jpg"
              alt="Presentación del cover art KÉLOKE"
            />
          </div>

          <div className="project-text">
            <h3>Creación de cover arts</h3>
            <p>Exploración de identidad, textura y color en portadas musicales.</p>
            <p>
              Integración de formas orgánicas, tipografía de alto impacto y
              composición orientada a la identidad visual del artista.
            </p>
          </div>
        </section>
      </main>
    );
  }

  
  //  LETTERING KÉLOKE
 
  if (id === "lettering-keloke") {
    return (
      <main className="page project-page">
        <header className="project-header">
          <h1>Lettering KÉLOKE</h1>
          <p className="project-subtitle">
            Composición tipográfica con serif clásica combinada con trazos
            caligráficos en rojo, transmitiendo energía urbana.
          </p>
        </header>

        <section className="project-layout">
          <div className="project-image">
            <img
              src="/images/lettering-keloke.jpg"
              alt="Lettering KÉLOKE"
            />
          </div>

          <div className="project-text">
            <h3>Concepto tipográfico</h3>
            <p>
              La pieza se centra en la palabra KÉLOKE, combinando serif clara en
              celeste y caligrafía roja para resaltar el ritmo del tema.
            </p>
            <p>
              Diseñado en Adobe Illustrator, cuidando jerarquía visual, peso del
              trazo y composición general.
            </p>
          </div>
        </section>
      </main>
    );
  }

 
  //  ILUSTRACIÓN PERSONAL
  
  if (id === "ilustracion") {
    return (
      <main className="page project-page">
        <header className="project-header">
          <h1>Ilustración personal</h1>
          <p className="project-subtitle">
            Ilustración seleccionada por Goodersi, publicada en su perfil como
            parte de un concurso de artistas emergentes.
          </p>
        </header>

        <section className="project-layout">
          <div className="project-image">
            <img
              src="/images/ilustracion-goodersi.jpg"
              alt="Ilustración seleccionada por Goodersi"
            />
          </div>

          <div className="project-text">
            <h3>Exploración de personaje e identidad</h3>
            <p>
              La ilustración trabaja con un estilo cartoon en escala de grises,
              combinando volumen, gesto y detalles de vestuario para construir
              un personaje con personalidad propia.
            </p>
            <p>
              Desarrollada en Procreate y finalizada en Adobe Illustrator,
              cuidando la limpieza de línea, el contraste y la lectura en
              formato digital.
            </p>
          </div>
        </section>
      </main>
    );
  }

  
  // PLANTILLA GENÉRICA DE PROYECTO

  return (
    <main className="page project-page">
      <header className="project-header">
        <h1>{project.title}</h1>
        <p className="project-subtitle">{project.description}</p>
      </header>

      <section className="project-text">
        <p>
          Este proyecto forma parte de la selección de trabajos de cover arts,
          lettering e ilustración personal.
        </p>
      </section>
    </main>
  );
}
