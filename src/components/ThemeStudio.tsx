import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Palette,
  SlidersHorizontal,
  X,
  Layers,
  Shapes,
  Type,
  Gauge,
  Check,
} from "lucide-react";
import {
  useTheme,
  THEMES,
  ThemeName,
  BgMode,
  PixelShape,
} from "@/context/ThemeContext";

export const ThemeStudio: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const {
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
  } = useTheme();

  const themeKeys: ThemeName[] = ["obsidian", "violet", "emerald", "ocean"];
  const bgModes: { id: BgMode; label: string }[] = [
    { id: "editorial-grid", label: "Editorial Grid" },
    { id: "pixel-flow", label: "Pixel Flow" },
    { id: "minimal-charcoal", label: "Pure Obsidian" },
  ];
  const shapes: { id: PixelShape; label: string }[] = [
    { id: "square", label: "Square" },
    { id: "circle", label: "Circle" },
    { id: "triangle", label: "Triangle" },
    { id: "cross", label: "Cross" },
  ];
  const monogramOptions = ["SKR", "SAI", "CODE", "CS"];

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {!isOpen && (
        <motion.button
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          onClick={() => setIsOpen(true)}
          className="group relative flex items-center gap-2.5 px-4 py-2.5 rounded-full obsidian-card hover:border-orange-500/50 text-zinc-100 cursor-pointer transition-all duration-300"
          aria-label="Open Appearance Controls"
        >
          <span
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: theme.primary }}
          />
          <SlidersHorizontal className="w-3.5 h-3.5 text-zinc-300 group-hover:text-orange-400 transition-colors" />
          <span className="text-xs font-medium tracking-wide">Theme</span>
          <span className="text-[10px] uppercase font-mono px-1.5 py-0.5 rounded bg-white/[0.06] text-zinc-400">
            {theme.label.split(" ")[0]}
          </span>
        </motion.button>
      )}

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="w-[320px] sm:w-[360px] p-5 rounded-2xl obsidian-card border border-white/[0.14] text-zinc-100 shadow-2xl"
          >
            <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-white/[0.08]">
              <div className="flex items-center gap-2.5">
                <div
                  className="p-2 rounded-xl"
                  style={{ background: `${theme.primary}20` }}
                >
                  <Palette
                    className="w-4 h-4"
                    style={{ color: theme.primary }}
                  />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white tracking-wide">
                    Obsidian Studio
                  </h3>
                  <p className="text-[11px] text-zinc-400 font-mono">
                    Customize palette &amp; background
                  </p>
                </div>
              </div>

              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] text-zinc-400 hover:text-white transition-colors"
                aria-label="Close Appearance Controls"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-4 max-h-[68vh] overflow-y-auto pr-1">
              <div>
                <label className="flex items-center gap-2 text-[11px] font-semibold text-zinc-400 uppercase tracking-wider mb-2 font-mono">
                  <Palette className="w-3.5 h-3.5 text-orange-400" />
                  <span>Accent Theme</span>
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {themeKeys.map((key) => {
                    const item = THEMES[key];
                    const isSelected = themeName === key;
                    return (
                      <button
                        key={key}
                        onClick={() => setThemeName(key)}
                        className={`flex items-center justify-between p-2.5 rounded-xl border text-left text-xs font-medium transition-all ${
                          isSelected
                            ? "bg-white/[0.08] border-white/35 text-white"
                            : "bg-black/30 border-white/[0.06] hover:bg-white/[0.04] text-zinc-300"
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <span
                            className="w-3 h-3 rounded-full"
                            style={{ background: item.primary }}
                          />
                          <span className="text-[12px]">{item.label}</span>
                        </div>
                        {isSelected && <Check className="w-3.5 h-3.5 text-white" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="flex items-center gap-2 text-[11px] font-semibold text-zinc-400 uppercase tracking-wider mb-2 font-mono">
                  <Layers className="w-3.5 h-3.5 text-violet-400" />
                  <span>Background Style</span>
                </label>
                <div className="grid grid-cols-3 gap-1.5">
                  {bgModes.map((mode) => {
                    const isSelected = bgMode === mode.id;
                    return (
                      <button
                        key={mode.id}
                        onClick={() => setBgMode(mode.id)}
                        className={`p-2 rounded-xl border text-center transition-all ${
                          isSelected
                            ? "bg-white/[0.1] border-white/35 text-white font-semibold"
                            : "bg-black/30 border-white/[0.05] hover:bg-white/[0.04] text-zinc-400"
                        }`}
                      >
                        <p className="text-[11px] font-medium leading-tight">{mode.label}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="flex items-center gap-2 text-[11px] font-semibold text-zinc-400 uppercase tracking-wider mb-2 font-mono">
                  <Type className="w-3.5 h-3.5 text-orange-400" />
                  <span>Canvas Monogram</span>
                </label>
                <div className="flex items-center gap-1.5">
                  {monogramOptions.map((opt) => {
                    const isSelected = monogram === opt;
                    return (
                      <button
                        key={opt}
                        onClick={() => setMonogram(opt)}
                        className={`flex-1 py-1.5 rounded-lg border text-xs font-mono font-medium transition-all ${
                          isSelected
                            ? "text-white border-orange-400 shadow-sm"
                            : "bg-black/30 border-white/[0.06] text-zinc-400 hover:text-white"
                        }`}
                        style={isSelected ? { background: theme.primary } : {}}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="flex items-center gap-2 text-[11px] font-semibold text-zinc-400 uppercase tracking-wider mb-2 font-mono">
                  <Shapes className="w-3.5 h-3.5 text-violet-400" />
                  <span>Pixel Shape</span>
                </label>
                <div className="grid grid-cols-4 gap-1.5">
                  {shapes.map((s) => {
                    const isSelected = pixelShape === s.id;
                    return (
                      <button
                        key={s.id}
                        onClick={() => setPixelShape(s.id)}
                        className={`py-1.5 rounded-lg border text-center text-xs font-medium transition-all ${
                          isSelected
                            ? "bg-white/[0.12] border-white/35 text-white font-semibold"
                            : "bg-black/30 border-white/[0.05] text-zinc-400 hover:text-white"
                        }`}
                      >
                        <span className="text-[11px] capitalize">{s.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between text-xs font-mono text-zinc-300 mb-1.5">
                  <span className="flex items-center gap-1.5">
                    <Gauge className="w-3.5 h-3.5 text-orange-400" />
                    <span>Motion Speed</span>
                  </span>
                  <span className="text-zinc-400 font-semibold">{speed.toFixed(1)}x</span>
                </div>
                <input
                  type="range"
                  min="0.3"
                  max="1.6"
                  step="0.1"
                  value={speed}
                  onChange={(e) => setSpeed(parseFloat(e.target.value))}
                  className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-orange-500"
                />
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-white/[0.08] flex items-center justify-between text-[11px] text-zinc-400 font-mono">
              <span>Obsidian System</span>
              <button
                onClick={() => {
                  setThemeName("obsidian");
                  setBgMode("editorial-grid");
                  setMonogram("SKR");
                  setPixelShape("square");
                  setSpeed(0.7);
                }}
                className="text-orange-400 hover:underline hover:text-orange-300"
              >
                Reset Default
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ThemeStudio;
