import React, { useEffect, useState } from "react";
import { PixelFlowField } from "@/components/ui/pixel-flow-field";
import { useTheme } from "@/context/ThemeContext";

export const Background: React.FC = () => {
  const { theme, bgMode, monogram, pixelShape, speed } = useTheme();
  const [mousePos, setMousePos] = useState({ x: 50, y: 35 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 100;
      const y = (e.clientY / window.innerHeight) * 100;
      setMousePos({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div
      className="fixed inset-0 -z-10 pointer-events-none overflow-hidden select-none bg-[#09090b]"
      aria-hidden="true"
    >
      {/* 1. Deep Obsidian & Charcoal Base Gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 85% 55% at 50% 0%, #15151a 0%, #0b0b0e 55%, #09090b 100%)",
        }}
      />

      {/* 2. Subtle Editorial Hairline Grid (shown in editorial-grid and pixel-flow) */}
      {bgMode !== "minimal-charcoal" && (
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage:
              "radial-gradient(ellipse 90% 65% at 50% 35%, #000 45%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 90% 65% at 50% 35%, #000 45%, transparent 100%)",
          }}
        />
      )}

      {/* 3. Subtle Electric Orange & Subtle Violet Corner Accents */}
      <div
        className="absolute -top-[18%] right-[-8%] w-[46vw] h-[46vw] max-w-[580px] max-h-[580px] rounded-full blur-[160px] opacity-[0.14]"
        style={{ background: `radial-gradient(circle, ${theme.primary} 0%, transparent 70%)` }}
      />
      <div
        className="absolute bottom-[-12%] left-[-10%] w-[42vw] h-[42vw] max-w-[520px] max-h-[520px] rounded-full blur-[170px] opacity-[0.11]"
        style={{ background: `radial-gradient(circle, ${theme.secondary} 0%, transparent 70%)` }}
      />

      {/* 4. Subtle Pointer Spotlight (Desktop) */}
      <div
        className="hidden md:block absolute w-[480px] h-[480px] rounded-full blur-[150px] opacity-[0.12] transition-all duration-700 ease-out"
        style={{
          background: `radial-gradient(circle, ${theme.primary} 0%, transparent 70%)`,
          left: `calc(${mousePos.x}% - 240px)`,
          top: `calc(${mousePos.y}% - 240px)`,
        }}
      />

      {/* 5. Interactive PixelFlowField Layer (subtle & clean) */}
      {bgMode !== "minimal-charcoal" && (
        <div
          className={`absolute inset-0 pointer-events-auto transition-opacity duration-500 ${
            bgMode === "pixel-flow" ? "opacity-55" : "opacity-30"
          }`}
        >
          <PixelFlowField
            text={monogram}
            shape={pixelShape}
            cellSize={14}
            spacing={3}
            pointerRadius={130}
            speed={speed}
            colors={theme.flowColors}
            textColor={theme.textColor}
            particleOpacity={bgMode === "pixel-flow" ? 0.65 : 0.45}
            interactive={true}
            className="w-full h-full"
          />
        </div>
      )}

      {/* 6. Obsidian Contrast Vignettes */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 50% 38%, rgba(9, 9, 11, 0.12) 0%, rgba(9, 9, 11, 0.72) 72%, #09090b 100%)",
        }}
      />
    </div>
  );
};

export default Background;
