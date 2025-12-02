import React, { memo } from "react";

const styles = {
  section: {
    paddingTop: "140px",
    textAlign: "center",
    paddingLeft: "16px",
    paddingRight: "16px",
  },
  title: {
    fontFamily: "Anton, sans-serif",
    fontSize: "clamp(32px, 6vw, 70px)",
    margin: 0,
    letterSpacing: "2px",
  },
  paragraph: {
    maxWidth: "700px",
    margin: "20px auto",
    fontSize: "clamp(16px, 2.2vw, 18px)",
    lineHeight: 1.6,
    color: "#dddddd", // gris clarito, casi blanco
  },
};

function About() {
  return (
   <section aria-labelledby="about-title" style={styles.section}>

      <h1 id="about-title" style={styles.title}>
        ABOUT
      </h1>

      <p style={styles.paragraph}>
        Soy Camila Aguirre, diseñadora enfocada en la exploración visual. Me
        gusta trabajar con texturas, tipografías y colores para construir
        composiciones con identidad fuerte, inspiradas en el diseño urbano, la
        música y la ilustración digital.
      </p>
    </section>
  );
}

export default memo(About);
