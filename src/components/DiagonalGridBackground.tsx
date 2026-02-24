import { useEffect, useRef, useState } from "react";

const DiagonalGridBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();
  const [mousePos, setMousePos] = useState({ x: -1000, y: -1000 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const colors = [
      "#7C3AED", // Purple
      "#06B6D4", // Cyan
      "#EC4899", // Pink
      "#10B981", // Emerald
      "#F59E0B", // Amber
      "#EF4444", // Red
      "#8B5CF6", // Violet
      "#14B8A6", // Teal
    ];

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = 600;
    };

    const drawGrid = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Draw interactive colored squares
      const squareSize = 60;
      const maxDistance = 120;
      
      for (let x = 0; x < canvas.width + squareSize; x += squareSize) {
        for (let y = 0; y < canvas.height + squareSize; y += squareSize) {
          const centerX = x + squareSize / 2;
          const centerY = y + squareSize / 2;
          
          const distance = Math.sqrt(
            Math.pow(mousePos.x - centerX, 2) + 
            Math.pow(mousePos.y - centerY, 2)
          );
          
          if (distance < maxDistance) {
            const opacity = Math.max(0, (maxDistance - distance) / maxDistance) * 0.7;
            const colorIndex = Math.floor((x + y) / squareSize) % colors.length;
            
            ctx.fillStyle = colors[colorIndex];
            ctx.globalAlpha = opacity;
            ctx.fillRect(x, y, squareSize, squareSize);
          }
        }
      }
      
      ctx.globalAlpha = 1;
      
      // Draw diagonal grid lines
      const gridSize = 40;
      const angle = Math.PI / 6; // 30 degree angle

      ctx.strokeStyle = "rgba(0, 0, 0, 0.15)";
      ctx.lineWidth = 1;

      // Diagonal lines going one direction
      for (let i = -canvas.height; i <= canvas.width + canvas.height; i += gridSize) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i + canvas.height * Math.tan(angle), canvas.height);
        ctx.stroke();
      }

      // Diagonal lines going the other direction
      for (let i = -canvas.height; i <= canvas.width + canvas.height; i += gridSize) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i - canvas.height * Math.tan(angle), canvas.height);
        ctx.stroke();
      }
    };

    const animate = () => {
      drawGrid();
      animationRef.current = requestAnimationFrame(animate);
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      setMousePos({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
    };

    const handleMouseLeave = () => {
      setMousePos({ x: -1000, y: -1000 });
    };

    resizeCanvas();
    canvas.addEventListener("mousemove", handleMouseMove);
    canvas.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("resize", resizeCanvas);

    // Start animation
    animate();

    return () => {
      canvas.removeEventListener("mousemove", handleMouseMove);
      canvas.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("resize", resizeCanvas);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [mousePos]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 z-5"
      style={{ background: "transparent" }}
    />
  );
};

export default DiagonalGridBackground;
