import React, { createContext, useContext, useState, useEffect } from "react";

export type ThemeName = "obsidian" | "violet" | "emerald" | "ocean";
export type BgMode = "editorial-grid" | "pixel-flow" | "minimal-charcoal";
export type PixelShape = "square" | "circle" | "triangle" | "cross";

export interface ThemeConfig {
  name: ThemeName;
  label: string;
  primary: string;
  secondary: string;
  accent: string;
  textGradient: string;
  flowColors: string[];
  textColor: string;
  glowColor: string;
  badgeBg: string;
  badgeBorder: string;
}

export const THEMES: Record<ThemeName, ThemeConfig> = {
  obsidian: {
    name: "obsidian",
    label: "Obsidian Orange",
    primary: "#f97316",
    secondary: "#8b5cf6",
    accent: "#fb923c",
    textGradient: "from-white via-orange-300 to-orange-500",
    flowColors: ["#f97316", "#fb923c", "#8b5cf6", "#e4e4e7", "#71717a"],
    textColor: "#fb923c",
    glowColor: "rgba(249, 115, 22, 0.24)",
    badgeBg: "bg-orange-500/10",
    badgeBorder: "border-orange-500/25",
  },
  violet: {
    name: "violet",
    label: "Charcoal Violet",
    primary: "#8b5cf6",
    secondary: "#f97316",
    accent: "#a78bfa",
    textGradient: "from-white via-violet-300 to-orange-400",
    flowColors: ["#8b5cf6", "#a78bfa", "#f97316", "#e4e4e7", "#71717a"],
    textColor: "#a78bfa",
    glowColor: "rgba(139, 92, 246, 0.24)",
    badgeBg: "bg-violet-500/10",
    badgeBorder: "border-violet-500/25",
  },
  emerald: {
    name: "emerald",
    label: "Slate Emerald",
    primary: "#10b981",
    secondary: "#f97316",
    accent: "#34d399",
    textGradient: "from-white via-emerald-300 to-teal-400",
    flowColors: ["#10b981", "#34d399", "#f97316", "#e4e4e7", "#71717a"],
    textColor: "#34d399",
    glowColor: "rgba(16, 185, 129, 0.22)",
    badgeBg: "bg-emerald-500/10",
    badgeBorder: "border-emerald-500/25",
  },
  ocean: {
    name: "ocean",
    label: "Carbon Amber",
    primary: "#f59e0b",
    secondary: "#8b5cf6",
    accent: "#fbbf24",
    textGradient: "from-white via-amber-200 to-orange-400",
    flowColors: ["#f59e0b", "#fbbf24", "#8b5cf6", "#e4e4e7", "#71717a"],
    textColor: "#fbbf24",
    glowColor: "rgba(245, 158, 11, 0.24)",
    badgeBg: "bg-amber-500/10",
    badgeBorder: "border-amber-500/25",
  },
};

interface ThemeContextType {
  theme: ThemeConfig;
  themeName: ThemeName;
  setThemeName: (name: ThemeName) => void;
  bgMode: BgMode;
  setBgMode: (mode: BgMode) => void;
  monogram: string;
  setMonogram: (text: string) => void;
  pixelShape: PixelShape;
  setPixelShape: (shape: PixelShape) => void;
  speed: number;
  setSpeed: (speed: number) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [themeName, setThemeName] = useState<ThemeName>("obsidian");
  const [bgMode, setBgMode] = useState<BgMode>("editorial-grid");
  const [monogram, setMonogram] = useState<string>("SKR");
  const [pixelShape, setPixelShape] = useState<PixelShape>("square");
  const [speed, setSpeed] = useState<number>(0.7);

  const theme = THEMES[themeName];

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", themeName);
  }, [themeName]);

  return (
    <ThemeContext.Provider
      value={{
        theme,
        themeName,
        setThemeName,
        bgMode,
        setBgMode,
        monogram,
        setMonogram,
        pixelShape,
        setPixelShape,
        speed,
        setSpeed,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};
