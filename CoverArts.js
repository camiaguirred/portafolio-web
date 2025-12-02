import React from "react";

export default function CoverArts() {
  return (
    <main className="page coverarts-page">
      {/* cover art ilustración grande */}
      <section className="cover-hero">
        <img
          src="/images/cover-hero.jpg"
          alt="Ilustración de portada Cover Art"
        />
      </section>

      {/* Grilla de portadas musicales */}
      <section className="cover-grid">
        <img
          src="/images/cover-grid.jpg"
          alt="Colección de portadas musicales"
        />
      </section>

      {/*  KÉLOKE */}
      <section className="cover-keloke">
        <h2>Cover Art KÉLOKE</h2>
        <p>
          Presentación del cover art KÉLOKE. Inspirada en la marca AAPE, con un
          enfoque íntimo y femenino. El celeste refleja la identidad del artista.
          Ilustrada en Procreate y finalizada en Adobe Illustrator.
        </p>

        <img
          src="/images/keloke-slide.jpg"
          alt="Presentación del cover art KÉLOKE"
        />
      </section>
    </main>
  );
}
