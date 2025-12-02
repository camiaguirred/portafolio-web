import React from "react";

export default function Contact() {
  return (
    <section className="page">
      {/* Título */}
      <h1 className="page-title">CONTACTO</h1>

      {/* Texto descriptivo */}
      <p className="page-text">
        Soy Camila Aguirre, diseñadora enfocada en cover arts, lettering e ilustración.
        Me interesa trabajar en proyectos donde el diseño tenga carácter, contraste
        y una estética tipo afiche.
      </p>

      {/* Datos de contacto */}
      <div className="contact-info">
        <p>+56 9 4216 3413</p>
        <p>
          <a href="mailto:contactocamilaaguirred@gmail.com">
            contactocamilaaguirred@gmail.com
          </a>
        </p>
      </div>

      {/* Habilidades */}
      <h2
        className="page-title"
        style={{ fontSize: "32px", marginTop: "40px", marginBottom: "10px" }}
      >
        HABILIDADES
      </h2>

      <div className="skills-list">
        <span>Ps&nbsp;&nbsp;</span>
        <span>Ai&nbsp;&nbsp;</span>
        <span>Id&nbsp;&nbsp;</span>
        <span>Ae</span>
      </div>
    </section>
  );
}
