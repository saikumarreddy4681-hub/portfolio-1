import React from "react";
import { motion } from "motion/react";
import {
  ArrowDown,
  FolderGit2,
  Mail,
  Linkedin,
  Github,
  Terminal,
  Code2,
  Cpu,
  Layers,
  Globe,
  Sparkles,
} from "lucide-react";
import { useTheme } from "@/context/ThemeContext";

export const Hero: React.FC = () => {
  const { theme } = useTheme();

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-28 pb-16 overflow-hidden"
    >
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Editorial Typography & CTAs */}
          <div className="lg:col-span-7 text-center lg:text-left flex flex-col items-center lg:items-start">
            {/* Role Badge */}
            <motion.div
              initial={{ opacity: 0, y: -14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className={`inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full ${theme.badgeBg} border ${theme.badgeBorder} mb-7`}
            >
              <span
                className="w-2 h-2 rounded-full animate-pulse"
                style={{ backgroundColor: theme.primary }}
              />
              <span className="text-xs sm:text-sm font-mono tracking-wide text-zinc-200">
                Computer Science Student | Aspiring Full Stack Developer
              </span>
            </motion.div>

            {/* Main Bold Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08, ease: "easeOut" }}
              className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white mb-6 leading-[1.08]"
            >
              Hi, I&apos;m{" "}
              <span
                className={`block mt-1 text-transparent bg-clip-text bg-gradient-to-r ${theme.textGradient} animate-editorial-gradient`}
              >
                Peddireddy Sai Kumar Reddy
              </span>
            </motion.h1>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16, ease: "easeOut" }}
              className="text-lg sm:text-xl font-medium text-zinc-200 mb-4 max-w-2xl leading-relaxed"
            >
              Turning ideas into digital experiences through creative frontend and backend development.
            </motion.p>

            {/* Professional Introduction */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24, ease: "easeOut" }}
              className="text-sm sm:text-base text-zinc-400 max-w-xl mb-8 leading-relaxed"
            >
              Computer Science Engineering student at{" "}
              <span className="text-zinc-100 font-medium">
                Aurora Deemed to be University
              </span>
              . Focused on crafting responsive web interfaces, structured Python &amp; C++ logic, and practical full-stack applications.
            </motion.p>

            {/* Primary CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.32, ease: "easeOut" }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 mb-8"
            >
              <motion.button
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => scrollToSection("projects")}
                className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm text-white shadow-lg transition-all duration-200 cursor-pointer"
                style={{
                  backgroundColor: theme.primary,
                  boxShadow: `0 12px 28px -8px ${theme.glowColor}`,
                }}
              >
                <FolderGit2 className="w-4 h-4 transition-transform duration-200 group-hover:rotate-6" />
                <span>Explore Projects</span>
              </motion.button>

              <motion.button
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => scrollToSection("contact")}
                className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm text-zinc-100 obsidian-card hover:border-orange-500/45 transition-all duration-200 cursor-pointer"
              >
                <Mail className="w-4 h-4 text-orange-400 transition-transform duration-200 group-hover:scale-110" />
                <span>Contact Me</span>
              </motion.button>
            </motion.div>

            {/* GitHub & LinkedIn Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-3"
            >
              <span className="text-xs font-mono uppercase tracking-widest text-zinc-500 mr-1">
                Connect
              </span>
              <a
                href="https://github.com/saikumarreddy4681-hub"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#141418] hover:bg-[#1b1b21] border border-white/[0.08] hover:border-orange-500/40 text-zinc-200 hover:text-white transition-all duration-200 text-xs font-medium"
                aria-label="GitHub Profile"
              >
                <Github className="w-4 h-4 text-orange-400" />
                <span>GitHub</span>
              </a>

              <a
                href="https://www.linkedin.com/in/sai-kumar-reddy-peddireddy-052807377"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#141418] hover:bg-[#1b1b21] border border-white/[0.08] hover:border-violet-500/40 text-zinc-200 hover:text-white transition-all duration-200 text-xs font-medium"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="w-4 h-4 text-violet-400" />
                <span>LinkedIn</span>
              </a>
            </motion.div>
          </div>

          {/* Right Column: Obsidian Architectural Abstract 3D Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            className="lg:col-span-5 flex items-center justify-center"
          >
            <div className="relative w-full max-w-[400px] aspect-square flex items-center justify-center perspective-1000">
              {/* Subtle Violet & Electric Orange Backplane Glow */}
              <div
                className="absolute inset-8 rounded-3xl blur-3xl opacity-25 pointer-events-none"
                style={{
                  background: `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})`,
                }}
              />

              {/* Back Rotated Architectural Plate */}
              <div
                className="absolute w-64 h-64 sm:w-72 sm:h-72 rounded-2xl border border-violet-500/25 bg-[#121216]/70 rotate-12 transition-transform duration-700"
                style={{ boxShadow: "0 20px 50px -20px rgba(0,0,0,0.9)" }}
              />

              {/* Middle Rotated Architectural Plate */}
              <div className="absolute w-64 h-64 sm:w-72 sm:h-72 rounded-2xl border border-orange-500/25 bg-[#16161b]/75 -rotate-6 transition-transform duration-700" />

              {/* Primary Obsidian Foreground Monolith Card */}
              <div className="relative w-64 sm:w-72 rounded-2xl obsidian-card p-6 border border-white/[0.12] shadow-2xl animate-float">
                {/* Top Editorial Bar */}
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/[0.08]">
                  <div className="flex items-center gap-2">
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: theme.primary }}
                    />
                    <span className="font-mono text-[11px] uppercase tracking-widest text-zinc-400">
                      SKR // 00
                    </span>
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-violet-500/15 text-violet-300 border border-violet-500/25">
                    CS.ENG
                  </span>
                </div>

                {/* Central Abstract Graphic */}
                <div className="relative h-28 rounded-xl bg-[#09090b] border border-white/[0.06] overflow-hidden flex items-center justify-center mb-4">
                  <div
                    className="absolute inset-0 opacity-30"
                    style={{
                      backgroundImage:
                        "radial-gradient(circle at 30% 30%, rgba(249,115,22,0.35), transparent 55%), radial-gradient(circle at 75% 75%, rgba(139,92,246,0.3), transparent 55%)",
                    }}
                  />
                  <div className="relative z-10 flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-[#141418] border border-orange-500/35">
                      <Code2 className="w-6 h-6 text-orange-400" />
                    </div>
                    <div className="text-left">
                      <p className="font-display text-sm font-bold text-white">
                        Full Stack
                      </p>
                      <p className="font-mono text-[11px] text-zinc-400">
                        Frontend &amp; Backend
                      </p>
                    </div>
                  </div>
                </div>

                {/* Tech Stack Chips */}
                <div className="grid grid-cols-2 gap-2">
                  <div className="flex items-center gap-2 px-2.5 py-2 rounded-lg bg-white/[0.03] border border-white/[0.06] text-xs font-mono text-zinc-200">
                    <Globe className="w-3.5 h-3.5 text-orange-400" />
                    <span>HTML/CSS</span>
                  </div>
                  <div className="flex items-center gap-2 px-2.5 py-2 rounded-lg bg-white/[0.03] border border-white/[0.06] text-xs font-mono text-zinc-200">
                    <Terminal className="w-3.5 h-3.5 text-amber-300" />
                    <span>Python</span>
                  </div>
                  <div className="flex items-center gap-2 px-2.5 py-2 rounded-lg bg-white/[0.03] border border-white/[0.06] text-xs font-mono text-zinc-200">
                    <Cpu className="w-3.5 h-3.5 text-violet-400" />
                    <span>C++</span>
                  </div>
                  <div className="flex items-center gap-2 px-2.5 py-2 rounded-lg bg-white/[0.03] border border-white/[0.06] text-xs font-mono text-zinc-200">
                    <Layers className="w-3.5 h-3.5 text-orange-300" />
                    <span>Full Stack</span>
                  </div>
                </div>
              </div>

              {/* Subtle Floating Badge */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-1 right-2 sm:right-6 px-3 py-1.5 rounded-xl obsidian-card border border-orange-500/35 flex items-center gap-2 shadow-xl"
              >
                <Sparkles className="w-3.5 h-3.5 text-orange-400" />
                <span className="text-[11px] font-mono text-zinc-200">
                  Aurora University
                </span>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.75, duration: 0.6 }}
          className="mt-12 lg:mt-16 flex justify-center"
        >
          <button
            onClick={() => scrollToSection("about")}
            className="flex flex-col items-center gap-1.5 text-zinc-500 hover:text-orange-400 transition-colors text-xs font-mono cursor-pointer"
            aria-label="Scroll to about section"
          >
            <span>SCROLL</span>
            <ArrowDown className="w-4 h-4 animate-bounce" />
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
