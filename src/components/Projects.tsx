import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  FolderGit2,
  Github,
  Code,
  Layers,
  Terminal,
  Eye,
  PlusCircle,
  X,
  CheckCircle2,
  type LucideIcon,
} from "lucide-react";
import { TiltCard } from "@/components/ui/tilt-card";
import { useTheme } from "@/context/ThemeContext";

export type ProjectCategory = "all" | "web" | "python-cpp";

export interface ProjectData {
  id: string;
  title: string;
  tagline: string;
  category: "web" | "python-cpp";
  description: string;
  technologies: string[];
  githubUrl: string;
  previewUrl?: string;
  icon: LucideIcon;
  accentColor: string;
  placeholderNotice?: string;
  highlights: string[];
}

/**
 * EDITABLE PROJECTS LIST
 * Peddireddy Sai Kumar Reddy can update project titles, descriptions,
 * tech stacks, and repository links directly in this array.
 */
export const PROJECTS_DATA: ProjectData[] = [
  {
    id: "project-1",
    title: "Portfolio Website",
    tagline: "Personal Developer Showcase",
    category: "web",
    description:
      "Placeholder description that I can replace with my actual project information. A responsive web presence designed to showcase engineering skills, personal bio, and software projects.",
    technologies: ["HTML", "CSS", "JavaScript"],
    githubUrl: "https://github.com/saikumarreddy4681-hub",
    icon: Code,
    accentColor: "from-orange-500/20 via-[#141418] to-violet-600/15",
    placeholderNotice: "[Placeholder — replace with your repository details]",
    highlights: [
      "Responsive layout tailored for desktop, tablet, and mobile viewports",
      "Clean component structure with interactive UI sections",
      "Ready to link directly to your dedicated GitHub repository",
    ],
  },
  {
    id: "project-2",
    title: "Green Fresh App",
    tagline: "Web Application",
    category: "web",
    description:
      "A modern web application built to provide a smooth user experience.",
    technologies: ["React", "CSS", "JavaScript"],
    githubUrl: "https://github.com/saikumarreddy4681-hub",
    // Add your deployed live URL below when ready (e.g. "https://green-fresh-app.vercel.app")
    previewUrl: undefined,
    icon: Layers,
    accentColor: "from-emerald-500/20 via-[#141418] to-teal-600/15",
    placeholderNotice: "[Pending exact repo & live preview URL]",
    highlights: [
      "Modern React component architecture",
      "Clean CSS styling for a smooth user experience",
      "Ready to link directly to your GitHub repo and live deployment",
    ],
  },
  {
    id: "project-3",
    title: "Python Application",
    tagline: "Algorithmic & Systems Program",
    category: "python-cpp",
    description:
      "Placeholder description that I can replace with my actual Python project information. Implements modular logic, data processing functions, and structured algorithmic problem solving.",
    technologies: ["Python", "C++"],
    githubUrl: "https://github.com/saikumarreddy4681-hub",
    icon: Terminal,
    accentColor: "from-amber-500/20 via-[#141418] to-violet-600/15",
    placeholderNotice: "[Placeholder — replace with your Python project details]",
    highlights: [
      "Modular Python and C++ problem-solving foundations",
      "Clean function separation and structured input handling",
      "Editable template ready for your actual project link",
    ],
  },
];

export const Projects: React.FC = (): React.ReactElement => {
  const { theme } = useTheme();
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("all");
  const [selectedProject, setSelectedProject] = useState<ProjectData | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    if (selectedProject) {
      window.addEventListener("keydown", onKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [selectedProject]);

  const filteredProjects =
    activeCategory === "all"
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((p) => p.category === activeCategory);

  const filterTabs: { id: ProjectCategory; label: string }[] = [
    { id: "all", label: "All Projects" },
    { id: "web", label: "Web Applications" },
    { id: "python-cpp", label: "Python & C++" },
  ];

  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      <div className="obsidian-divider absolute top-0 inset-x-0" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Editorial Header */}
        <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-orange-400 mb-3"
            >
              <FolderGit2 className="w-3.5 h-3.5" />
              <span>04 // Featured Work</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.08 }}
              className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight"
            >
              Software{" "}
              <span
                className={`text-transparent bg-clip-text bg-gradient-to-r ${theme.textGradient}`}
              >
                Projects
              </span>
            </motion.h2>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-1.5 p-1 rounded-xl obsidian-card self-start md:self-auto">
            {filterTabs.map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-all cursor-pointer ${
                    isActive
                      ? "bg-white/[0.1] text-white font-semibold border border-orange-500/40"
                      : "text-zinc-400 hover:text-white hover:bg-white/[0.04]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Large Project Cards Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          <AnimatePresence>
            {filteredProjects.map((project, index) => {
              const ProjectIcon = project.icon;
              return (
                <motion.div
                  layout
                  key={project.id}
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.35, delay: index * 0.07 }}
                  className="flex"
                >
                  <TiltCard className="w-full flex" maxTilt={4}>
                    <div className="group w-full flex flex-col rounded-2xl obsidian-card obsidian-card-hover overflow-hidden">
                      {/* Large Editorial Preview Banner */}
                      <div
                        className={`relative h-52 w-full bg-gradient-to-br ${project.accentColor} border-b border-white/[0.08] p-6 flex flex-col justify-between overflow-hidden cursor-pointer`}
                        onClick={() => setSelectedProject(project)}
                      >
                        <div
                          className="absolute inset-0 opacity-30 pointer-events-none"
                          style={{
                            backgroundImage:
                              "linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)",
                            backgroundSize: "24px 24px",
                          }}
                        />

                        <div className="flex items-center justify-between relative z-10">
                          <div className="p-2.5 rounded-xl bg-[#09090b]/80 border border-white/[0.12] text-white">
                            <ProjectIcon className="w-5 h-5 text-orange-400" />
                          </div>
                          <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#09090b]/80 text-zinc-300 border border-white/[0.1]">
                            {project.category === "web" ? "Web Stack" : "Python / C++"}
                          </span>
                        </div>

                        <div className="relative z-10">
                          <span className="text-[11px] font-mono text-orange-300 font-medium">
                            {project.tagline}
                          </span>
                          <h3 className="font-display text-2xl font-bold text-white tracking-tight mt-0.5">
                            {project.title}
                          </h3>
                        </div>
                      </div>

                      {/* Card Body */}
                      <div className="p-6 flex flex-col flex-1 justify-between gap-5">
                        <div>
                          {project.placeholderNotice && (
                            <div className="mb-3">
                              <span className="inline-block text-[10px] font-mono text-amber-300 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded">
                                {project.placeholderNotice}
                              </span>
                            </div>
                          )}

                          <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                            {project.description}
                          </p>
                        </div>

                        <div>
                          {/* Technology Stack Badges */}
                          <div className="flex flex-wrap gap-1.5 mb-5">
                            {project.technologies.map((tech) => (
                              <span
                                key={tech}
                                className="px-2.5 py-1 rounded-lg text-xs font-mono font-medium bg-[#09090b] border border-white/[0.08] text-zinc-200"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>

                          {/* Buttons: Project Preview + GitHub */}
                          <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between gap-2.5">
                            {project.previewUrl ? (
                              <a
                                href={project.previewUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex-1 inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-white px-3.5 py-2.5 rounded-xl transition-all duration-200 cursor-pointer"
                                style={{ backgroundColor: theme.primary }}
                              >
                                <Eye className="w-3.5 h-3.5" />
                                <span>Project Preview</span>
                              </a>
                            ) : (
                              <button
                                onClick={() => setSelectedProject(project)}
                                className="flex-1 inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-white px-3.5 py-2.5 rounded-xl transition-all duration-200 cursor-pointer"
                                style={{ backgroundColor: theme.primary }}
                              >
                                <Eye className="w-3.5 h-3.5" />
                                <span>Project Preview</span>
                              </button>
                            )}

                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-300 hover:text-white px-3.5 py-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.08] hover:border-orange-500/40 transition-all duration-200"
                            >
                              <Github className="w-3.5 h-3.5" />
                              <span>GitHub</span>
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </TiltCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Editable Note */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 p-5 rounded-2xl obsidian-card border-dashed border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <div className="flex items-center gap-3 text-left">
            <div className="p-2.5 rounded-xl bg-orange-500/10 text-orange-400 border border-orange-500/25">
              <PlusCircle className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-semibold text-white">
                Editable Project Gallery
              </p>
              <p className="text-[11px] text-zinc-400 font-mono">
                Update <code className="text-orange-300">PROJECTS_DATA</code> in{" "}
                <code className="text-violet-300">src/components/Projects.tsx</code> with your repository links.
              </p>
            </div>
          </div>

          <a
            href="https://github.com/saikumarreddy4681-hub"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] text-xs font-mono text-zinc-200 hover:text-white transition-all shrink-0"
          >
            Visit GitHub Profile →
          </a>
        </motion.div>
      </div>

      {/* Project Preview Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="fixed inset-0 bg-black/85 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative z-10 w-full max-w-xl rounded-2xl obsidian-card border border-white/[0.15] overflow-hidden shadow-2xl"
            >
              <div
                className={`p-6 bg-gradient-to-br ${selectedProject.accentColor} border-b border-white/[0.1] flex items-start justify-between gap-4`}
              >
                <div>
                  <span className="text-xs font-mono text-orange-300">
                    {selectedProject.tagline}
                  </span>
                  <h3 className="font-display text-2xl font-bold text-white mt-1">
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="p-2 rounded-xl bg-black/40 text-zinc-300 hover:text-white border border-white/10"
                  aria-label="Close project preview"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 space-y-5">
                {selectedProject.placeholderNotice && (
                  <span className="inline-block text-[11px] font-mono text-amber-300 bg-amber-500/10 border border-amber-500/20 px-2.5 py-1 rounded">
                    {selectedProject.placeholderNotice}
                  </span>
                )}

                <p className="text-sm text-zinc-300 leading-relaxed">
                  {selectedProject.description}
                </p>

                <div className="space-y-2">
                  <p className="text-xs font-mono uppercase tracking-wider text-zinc-500">
                    Project Highlights
                  </p>
                  {selectedProject.highlights.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-2 text-xs text-zinc-200"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-orange-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2">
                  {selectedProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-lg text-xs font-mono bg-[#09090b] border border-white/[0.08] text-zinc-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="pt-4 border-t border-white/[0.08] flex items-center justify-end gap-3">
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="px-4 py-2 rounded-xl text-xs font-medium text-zinc-300 hover:text-white bg-white/[0.05] border border-white/[0.08]"
                  >
                    Close
                  </button>
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-white"
                    style={{ backgroundColor: theme.primary }}
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>Open GitHub Profile</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
