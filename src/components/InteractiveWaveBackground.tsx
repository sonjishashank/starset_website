import React, { useEffect, useRef, useState } from 'react';

interface WaveBackgroundProps {
  amount?: number;
  speed?: number;
  amplitude?: number;
  hoverForce?: number;
  seed?: number;
  resolution?: number;
  stroke?: string;
  background?: string;
  className?: string;
}

const InteractiveWaveBackground: React.FC<WaveBackgroundProps> = ({
  amount = 0.85,
  speed = 1,
  amplitude = 0.5,
  hoverForce = 1.2,
  seed = 0.5,
  resolution = 0.5,
  stroke = '#F5F1E6',
  background = '#000000',
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();
  const mouseRef = useRef({ x: 0, y: 0 });
  const smoothMouseRef = useRef({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let time = 0;
    const waves: Array<{
      x: number;
      offset: number;
      amplitude: number;
      frequency: number;
      speed: number;
    }> = [];

    // Initialize vertical waves - will be recalculated in resizeCanvas
    const waveCount = 50; // Initial count, will be updated
    const spacing = 25;
    
    for (let i = 0; i < waveCount; i++) {
      waves.push({
        x: i * spacing - 50, // Start from negative to cover left edge
        offset: (seed + i * 0.2) * Math.PI * 2,
        amplitude: amplitude * (20 + Math.random() * 15),
        frequency: 0.004 + Math.random() * 0.006,
        speed: speed * (0.2 + Math.random() * 0.3),
      });
    }

    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      
      // Recalculate waves to cover full width
      waves.length = 0; // Clear existing waves
      const waveCount = Math.ceil(canvas.width / 25) + 5; // Ensure full coverage with extra waves
      
      for (let i = 0; i < waveCount; i++) {
        waves.push({
          x: i * 25 - 50, // Start from negative to cover left edge
          offset: (seed + i * 0.2) * Math.PI * 2,
          amplitude: amplitude * (20 + Math.random() * 15),
          frequency: 0.004 + Math.random() * 0.006,
          speed: speed * (0.2 + Math.random() * 0.3),
        });
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    };

    const handleMouseEnter = () => {
      setIsHovering(true);
    };
    
    const handleMouseLeave = () => {
      setIsHovering(false);
    };

    const animate = () => {
      ctx.fillStyle = background;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.strokeStyle = stroke;
      ctx.lineWidth = 1;
      ctx.globalAlpha = 0.4; // Slightly more visible for better interaction feedback

      // Smooth mouse tracking with interpolation
      const smoothingFactor = 0.15; // Higher value = more responsive, lower = smoother
      smoothMouseRef.current.x += (mouseRef.current.x - smoothMouseRef.current.x) * smoothingFactor;
      smoothMouseRef.current.y += (mouseRef.current.y - smoothMouseRef.current.y) * smoothingFactor;

      const mouseInfluence = isHovering ? 1.2 : 0.8; // Stronger when hovering

      waves.forEach((wave, index) => {
        ctx.beginPath();
        
        for (let y = -10; y < canvas.height + 10; y += Math.max(2, resolution * 10)) { // Slightly denser for smoother curves
          // Base wave calculation for vertical lines
          let x = wave.x + 
            Math.sin(y * wave.frequency + time * wave.speed + wave.offset) * wave.amplitude;

          // Enhanced mouse interaction with multiple influence zones
          const mouseDistance = Math.sqrt(
            Math.pow(x - smoothMouseRef.current.x, 2) + 
            Math.pow(y - smoothMouseRef.current.y, 2)
          );
          
          // Primary interaction zone
          const primaryRadius = 120;
          if (mouseDistance < primaryRadius) {
            const influence = (1 - mouseDistance / primaryRadius) * mouseInfluence * hoverForce;
            const angle = Math.atan2(y - smoothMouseRef.current.y, x - smoothMouseRef.current.x);
            
            // Enhanced displacement with easing
            const easedInfluence = influence * influence; // Quadratic easing for more dramatic effect
            x += Math.cos(angle) * easedInfluence * 80; // Increased displacement
          }
          
          // Secondary ripple effect for nearby waves
          const secondaryRadius = 200;
          if (mouseDistance < secondaryRadius && mouseDistance >= primaryRadius) {
            const influence = (1 - mouseDistance / secondaryRadius) * mouseInfluence * hoverForce * 0.3;
            const angle = Math.atan2(y - smoothMouseRef.current.y, x - smoothMouseRef.current.x);
            x += Math.cos(angle) * influence * 40; // Subtle secondary effect
          }

          // Add slight randomness for more organic feel
          if (mouseDistance < primaryRadius) {
            x += (Math.random() - 0.5) * 2 * (1 - mouseDistance / primaryRadius);
          }

          if (y === -10) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        
        ctx.stroke();
      });

      time += 0.008; // Slightly faster base animation for more liveliness
      animationRef.current = requestAnimationFrame(animate);
    };

    // Setup
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseenter', handleMouseEnter);
    canvas.addEventListener('mouseleave', handleMouseLeave);
    
    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseenter', handleMouseEnter);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [amount, speed, amplitude, hoverForce, seed, resolution, stroke, background]);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 w-full h-full ${className}`}
      style={{ 
        background,
        width: '100%',
        height: '100%',
        top: 0,
        left: 0,
        position: 'absolute'
      }}
    />
  );
};

export default InteractiveWaveBackground;