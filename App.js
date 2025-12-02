import React from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Landing from "./pages/Landing";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Projects from "./pages/Projects";
import ProjectDetail from "./pages/ProjectDetail";
import CoverArts from "./pages/CoverArts";
import Lettering from "./pages/Lettering";
import Illustracion from "./pages/Illustracion";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/projects/:id" element={<ProjectDetail />} />
        <Route path="/contact" element={<Contact />} />

        {/* rutas de secciones */}
        <Route path="/cover-arts" element={<CoverArts />} />
        <Route path="/lettering" element={<Lettering />} />
        <Route path="/illustracion" element={<Illustracion />} />
      </Routes>
    </>
  );
}

export default App;
