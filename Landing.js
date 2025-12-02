import React from "react";
import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <section className="landing">
      <h1 className="landing-stack">
        PORTAFOLIO
        <br />
        PORTAFOLIO
        <br />
        PORTAFOLIO
        <br />
        PORTAFOLIO
        <br />
        <span className="landing-subtitle">DISEÑO CAMILA AGUIRRE</span>
      </h1>

      <div className="landing-bottom">
        <div className="landing-text-block">
          <p>
            Soy Camila Aguirre, diseñadora enfocada en cover arts, lettering e
            ilustración. Trabajo con texturas, tipografías y color para crear
            piezas visuales con identidad fuerte.
          </p>

          <div className="landing-buttons">
            <Link to="/projects" className="btn-outline">
              VER PROYECTOS
            </Link>
            <Link to="/about" className="btn-outline">
              SOBRE MÍ
            </Link>
          </div>
        </div>

        <div className="landing-preview">
          <Link to="/cover-arts" className="preview-box">
            COVER ARTS
          </Link>
          <Link to="/lettering" className="preview-box">
            LETTERING
          </Link>
          <Link to="/illustracion" className="preview-box">
            ILUSTRACIÓN
          </Link>
        </div>
      </div>
    </section>
  );
}
