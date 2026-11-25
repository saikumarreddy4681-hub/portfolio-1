import React from "react";
import { motion } from "motion/react";
import {
  GraduationCap,
  BookOpen,
  Compass,
  User,
  CheckCircle2,
  Cpu,
} from "lucide-react";
import { TiltCard } from "@/components/ui/tilt-card";
import { useTheme } from "@/context/ThemeContext";

export const About: React.FC = () => {
  const { theme } = useTheme();

  const learningInterests = [
    "Full-Stack Web Development",
    "Programming & Problem Solving",
    "Frontend & Backend Architecture",
    "Building Personal Projects",
    "Responsive UI/UX Engineering",
    "Creative Digital Editing",
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden">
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
              <User className="w-3.5 h-3.5" />
              <span>01 // About Me</span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.08 }}
              className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight"
            >
              Background &amp;{" "}
              <span
                className={`text-transparent bg-clip-text bg-gradient-to-r ${theme.textGradient}`}
              >
                Education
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
            Computer Science Engineering student dedicated to learning, experimenting, and crafting practical software.
          </motion.p>
        </div>

        {/* Two-Column Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Profile Visual & Quick Facts */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5 flex"
          >
            <TiltCard className="w-full flex">
              <div className="w-full flex flex-col justify-between p-6 sm:p-8 rounded-2xl obsidian-card obsidian-card-hover">
                <div>
                  {/* Monogram / Photo Placeholder */}
                  <div className="relative w-full aspect-square max-w-[260px] mx-auto rounded-2xl overflow-hidden bg-[#09090b] border border-white/[0.1] flex flex-col items-center justify-center text-center p-6 mb-6">
                    <div className="w-24 h-24 rounded-2xl bg-[#141418] border border-orange-500/40 flex items-center justify-center mb-4 shadow-lg">
                      <span
                        className={`text-3xl font-extrabold tracking-wider text-transparent bg-clip-text bg-gradient-to-r ${theme.textGradient} font-mono`}
                      >
                        SKR
                      </span>
                    </div>

                    <p className="text-sm font-semibold text-white">
                      Peddireddy Sai Kumar Reddy
                    </p>
                    <p className="text-xs text-zinc-400 font-mono mt-0.5">
                      Computer Science Engineering
                    </p>

                    <div className="mt-4 px-3 py-1.5 rounded-lg bg-white/[0.03] border border-dashed border-white/15 text-[11px] text-zinc-400">
                      Photo Placeholder • Replaceable
                    </div>
                  </div>

                  {/* Facts Table */}
                  <div className="space-y-3 pt-4 border-t border-white/[0.08]">
                    <div className="flex items-center justify-between text-xs py-1">
                      <span className="text-zinc-500 font-mono uppercase">College</span>
                      <span className="text-zinc-100 font-medium text-right">
                        Aurora Deemed to be University
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-xs py-1">
                      <span className="text-zinc-500 font-mono uppercase">Degree</span>
                      <span className="text-zinc-100 font-medium">
                        Computer Science Engineering
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-xs py-1">
                      <span className="text-zinc-500 font-mono uppercase">Focus</span>
                      <span className="text-orange-400 font-medium">
                        Full Stack Development
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-xs py-1">
                      <span className="text-zinc-500 font-mono uppercase">Status</span>
                      <span className="text-violet-300 font-medium">
                        Seeking Internships
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </TiltCard>
          </motion.div>

          {/* Right Column: Introduction, Education & Interests */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55 }}
              className="p-6 sm:p-8 rounded-2xl obsidian-card obsidian-card-hover"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2.5 rounded-xl bg-orange-500/10 text-orange-400 border border-orange-500/25">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">Introduction</h3>
                  <p className="text-xs text-zinc-400 font-mono">
                    Developer Mindset &amp; Focus
                  </p>
                </div>
              </div>

              <blockquote className="text-base sm:text-lg text-zinc-200 leading-relaxed pl-4 border-l-2 border-orange-500 my-4 bg-white/[0.02] py-3 pr-4 rounded-r-xl">
                &ldquo;I&apos;m Peddireddy Sai Kumar Reddy, a Computer Science student at Aurora Deemed to be University. I am interested in web development, programming, technology, and building creative digital solutions. I am continuously improving my technical skills through learning, experimentation, and personal projects.&rdquo;
              </blockquote>

              <p className="text-sm text-zinc-400 leading-relaxed">
                I enjoy turning concepts into clean user interfaces and reliable backend workflows while strengthening my programming foundations in Python and C++.
              </p>
            </motion.div>

            {/* Education Card */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="p-6 sm:p-7 rounded-2xl obsidian-card obsidian-card-hover"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                <div className="flex items-center gap-3.5">
                  <div className="p-3 rounded-xl bg-violet-500/10 text-violet-400 border border-violet-500/25">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono uppercase tracking-widest text-orange-400">
                      University Education
                    </span>
                    <h4 className="text-lg font-bold text-white">
                      Aurora Deemed to be University
                    </h4>
                  </div>
                </div>

                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/25 text-violet-300 text-xs font-mono self-start sm:self-auto">
                  <Cpu className="w-3.5 h-3.5" />
                  <span>Computer Science</span>
                </div>
              </div>

              <div className="bg-[#09090b] rounded-xl p-4 border border-white/[0.06]">
                <p className="text-sm font-semibold text-zinc-100">
                  Computer Science Engineering Student
                </p>
                <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                  Building strong fundamentals across programming languages (Python, C++), web technologies (HTML, CSS), and full-stack software development.
                </p>
              </div>
            </motion.div>

            {/* Learning Interests */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.18 }}
              className="p-6 rounded-2xl obsidian-card obsidian-card-hover"
            >
              <div className="flex items-center gap-2 mb-4">
                <Compass className="w-4 h-4 text-orange-400" />
                <h4 className="text-xs font-bold uppercase tracking-widest text-zinc-200 font-mono">
                  Learning &amp; Project-Building Interests
                </h4>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {learningInterests.map((interest) => (
                  <div
                    key={interest}
                    className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-[#09090b] border border-white/[0.06] text-xs text-zinc-200 hover:border-orange-500/35 transition-colors"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-orange-400 shrink-0" />
                    <span>{interest}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
