import {
  useRef,
  useState,
  useCallback,
  useEffect,
  startTransition,
  ReactNode,
} from "react";

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function clamp(v: number, min: number, max: number) {
  return Math.max(min, Math.min(max, v));
}

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  maxTiltX?: number;
  maxTiltY?: number;
  perspective?: number;
  easing?: number;
  style?: React.CSSProperties;
}

export default function TiltCard({
  children,
  className = "",
  maxTiltX = 14,
  maxTiltY = 18,
  perspective = 800,
  easing = 0.18,
  style,
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [target, setTarget] = useState({ x: 0, y: 0 });
  const [isHover, setIsHover] = useState(false);
  const animationRef = useRef<number | null>(null);

  // Animation loop for inertia
  useEffect(() => {
    let running = true;

    function animate() {
      setTilt((prev) => {
        const t = easing; // Easing factor for inertia
        return {
          x: lerp(prev.x, target.x, t),
          y: lerp(prev.y, target.y, t),
        };
      });

      if (running) animationRef.current = requestAnimationFrame(animate);
    }

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      running = false;
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [target.x, target.y, easing]);

  // Mouse move handler
  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (!ref.current) return;

      const rect = ref.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const px = clamp((x / rect.width) * 2 - 1, -1, 1);
      const py = clamp((y / rect.height) * 2 - 1, -1, 1);

      startTransition(() =>
        setTarget({ x: py * maxTiltX, y: px * maxTiltY })
      );
    },
    [maxTiltX, maxTiltY]
  );

  // Mouse leave handler
  const handleMouseLeave = useCallback(() => {
    setIsHover(false);
    startTransition(() => setTarget({ x: 0, y: 0 }));
  }, []);

  // Mouse enter handler
  const handleMouseEnter = useCallback(() => {
    setIsHover(true);
  }, []);

  const transform = `perspective(${perspective}px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`;

  return (
    <div
      ref={ref}
      className={className}
      style={{
        transform,
        willChange: "transform",
        cursor: "pointer",
        transition: "box-shadow 0.2s cubic-bezier(.4,.2,.2,1)",
        ...style,
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={handleMouseEnter}
    >
      {children}
    </div>
  );
}