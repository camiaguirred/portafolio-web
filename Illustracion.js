
import React from "react";

export default function Illustracion() {
  return (
    <main className="page project-page">
      <header className="project-header">
        <h1>Ilustración</h1>
        <p className="project-subtitle">
          Ilustración seleccionada por Goodersi, publicada en su perfil como parte de su
          concurso de artistas emergentes.
        </p>
      </header>

      <section className="project-image">
        <img
          src="/images/ilustracion-goodersi.jpg"
          alt="Ilustración seleccionada por Goodersi"
        />
      </section>

      <section className="project-text">
        <h3>Exploración visual</h3>
        <p>
          Ilustración digital en blanco y negro, trabajando carácter, textura,
          volumen y narrativa visual.
        </p>
      </section>
    </main>
  );
}
