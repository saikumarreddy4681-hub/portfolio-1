import React, { useEffect, useRef, useCallback } from "react";
import { cn } from "@/lib/utils";

export interface PixelFlowFieldProps {
  className?: string;
  text?: string;
  shape?: "square" | "circle" | "triangle" | "cross";
  cellSize?: number;
  spacing?: number;
  pointerRadius?: number;
  speed?: number;
  colors?: string[];
  textColor?: string;
  backgroundColor?: string;
  particleOpacity?: number;
  interactive?: boolean;
}

interface Cell {
  baseX: number;
  baseY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  isText: boolean;
  color: string;
  textAlpha: number;
  phase: number;
}

export const PixelFlowField: React.FC<PixelFlowFieldProps> = ({
  className = "",
  text = "SKR",
  shape = "square",
  cellSize = 14,
  spacing = 2,
  pointerRadius = 120,
  speed = 1.0,
  colors = ["#8b5cf6", "#a855f7", "#6366f1", "#06b6d4", "#38bdf8"],
  textColor = "#c084fc",
  backgroundColor = "transparent",
  particleOpacity = 0.85,
  interactive = true,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mouseRef = useRef({ x: -1000, y: -1000, active: false });
  const animFrameRef = useRef<number | null>(null);

  const initGrid = useCallback(
    (width: number, height: number) => {
      const step = cellSize + spacing;
      const cols = Math.floor(width / step);
      const rows = Math.floor(height / step);

      const startX = (width - cols * step) / 2 + step / 2;
      const startY = (height - rows * step) / 2 + step / 2;

      // Offscreen canvas to sample text
      const offscreen = document.createElement("canvas");
      offscreen.width = Math.max(1, Math.floor(width));
      offscreen.height = Math.max(1, Math.floor(height));
      const offCtx = offscreen.getContext("2d", { willReadFrequently: true });

      const textMask = new Set<string>();

      if (offCtx && text) {
        offCtx.clearRect(0, 0, width, height);
        // Responsive font size based on screen width
        const fontSize = Math.min(width * 0.28, height * 0.45, 180);
        offCtx.font = `900 ${fontSize}px Inter, -apple-system, sans-serif`;
        offCtx.textAlign = "center";
        offCtx.textBaseline = "middle";
        offCtx.fillStyle = "#ffffff";
        offCtx.fillText(text, width / 2, height / 2);

        try {
          const imgData = offCtx.getImageData(0, 0, width, height);
          const data = imgData.data;

          for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
              const sampleX = Math.floor(startX + c * step);
              const sampleY = Math.floor(startY + r * step);

              if (sampleX >= 0 && sampleX < width && sampleY >= 0 && sampleY < height) {
                const idx = (sampleY * width + sampleX) * 4;
                const alpha = data[idx + 3];
                if (alpha > 70) {
                  textMask.add(`${c},${r}`);
                }
              }
            }
          }
        } catch {
          // Fallback if getImageData fails
        }
      }

      const newCells: Cell[] = [];

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const isText = textMask.has(`${c},${r}`);
          const bx = startX + c * step;
          const by = startY + r * step;

          // For aesthetic balance:
          // Keep text cells and a curated sparse field of ambient cells
          const isAmbient = (c + r) % 2 === 0;
          if (!isText && !isAmbient) continue;

          // Color selection
          let color: string;
          if (isText) {
            // Gradient through text colors
            const ratio = c / cols;
            const colorIdx = Math.min(
              Math.floor(ratio * colors.length),
              colors.length - 1
            );
            color = colors[colorIdx] || textColor;
          } else {
            color = (r + c) % 5 === 0 ? "#6366f1" : "#1e293b";
          }

          newCells.push({
            baseX: bx,
            baseY: by,
            x: bx + (Math.random() - 0.5) * 4,
            y: by + (Math.random() - 0.5) * 4,
            vx: 0,
            vy: 0,
            size: isText ? cellSize * 0.8 : cellSize * 0.45,
            isText,
            color,
            textAlpha: isText ? 0.95 : 0.22,
            phase: Math.random() * Math.PI * 2,
          });
        }
      }

      return newCells;
    },
    [cellSize, spacing, text, colors, textColor]
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Check reduced motion
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = container.clientWidth || 800;
    let height = container.clientHeight || 600;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    let cells = initGrid(width, height);

    const handleResize = () => {
      if (!container || !canvas) return;
      const newWidth = container.clientWidth;
      const newHeight = container.clientHeight;
      if (newWidth === width && newHeight === height) return;

      width = newWidth;
      height = newHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);
      cells = initGrid(width, height);
    };

    window.addEventListener("resize", handleResize);

    const updatePointerPos = (clientX: number, clientY: number) => {
      if (!interactive) return;
      const rect = canvas.getBoundingClientRect();
      mouseRef.current.x = clientX - rect.left;
      mouseRef.current.y = clientY - rect.top;
      mouseRef.current.active = true;
    };

    const handleMouseMove = (e: MouseEvent) => {
      updatePointerPos(e.clientX, e.clientY);
    };

    const handleMouseLeave = () => {
      mouseRef.current.x = -1000;
      mouseRef.current.y = -1000;
      mouseRef.current.active = false;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        updatePointerPos(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    const handleTouchEnd = () => {
      handleMouseLeave();
    };

    window.addEventListener("mousemove", handleMouseMove);
    canvas.addEventListener("mouseleave", handleMouseLeave);
    canvas.addEventListener("touchmove", handleTouchMove, { passive: true });
    canvas.addEventListener("touchend", handleTouchEnd);

    const render = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      if (backgroundColor !== "transparent") {
        ctx.fillStyle = backgroundColor;
        ctx.fillRect(0, 0, width, height);
      }

      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;
      const isMouseActive = mouseRef.current.active;
      const currentSpeed = prefersReducedMotion ? 0.05 : speed;

      for (let i = 0; i < cells.length; i++) {
        const cell = cells[i];

        // Flow field vector / harmonic wave motion
        const t = time * 0.001 * currentSpeed + cell.phase;
        const waveX = Math.sin(cell.baseY * 0.015 + t) * (cell.isText ? 5 : 8);
        const waveY = Math.cos(cell.baseX * 0.015 + t) * (cell.isText ? 5 : 8);

        let targetX = cell.baseX + waveX;
        let targetY = cell.baseY + waveY;

        // Interactive pointer repulsion
        if (isMouseActive && !prefersReducedMotion) {
          const dx = cell.x - mx;
          const dy = cell.y - my;
          const distSq = dx * dx + dy * dy;
          const radiusSq = pointerRadius * pointerRadius;

          if (distSq < radiusSq && distSq > 0.001) {
            const dist = Math.sqrt(distSq);
            const force = (1 - dist / pointerRadius) * (cell.isText ? 55 : 35);
            targetX += (dx / dist) * force;
            targetY += (dy / dist) * force;
          }
        }

        // Spring physics
        const spring = cell.isText ? 0.12 : 0.08;
        const damping = 0.84;

        cell.vx = (cell.vx + (targetX - cell.x) * spring) * damping;
        cell.vy = (cell.vy + (targetY - cell.y) * spring) * damping;

        cell.x += cell.vx;
        cell.y += cell.vy;

        // Render pixel shape
        ctx.save();
        ctx.globalAlpha = cell.textAlpha * particleOpacity;
        ctx.fillStyle = cell.color;

        const size = cell.size;
        const halfSize = size / 2;

        if (shape === "circle") {
          ctx.beginPath();
          ctx.arc(cell.x, cell.y, halfSize, 0, Math.PI * 2);
          ctx.fill();
        } else if (shape === "triangle") {
          ctx.beginPath();
          ctx.moveTo(cell.x, cell.y - halfSize);
          ctx.lineTo(cell.x - halfSize, cell.y + halfSize);
          ctx.lineTo(cell.x + halfSize, cell.y + halfSize);
          ctx.closePath();
          ctx.fill();
        } else if (shape === "cross") {
          const arm = size * 0.35;
          ctx.fillRect(cell.x - halfSize, cell.y - arm / 2, size, arm);
          ctx.fillRect(cell.x - arm / 2, cell.y - halfSize, arm, size);
        } else {
          // Default: square with subtle rounding
          ctx.fillRect(cell.x - halfSize, cell.y - halfSize, size, size);
        }

        ctx.restore();
      }

      animFrameRef.current = requestAnimationFrame(render);
    };

    animFrameRef.current = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      canvas.removeEventListener("mouseleave", handleMouseLeave);
      canvas.removeEventListener("touchmove", handleTouchMove);
      canvas.removeEventListener("touchend", handleTouchEnd);
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
      }
    };
  }, [
    shape,
    cellSize,
    pointerRadius,
    speed,
    backgroundColor,
    particleOpacity,
    interactive,
    initGrid,
  ]);

  return (
    <div
      ref={containerRef}
      className={cn("relative overflow-hidden w-full h-full", className)}
      aria-hidden="true"
    >
      <canvas
        ref={canvasRef}
        className="block w-full h-full pointer-events-auto"
      />
    </div>
  );
};

export default PixelFlowField;
