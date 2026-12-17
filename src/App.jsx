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
import Cinematic3DPortfolio from "./components/Cinematic3DPortfolio";

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [spatialMode, setSpatialMode] = useState(true);
  const [viewMode, setViewMode] = useState("classic"); // "classic" (2D main) | "3d"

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
      {viewMode === "3d" ? (
        <Cinematic3DPortfolio
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          onSwitchToClassic={() => setViewMode("classic")}
        />
      ) : (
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
            onEnter3DWorld={() => setViewMode("3d")}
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
      )}
    </MotionConfig>
  );
}
