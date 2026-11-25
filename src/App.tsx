import { MotionConfig } from "motion/react";
import { ThemeProvider } from "@/context/ThemeContext";
import Background from "@/components/Background";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import TerminalPreview from "@/components/TerminalPreview";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Internships from "@/components/Internships";
import Timeline from "@/components/Timeline";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ThemeStudio from "@/components/ThemeStudio";

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <div className="min-h-screen bg-[#09090b] text-zinc-100 flex flex-col selection:bg-orange-500/30 selection:text-orange-100 relative overflow-x-clip">
          {/* Obsidian Editorial & PixelFlowField Background */}
          <Background />

          {/* Sticky Editorial Navigation Bar */}
          <Navbar />

          {/* Main Content Sections */}
          <main className="flex-1 relative z-10">
            <Hero />
            <About />
            <Services />
            <TerminalPreview />
            <Skills />
            <Projects />
            <Internships />
            <Timeline />
            <Contact />
          </main>

          {/* Footer */}
          <Footer />

          {/* Floating Obsidian Appearance Studio */}
          <ThemeStudio />
        </div>
      </ThemeProvider>
    </MotionConfig>
  );
}

export default App;
