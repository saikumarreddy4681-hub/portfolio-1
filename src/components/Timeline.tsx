import React from "react";
import { motion } from "motion/react";
import {
  GraduationCap,
  Globe,
  Award,
  Briefcase,
  FolderGit2,
  Calendar,
  CheckCircle2,
  type LucideIcon,
} from "lucide-react";
import { useTheme } from "@/context/ThemeContext";

interface TimelineItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  skills: string[];
  icon: LucideIcon;
  badge: string;
}

const JOURNEY_STEPS: TimelineItem[] = [
  {
    id: "step-education",
    title: "Education — Computer Science Engineering",
    subtitle: "Aurora Deemed to be University",
    description:
      "Pursuing Computer Science Engineering with a strong focus on programming fundamentals, web technologies, and building creative software solutions.",
    skills: ["Computer Science", "Python", "C++"],
    icon: GraduationCap,
    badge: "Education",
  },
  {
    id: "step-web-learning",
    title: "Web Development Learning",
    subtitle: "Frontend & Backend Foundations",
    description:
      "Continuously developing full-stack capabilities across HTML, CSS, responsive frontend interfaces, backend server logic, and version control with GitHub.",
    skills: ["HTML", "CSS", "Frontend Development", "Backend Development"],
    icon: Globe,
    badge: "Skill Building",
  },
  {
    id: "step-training",
    title: "Full Stack Web Development Industrial Training",
    subtitle: "VED UpSkilling",
    description:
      "Successfully completed Full Stack Web Development Industrial Training, applying full-stack concepts across frontend and backend development.",
    skills: ["VED UpSkilling", "Full Stack Training"],
    icon: Award,
    badge: "05/06/2026 to 05/08/2026",
  },
  {
    id: "step-internship",
    title: "Full Stack Web Development Internship",
    subtitle: "VED UpSkilling • Credential Platform Partner: Wipro",
    description:
      "Successfully completed Full Stack Web Development Internship, recognized for sincere and diligent performance in web development workflows.",
    skills: ["VED UpSkilling", "Partner: Wipro", "Internship"],
    icon: Briefcase,
    badge: "05/06/2026 to 05/08/2026",
  },
  {
    id: "step-projects",
    title: "Personal Projects & Portfolio Engineering",
    subtitle: "Continuous Experimentation & Growth",
    description:
      "Building personal projects—including a Portfolio Website, Web Application, and Python Application—while exploring opportunities to grow as a developer.",
    skills: ["Portfolio Website", "Web Application", "Python Application"],
    icon: FolderGit2,
    badge: "Personal Projects",
  },
];

export const Timeline: React.FC = (): React.ReactElement => {
  const { theme } = useTheme();

  return (
    <section id="journey" className="py-24 relative overflow-hidden">
      <div className="obsidian-divider absolute top-0 inset-x-0" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Editorial Header */}
        <div className="mb-14 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-orange-400 mb-3"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>06 // Journey</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.08 }}
              className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight"
            >
              Learning{" "}
              <span
                className={`text-transparent bg-clip-text bg-gradient-to-r ${theme.textGradient}`}
              >
                Timeline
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
            Education, web development learning, industrial training, internship, and personal projects.
          </motion.p>
        </div>

        {/* Vertical Timeline */}
        <div className="relative border-l-2 border-white/[0.1] ml-4 sm:ml-8 md:ml-20 pl-6 sm:pl-9 space-y-10">
          {JOURNEY_STEPS.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.07 }}
                className="relative group"
              >
                <div
                  className="absolute -left-[35px] sm:-left-[47px] top-2 w-6 h-6 rounded-full border-2 border-[#09090b] flex items-center justify-center transition-transform duration-300 group-hover:scale-125 shadow-lg"
                  style={{
                    backgroundColor: theme.primary,
                    boxShadow: `0 0 16px ${theme.glowColor}`,
                  }}
                >
                  <div className="w-2 h-2 rounded-full bg-white" />
                </div>

                <div className="p-6 sm:p-7 rounded-2xl obsidian-card obsidian-card-hover group-hover:-translate-y-0.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-mono uppercase tracking-wider text-orange-400 font-medium">
                      {step.subtitle}
                    </span>
                    <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-white/[0.05] text-zinc-200 border border-white/[0.08]">
                      {step.badge}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 rounded-xl bg-[#09090b] border border-white/[0.08] text-white">
                      <Icon className="w-4 h-4 text-orange-400" />
                    </div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-white tracking-tight">
                      {step.title}
                    </h3>
                  </div>

                  <p className="text-sm text-zinc-300 leading-relaxed mb-4">
                    {step.description}
                  </p>

                  <div className="flex flex-wrap gap-2 pt-3 border-t border-white/[0.06]">
                    {step.skills.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center gap-1.5 text-xs font-mono px-2.5 py-1 rounded-lg bg-[#09090b] text-zinc-200 border border-white/[0.06]"
                      >
                        <CheckCircle2 className="w-3 h-3 text-orange-400" />
                        <span>{skill}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Timeline;
