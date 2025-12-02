
import React from "react";

export default function Lettering() {
  return (
    <main className="page project-page">
      <h1>LETTERING</h1>
      <p className="page-subtitle">
        Serie de composiciones tipográficas con serif clásica y trazos
        caligráficos para proyectos musicales.
      </p>

      {/* LETTERING portada */}
      <section className="project-layout">
        <div className="project-image">
          <img
            src="/images/lettering-hero.jpg"
            alt="Composición de lettering con la palabra LETTERING"
          />
        </div>
        <div className="project-text">
          <h3>Exploración de letra y textura</h3>
          <p>
            Composición creada a partir de múltiples pruebas tipográficas,
            explorando la repetición de la palabra “LETTERING” con degradados
            y contraste luz/sombra.
          </p>
        </div>
      </section>

      {/* LETTERING DE KÉLOKE */}
      <section className="project-layout">
        <div className="project-image">
          <img
            src="/images/lettering-keloke.jpg"
            alt="Lettering KÉloKE para Big Mylo & Fresh"
          />
        </div>
        <div className="project-text">
          <h3>Lettering KÉLOKE</h3>
          <p>
            Creado en Adobe Illustrator, combina una serif clásica en celeste
            con trazos caligráficos en rojo. El contraste busca transmitir
            elegancia, energía urbana y protagonismo del título.
          </p>
        </div>
      </section>

      {/* GRIlla LETTERINGS */}
      <section className="project-layout">
        <div className="project-image">
          <img
            src="/images/lettering-grid.jpg"
            alt="Colección de títulos y créditos tipográficos"
          />
        </div>
        <div className="project-text">
          <h3>Serie de títulos y créditos</h3>
          <p>
            Conjunto de logos y títulos para videoclips como “Cuando Prendo”,
            “Zaza”, “Mami Exclusiva” y “Con Ella en la Nave”, donde se mezcla
            caligrafía digital con serif estilizada.
          </p>
        </div>
      </section>
    </main>
  );
}
