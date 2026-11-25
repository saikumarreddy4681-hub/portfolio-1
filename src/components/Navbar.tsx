import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";

interface NavItem {
  name: string;
  href: string;
}

const navItems: NavItem[] = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Internships", href: "#internships" },
  { name: "Journey", href: "#journey" },
  { name: "Contact", href: "#contact" },
];

export const Navbar: React.FC = () => {
  const { theme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      const sections = [
        "home",
        "about",
        "services",
        "skills",
        "projects",
        "internships",
        "journey",
        "contact",
      ];
      const scrollPosition = window.scrollY + 150;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = (href: string) => {
    setIsOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#09090b]/90 backdrop-blur-md border-b border-white/[0.09] py-3 shadow-[0_12px_36px_-15px_rgba(0,0,0,0.9)]"
          : "bg-[#09090b]/60 backdrop-blur-sm border-b border-white/[0.04] py-4"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          {/* Editorial Brand Mark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick("#home");
            }}
            className="group flex items-center gap-3 text-white focus:outline-none shrink-0"
            aria-label="Peddireddy Sai Kumar Reddy Homepage"
          >
            <div className="relative w-9 h-9 rounded-lg bg-[#141418] border border-white/[0.12] group-hover:border-orange-500/60 flex items-center justify-center transition-colors">
              <span className="font-mono text-xs font-bold tracking-wider text-white">
                SKR
              </span>
              <span
                className="absolute -top-1 -right-1 w-2 h-2 rounded-full"
                style={{ backgroundColor: theme.primary }}
              />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-semibold text-sm text-white tracking-tight group-hover:text-orange-300 transition-colors">
                Sai Kumar Reddy
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-zinc-500 font-mono">
                Obsidian.Dev
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-1"
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.href.substring(1);
              return (
                <button
                  key={item.name}
                  onClick={() => handleLinkClick(item.href)}
                  className={`relative px-3 py-1.5 text-xs font-medium tracking-wide rounded-lg transition-colors duration-200 cursor-pointer ${
                    isActive
                      ? "text-white font-semibold"
                      : "text-zinc-400 hover:text-zinc-100 hover:bg-white/[0.04]"
                  }`}
                >
                  <span>{item.name}</span>
                  {isActive && (
                    <motion.div
                      layoutId="obsidianActiveUnderline"
                      className="absolute bottom-0 left-2.5 right-2.5 h-[2px] rounded-full"
                      style={{
                        background: `linear-gradient(90deg, ${theme.primary}, ${theme.secondary})`,
                      }}
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Desktop Action Button */}
          <div className="hidden sm:flex items-center gap-3 shrink-0">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick("#contact");
              }}
              className="group inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white rounded-lg transition-all duration-200 shadow-md"
              style={{
                backgroundColor: theme.primary,
                boxShadow: `0 6px 20px -6px ${theme.glowColor}`,
              }}
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg bg-[#141418] border border-white/[0.1] text-zinc-300 hover:text-white hover:border-orange-500/40 focus:outline-none transition-colors"
              aria-label={isOpen ? "Close Menu" : "Open Menu"}
              aria-expanded={isOpen}
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22 }}
              className="lg:hidden overflow-hidden pt-3 mt-3 border-t border-white/[0.08]"
            >
              <div className="grid grid-cols-2 gap-1.5 pb-2">
                {navItems.map((item) => {
                  const isActive = activeSection === item.href.substring(1);
                  return (
                    <button
                      key={item.name}
                      onClick={() => handleLinkClick(item.href)}
                      className={`flex items-center justify-between px-3.5 py-2.5 rounded-lg text-left text-sm font-medium transition-colors ${
                        isActive
                          ? "bg-white/[0.07] text-white border border-orange-500/40"
                          : "text-zinc-300 hover:bg-white/[0.04] hover:text-white border border-transparent"
                      }`}
                    >
                      <span>{item.name}</span>
                      {isActive && (
                        <span
                          className="w-2 h-2 rounded-full"
                          style={{ backgroundColor: theme.primary }}
                        />
                      )}
                    </button>
                  );
                })}
              </div>
              <div className="pt-2">
                <button
                  onClick={() => handleLinkClick("#contact")}
                  className="w-full py-2.5 px-4 flex items-center justify-center gap-2 rounded-lg text-xs font-semibold uppercase tracking-wider text-white"
                  style={{ backgroundColor: theme.primary }}
                >
                  <span>Contact Me</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};

export default Navbar;
