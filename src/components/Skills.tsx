import React from "react";
import { motion } from "motion/react";
import {
  Code2,
  Terminal,
  Cpu,
  FileCode2,
  Paintbrush,
  Layout,
  Server,
  Film,
  Github,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { TiltCard } from "@/components/ui/tilt-card";
import { useTheme } from "@/context/ThemeContext";

export interface SkillItem {
  name: string;
  category: string;
  badge: string;
  description: string;
  icon: LucideIcon;
  iconColor: string;
}

const SKILLS_LIST: SkillItem[] = [
  {
    name: "HTML",
    category: "Web Markup",
    badge: "Markup",
    description:
      "Semantic document structure, accessible markup patterns, and modern web standards.",
    icon: FileCode2,
    iconColor: "text-orange-400",
  },
  {
    name: "CSS",
    category: "Styling & Layout",
    badge: "Styling",
    description:
      "Responsive Flexbox and Grid architectures, custom visual themes, transitions, and Tailwind CSS.",
    icon: Paintbrush,
    iconColor: "text-orange-300",
  },
  {
    name: "Python",
    category: "Programming Language",
    badge: "Language",
    description:
      "Clean scripting, backend logic, modular problem solving, and structured algorithmic workflows.",
    icon: Terminal,
    iconColor: "text-amber-300",
  },
  {
    name: "C++",
    category: "Programming Language",
    badge: "Language",
    description:
      "Object-oriented programming, core data structures, memory fundamentals, and efficient logic.",
    icon: Cpu,
    iconColor: "text-violet-400",
  },
  {
    name: "Frontend Development",
    category: "Development",
    badge: "Client",
    description:
      "Interactive, component-driven user interfaces with responsive layouts and fluid animations.",
    icon: Layout,
    iconColor: "text-orange-400",
  },
  {
    name: "Backend Development",
    category: "Development",
    badge: "Server",
    description:
      "Server-side application logic, API integration, data handling, and structured architecture.",
    icon: Server,
    iconColor: "text-violet-400",
  },
  {
    name: "Editing",
    category: "Creative Skill",
    badge: "Media",
    description:
      "Video editing, digital media production, visual pacing, and creative asset refinement.",
    icon: Film,
    iconColor: "text-orange-300",
  },
  {
    name: "GitHub",
    category: "Tools",
    badge: "Version Control",
    description:
      "Repository management, branching workflows, collaborative pull requests, and code hosting.",
    icon: Github,
    iconColor: "text-zinc-200",
  },
];

export const Skills: React.FC = (): React.ReactElement => {
  const { theme } = useTheme();

  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      <div className="obsidian-divider absolute top-0 inset-x-0" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Editorial Section Header */}
        <div className="mb-14 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-orange-400 mb-3"
            >
              <Code2 className="w-3.5 h-3.5" />
              <span>03 // Technical Stack</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.08 }}
              className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight"
            >
              Skills &amp;{" "}
              <span
                className={`text-transparent bg-clip-text bg-gradient-to-r ${theme.textGradient}`}
              >
                Technologies
              </span>
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.14 }}
            className="text-zinc-400 text-sm sm:text-base max-w-md"
          >
            Core programming languages, web technologies, development disciplines, and creative skills I work with.
          </motion.p>
        </div>

        {/* Interactive Technology Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SKILLS_LIST.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                className="flex"
              >
                <TiltCard className="w-full flex" maxTilt={4}>
                  <div className="group relative w-full flex flex-col justify-between p-6 rounded-2xl obsidian-card obsidian-card-hover overflow-hidden">
                    <div>
                      <div className="flex items-center justify-between mb-5">
                        <div className="p-3 rounded-xl bg-[#09090b] border border-white/[0.1] group-hover:border-orange-500/40 group-hover:scale-105 transition-all duration-200">
                          <Icon className={`w-5 h-5 ${skill.iconColor}`} />
                        </div>
                        <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white/[0.04] text-zinc-400 border border-white/[0.08]">
                          {skill.badge}
                        </span>
                      </div>

                      <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-500">
                        {skill.category}
                      </span>
                      <h3 className="font-display text-base font-bold text-white tracking-wide mt-0.5 group-hover:text-orange-300 transition-colors">
                        {skill.name}
                      </h3>

                      <p className="text-xs text-zinc-400 leading-relaxed mt-2">
                        {skill.description}
                      </p>
                    </div>

                    <div className="mt-5 pt-3 border-t border-white/[0.06] flex items-center gap-1.5 text-[11px] font-mono text-zinc-500 group-hover:text-zinc-300 transition-colors">
                      <Sparkles className="w-3 h-3 text-orange-400" />
                      <span>Core Competency</span>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
