import { useState, useEffect } from "react";
import { MotionConfig } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AboutSection from "./components/AboutSection";
import ExperienceSection from "./components/ExperienceSection";
import SkillsSection from "./components/SkillsSection";
import SkillsShowcaseSection from "./components/SkillsShowcaseSection";
import ProjectsSection from "./components/ProjectsSection";
import FreelanceSection from "./components/FreelanceSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import ParticleBackground from "./components/ParticleBackground";
import SpatialMotionLayer from "./components/SpatialMotionLayer";
import SpatialLabSection from "./components/SpatialLabSection";
import CinematicIntro from "./components/CinematicIntro";
import CinematicOverlay from "./components/CinematicOverlay";
import CinematicPosterHero from "./components/CinematicPosterHero";

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [spatialMode, setSpatialMode] = useState(true);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [darkMode]);

  return (
    <MotionConfig reducedMotion="user" transition={{ ease: [0.22, 1, 0.36, 1] }}>
      <div className="min-h-screen noise-overlay relative overflow-x-clip">
        <CinematicIntro />
        <ParticleBackground />
        <SpatialMotionLayer enabled={spatialMode} />
        <CinematicOverlay />
        <Navbar
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          spatialMode={spatialMode}
          setSpatialMode={setSpatialMode}
        />
        <main className="relative z-10 overflow-x-clip">
          <CinematicPosterHero />
          <Hero />
          <AboutSection />
          <SpatialLabSection />
          <ExperienceSection />
          <SkillsSection />
          <SkillsShowcaseSection />
          <ProjectsSection />
          <FreelanceSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
