import React from "react";
import { motion } from "motion/react";
import {
  Layout,
  Server,
  Cpu,
  Film,
  Sparkles,
  CheckCircle,
} from "lucide-react";
import { useTheme } from "@/context/ThemeContext";

interface Capability {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  icon: React.ElementType;
}

export const Services: React.FC = () => {
  const { theme } = useTheme();

  const capabilities: Capability[] = [
    {
      id: "cap-1",
      title: "Frontend Engineering",
      subtitle: "Responsive & Interactive UIs",
      description:
        "Building clean, responsive web interfaces with semantic HTML, modern CSS layouts, React component architectures, and smooth animations.",
      highlights: [
        "Mobile-first responsive layouts",
        "Component-driven React & TypeScript",
        "Tailwind CSS & accessible design",
      ],
      icon: Layout,
    },
    {
      id: "cap-2",
      title: "Backend & Scripting",
      subtitle: "Server Logic & Data Flow",
      description:
        "Developing structured backend logic, Python automation scripts, REST API integration, and organized server-side workflows.",
      highlights: [
        "Modular Python logic & scripting",
        "Structured data handling",
        "Clean separation of concerns",
      ],
      icon: Server,
    },
    {
      id: "cap-3",
      title: "Systems & Algorithms (C++)",
      subtitle: "Core Computer Science",
      description:
        "Applying C++ and object-oriented programming principles to structure algorithms and solve computational problems cleanly.",
      highlights: [
        "Object-Oriented Programming (OOP)",
        "Data structures & algorithmic thinking",
        "Clean, maintainable code structure",
      ],
      icon: Cpu,
    },
    {
      id: "cap-4",
      title: "Creative Editing & Media",
      subtitle: "Visual & Multimedia Polish",
      description:
        "Combining technical skills with digital media editing to craft polished presentations, videos, and visual assets.",
      highlights: [
        "Digital video & media editing",
        "Typography and layout balance",
        "Creative asset preparation",
      ],
      icon: Film,
    },
  ];

  return (
    <section id="services" className="py-24 relative overflow-hidden">
      <div className="obsidian-divider absolute top-0 inset-x-0" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Editorial Header */}
        <div className="mb-14 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-orange-400 mb-3"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>02 // Capabilities</span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.08 }}
              className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight"
            >
              What I{" "}
              <span
                className={`text-transparent bg-clip-text bg-gradient-to-r ${theme.textGradient}`}
              >
                Build &amp; Deliver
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
            Bridging computer science fundamentals with full-stack web engineering and creative digital editing.
          </motion.p>
        </div>

        {/* 2x2 Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {capabilities.map((cap, index) => {
            const Icon = cap.icon;
            return (
              <motion.div
                key={cap.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="group flex flex-col justify-between p-7 sm:p-8 rounded-2xl obsidian-card obsidian-card-hover"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="p-3 rounded-xl bg-[#09090b] border border-white/[0.1] group-hover:border-orange-500/40 transition-colors">
                      <Icon className="w-5 h-5 text-orange-400" />
                    </div>
                    <span className="text-xs font-mono text-zinc-500">
                      0{index + 1}
                    </span>
                  </div>

                  <span className="text-[11px] font-mono uppercase tracking-widest text-violet-400">
                    {cap.subtitle}
                  </span>
                  <h3 className="font-display text-xl font-bold text-white mt-1 mb-3">
                    {cap.title}
                  </h3>
                  <p className="text-sm text-zinc-400 leading-relaxed mb-6">
                    {cap.description}
                  </p>
                </div>

                <div className="space-y-2 pt-4 border-t border-white/[0.06]">
                  {cap.highlights.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2 text-xs text-zinc-300"
                    >
                      <CheckCircle className="w-3.5 h-3.5 text-orange-400 shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
