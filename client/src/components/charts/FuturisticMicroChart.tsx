import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface FuturisticMicroChartProps {
  data: number[];
  width?: number;
  height?: number;
  showTooltip?: boolean;
  animate?: boolean;
}

/**
 * Futuristic TradingView/Zerodha-style Micro Chart
 * Features:
 * - Neon glow effect (green uptrend, red downtrend)
 * - Gradient fill
 * - Smooth bezier curves
 * - Last price pulse effect
 * - Live tick animation
 * - Subtle vertical scanner bars
 * - Hover tooltip with price + time
 * - Auto trend detection
 * - High performance canvas rendering
 */
export function FuturisticMicroChart({
  data,
  width = 200,
  height = 60,
  showTooltip = true,
  animate = true,
}: FuturisticMicroChartProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [hoveredPoint, setHoveredPoint] = useState<{
    x: number;
    y: number;
    value: number;
    index: number;
  } | null>(null);
  const [isAnimating, setIsAnimating] = useState(animate);
  const animationProgress = useRef(0);
  const animationFrameId = useRef<number>();

  // Determine trend (green = up, red = down)
  const firstValue = data[0] || 0;
  const lastValue = data[data.length - 1] || 0;
  const isUptrend = lastValue >= firstValue;
  const trendColor = isUptrend ? "#10b981" : "#ef4444"; // emerald-500 : red-500
  const glowColor = isUptrend ? "rgba(16, 185, 129, 0.6)" : "rgba(239, 68, 68, 0.6)";

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || data.length < 2) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Set canvas size for retina displays
    const dpr = window.devicePixelRatio || 1;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.scale(dpr, dpr);

    const drawChart = (progress: number = 1) => {
      // Clear canvas
      ctx.clearRect(0, 0, width, height);

      // Calculate min/max for scaling
      const min = Math.min(...data);
      const max = Math.max(...data);
      const range = max - min || 1;
      const padding = 4;

      // Scale data points
      const points = data.map((value, index) => ({
        x: (index / (data.length - 1)) * width,
        y: height - padding - ((value - min) / range) * (height - padding * 2),
      }));

      // Clip to animation progress
      const visiblePoints = points.slice(0, Math.floor(points.length * progress));
      if (visiblePoints.length < 2) return;

      // Create smooth bezier path
      const createSmoothPath = (pts: typeof points) => {
        ctx.beginPath();
        ctx.moveTo(pts[0].x, pts[0].y);

        for (let i = 0; i < pts.length - 1; i++) {
          const current = pts[i];
          const next = pts[i + 1];
          const controlX = (current.x + next.x) / 2;

          ctx.bezierCurveTo(
            controlX,
            current.y,
            controlX,
            next.y,
            next.x,
            next.y
          );
        }
      };

      // Draw gradient fill
      const gradient = ctx.createLinearGradient(0, 0, 0, height);
      gradient.addColorStop(0, isUptrend ? "rgba(16, 185, 129, 0.2)" : "rgba(239, 68, 68, 0.2)");
      gradient.addColorStop(1, "rgba(0, 0, 0, 0)");

      createSmoothPath(visiblePoints);
      ctx.lineTo(visiblePoints[visiblePoints.length - 1].x, height);
      ctx.lineTo(visiblePoints[0].x, height);
      ctx.closePath();
      ctx.fillStyle = gradient;
      ctx.fill();

      // Draw neon glow line
      ctx.shadowBlur = 8;
      ctx.shadowColor = glowColor;
      ctx.strokeStyle = trendColor;
      ctx.lineWidth = 2;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      createSmoothPath(visiblePoints);
      ctx.stroke();

      // Reset shadow
      ctx.shadowBlur = 0;

      // Draw last price pulse effect
      if (progress === 1 && visiblePoints.length > 0) {
        const lastPoint = visiblePoints[visiblePoints.length - 1];

        // Outer pulse
        const pulseRadius = 4 + Math.sin(Date.now() / 300) * 1.5;
        const pulseGradient = ctx.createRadialGradient(
          lastPoint.x,
          lastPoint.y,
          0,
          lastPoint.x,
          lastPoint.y,
          pulseRadius
        );
        pulseGradient.addColorStop(0, trendColor);
        pulseGradient.addColorStop(1, "rgba(0, 0, 0, 0)");

        ctx.fillStyle = pulseGradient;
        ctx.beginPath();
        ctx.arc(lastPoint.x, lastPoint.y, pulseRadius, 0, Math.PI * 2);
        ctx.fill();

        // Inner dot
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(lastPoint.x, lastPoint.y, 2, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = trendColor;
        ctx.lineWidth = 2;
        ctx.stroke();
      }

      // Draw subtle scanner bars (animated)
      const scannerX = (Date.now() / 20) % (width + 50) - 50;
      const scannerGradient = ctx.createLinearGradient(scannerX - 25, 0, scannerX + 25, 0);
      scannerGradient.addColorStop(0, "rgba(255, 255, 255, 0)");
      scannerGradient.addColorStop(0.5, "rgba(255, 255, 255, 0.05)");
      scannerGradient.addColorStop(1, "rgba(255, 255, 255, 0)");

      ctx.fillStyle = scannerGradient;
      ctx.fillRect(scannerX - 25, 0, 50, height);
    };

    // Animation loop
    if (isAnimating && animate) {
      const animateChart = () => {
        animationProgress.current += 0.02;
        if (animationProgress.current >= 1) {
          animationProgress.current = 1;
          setIsAnimating(false);
        }
        drawChart(animationProgress.current);
        if (animationProgress.current < 1) {
          animationFrameId.current = requestAnimationFrame(animateChart);
        }
      };
      animateChart();
    } else {
      drawChart(1);
    }

    // Live tick animation (pulse effect update)
    const tickInterval = setInterval(() => {
      if (!isAnimating) {
        drawChart(1);
      }
    }, 100);

    return () => {
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
      clearInterval(tickInterval);
    };
  }, [data, width, height, isUptrend, trendColor, glowColor, animate, isAnimating]);

  // Handle mouse move for tooltip
  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!showTooltip || data.length < 2) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Find closest data point
    const index = Math.round((x / width) * (data.length - 1));
    const clampedIndex = Math.max(0, Math.min(data.length - 1, index));

    const min = Math.min(...data);
    const max = Math.max(...data);
    const range = max - min || 1;
    const padding = 4;

    const pointY = height - padding - ((data[clampedIndex] - min) / range) * (height - padding * 2);
    const pointX = (clampedIndex / (data.length - 1)) * width;

    setHoveredPoint({
      x: pointX,
      y: pointY,
      value: data[clampedIndex],
      index: clampedIndex,
    });
  };

  const handleMouseLeave = () => {
    setHoveredPoint(null);
  };

  return (
    <div ref={containerRef} className="relative inline-block">
      <canvas
        ref={canvasRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="cursor-crosshair"
      />

      {/* Tooltip */}
      <AnimatePresence>
        {showTooltip && hoveredPoint && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 10 }}
            transition={{ duration: 0.15 }}
            className="absolute pointer-events-none z-10"
            style={{
              left: hoveredPoint.x,
              top: hoveredPoint.y - 40,
              transform: "translateX(-50%)",
            }}
          >
            <div className="bg-neutral-900/95 backdrop-blur-sm text-white px-3 py-1.5 rounded-lg shadow-lg border border-neutral-700">
              <div className="flex items-center gap-2">
                <span className={`text-xs font-bold ${isUptrend ? 'text-emerald-400' : 'text-red-400'}`}>
                  ₹{hoveredPoint.value.toFixed(2)}
                </span>
                <span className="text-xs text-neutral-400">
                  {hoveredPoint.index}h ago
                </span>
              </div>
            </div>
            {/* Tooltip arrow */}
            <div
              className="absolute left-1/2 -translate-x-1/2 -bottom-1 w-2 h-2 bg-neutral-900/95 rotate-45 border-r border-b border-neutral-700"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Live indicator */}
      {animate && !isAnimating && (
        <div className="absolute top-1 right-1 flex items-center gap-1">
          <div className={`w-1.5 h-1.5 rounded-full animate-pulse ${isUptrend ? 'bg-emerald-400' : 'bg-red-400'}`} />
          <span className="text-[10px] font-semibold text-neutral-600 uppercase tracking-wider">
            Live
          </span>
        </div>
      )}
    </div>
  );
}

/**
 * Compact version for product cards
 */
export function CompactFuturisticChart({ data }: { data: number[] }) {
  return (
    <FuturisticMicroChart
      data={data}
      width={160}
      height={40}
      showTooltip={false}
      animate={false}
    />
  );
}

/**
 * Large version for product detail pages
 */
export function LargeFuturisticChart({ data }: { data: number[] }) {
  return (
    <FuturisticMicroChart
      data={data}
      width={400}
      height={120}
      showTooltip={true}
      animate={true}
    />
  );
}
