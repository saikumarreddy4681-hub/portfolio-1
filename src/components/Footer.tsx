import React from "react";
import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";

export const Footer: React.FC = (): React.ReactElement => {
  const { theme } = useTheme();
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-white/[0.08] bg-[#09090b]/95 backdrop-blur-md py-12 relative z-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="relative w-9 h-9 rounded-lg bg-[#141418] border border-white/[0.12] flex items-center justify-center">
              <span className="font-mono text-xs font-bold text-white">SKR</span>
              <span
                className="absolute -top-1 -right-1 w-2 h-2 rounded-full"
                style={{ backgroundColor: theme.primary }}
              />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">
                Peddireddy Sai Kumar Reddy
              </p>
              <p className="text-xs text-zinc-400 font-mono">
                Computer Science Engineering • Aurora Deemed to be University
              </p>
            </div>
          </div>

          {/* Social Links & Back to Top */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="mailto:saikumarreddy4681@gmail.com"
              className="p-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.1] border border-white/[0.08] text-zinc-300 hover:text-orange-400 transition-colors"
              aria-label="Email Sai Kumar Reddy"
            >
              <Mail className="w-4 h-4" />
            </a>

            <a
              href="https://github.com/saikumarreddy4681-hub"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.1] border border-white/[0.08] text-zinc-300 hover:text-white transition-colors"
              aria-label="GitHub Profile"
            >
              <Github className="w-4 h-4" />
            </a>

            <a
              href="https://www.linkedin.com/in/sai-kumar-reddy-peddireddy-052807377"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.1] border border-white/[0.08] text-zinc-300 hover:text-violet-400 transition-colors"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-4 h-4" />
            </a>

            <div className="h-5 w-px bg-white/10" />

            <button
              onClick={scrollToTop}
              className="group flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.04] hover:bg-orange-500/15 border border-white/[0.08] hover:border-orange-500/40 text-xs font-mono text-zinc-300 hover:text-orange-200 transition-all cursor-pointer"
              aria-label="Back to top of page"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5 transition-transform group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-500 gap-4 text-center sm:text-left">
          <p>&copy; {currentYear} Peddireddy Sai Kumar Reddy. All rights reserved.</p>
          <p className="font-mono text-[11px] text-zinc-400">
            Obsidian Developer Portfolio • React, TypeScript &amp; Motion
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
