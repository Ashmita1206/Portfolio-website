import * as THREE from "three";
import { Canvas, useFrame, extend } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { useEffect, useRef, useState } from "react";
import { useTheme } from "@/components/layout/ThemeContext";

extend({ ThreeLine: THREE.Line });

interface NeuralTopologyProps {
  className?: string;
}

export default function NeuralTopology({ className = "" }: NeuralTopologyProps) {
  const [isMobileOrReducedMotion, setIsMobileOrReducedMotion] = useState(false);
  const canvasRef = useRef<HTMLDivElement>(null);
  const intersectionObserverRef = useRef<IntersectionObserver | null>(null);
  const frameCounterRef = useRef(0);
  const isVisibleRef = useRef(true);
  const mouseRef = useRef({ x: 0, y: 0 });
  const startTimeRef = useRef(typeof performance !== "undefined" ? performance.now() : Date.now());
  const pointsRef = useRef<THREE.Points | null>(null);
  const linesRef = useRef<THREE.Line | null>(null);

  // Check for mobile or reduced motion preference
  useEffect(() => {
    const checkConditions = () => {
      const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
        navigator.userAgent
      );
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      setIsMobileOrReducedMotion(isMobile || prefersReducedMotion);
    };

    checkConditions();

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const listener = (event: MediaQueryListEvent) => {
      setIsMobileOrReducedMotion(
        /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
          navigator.userAgent
        ) || event.matches
      );
    };

    mediaQuery.addEventListener("change", listener);
    return () => mediaQuery.removeEventListener("change", listener);
  }, []);

  // Set up intersection observer to pause render loop when out of viewport
  useEffect(() => {
    if (isMobileOrReducedMotion || !canvasRef.current) return;

    intersectionObserverRef.current = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isVisibleRef.current = entry.isIntersecting;
      },
      {
        threshold: 0.1,
      }
    );

    intersectionObserverRef.current.observe(canvasRef.current);

    return () => {
      if (intersectionObserverRef.current) {
        intersectionObserverRef.current.disconnect();
      }
    };
  }, [isMobileOrReducedMotion]);

  // Initialize mouse tracking (moved here to have access to canvasRef)
  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      const rect = canvasRef.current?.getBoundingClientRect();
      if (!rect) return;

      mouseRef.current.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      mouseRef.current.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  let currentTheme = "dark";
  try {
    const themeContext = useTheme();
    currentTheme = themeContext.theme;
  } catch {
    currentTheme = "dark";
  }

  // Fallback static background for mobile/reduced motion
  if (isMobileOrReducedMotion) {
    return (
      <div
        className={`fixed inset-0 z-[-1] ${className}`}
        style={{
          background: currentTheme === "dark" ? `
            radial-gradient(circle at 20% 30%, #1E1716 0%, transparent 45%),
            radial-gradient(circle at 80% 70%, #2A2120 0%, transparent 45%),
            #120E0D
          ` : `
            radial-gradient(circle at 20% 30%, #FFFFFF 0%, transparent 45%),
            radial-gradient(circle at 80% 70%, #FBF6F7 0%, transparent 45%),
            #FCFBF9
          `,
          backgroundAttachment: "fixed",
        }}
      >
        {/* Subtle floating Dusty Rose & Crema Marfil particles for mobile */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-[#C98CA2]/25 rounded-full animate-[drift_15s_linear_infinite]" />
          <div className="absolute top-3/4 left-3/4 w-1.5 h-1.5 bg-[#F5EBE6]/20 rounded-full animate-[drift_20s_linear_infinite_reverse]" />
          <div className="absolute top-1/2 left-1/4 w-1 h-1 bg-[#C98CA2]/20 rounded-full animate-[drift_10s_linear_infinite]" />
          <style jsx>{`
            @keyframes drift {
              0% { transform: translate(0, 0) rotate(0deg); }
              33% { transform: translate(20px, -10px) rotate(120deg); }
              66% { transform: translate(-10px, 20px) rotate(240deg); }
              100% { transform: translate(0, 0) rotate(360deg); }
            }
          `}</style>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={canvasRef}
      className={`fixed inset-0 z-[-1] ${className}`}
      aria-hidden="true"
    >
      <Canvas
        gl={{ antialias: true, alpha: true, preserveDrawingBuffer: true }}
        camera={{ position: [0, 0, 5], fov: 60 }}
        style={{ position: "fixed", inset: 0 }}
        frameloop={isVisibleRef.current ? "always" : "never"}
      >
        {/* Lights */}
        <ambientLight intensity={0.3} />
        <directionalLight position={[5, 5, 5]} intensity={0.2} />

        {/* Neural Topology Point Cloud */}
        <NeuralPoints
          pointsRef={pointsRef}
          mouseRef={mouseRef}
          startTimeRef={startTimeRef}
          theme={currentTheme}
        />

        {/* Connection Lines */}
        <NeuralLinks
          linesRef={linesRef}
          pointsRef={pointsRef}
          theme={currentTheme}
        />

        {/* Controls (disabled for performance, but kept for potential debugging) */}
        {/* <OrbitControls enabled={false} /> */}
      </Canvas>
    </div>
  );
}

// Point cloud with wave/drift animation
function NeuralPoints({
  pointsRef,
  mouseRef,
  startTimeRef,
  theme = "dark",
}: {
  pointsRef: React.RefObject<THREE.Points | null>;
  mouseRef: React.RefObject<{ x: number; y: number }>;
  startTimeRef: React.RefObject<number>;
  theme?: string;
}) {
  // Initialize mouse tracking is now in the outer function

  useFrame((state, delta) => {
    if (!pointsRef.current || !pointsRef.current.geometry) return;

    const positionAttribute = pointsRef.current.geometry.attributes?.position;
    if (!positionAttribute || !positionAttribute.array) return;

    const currentTime = typeof performance !== "undefined" ? performance.now() : Date.now();
    const elapsedTime = (currentTime - (startTimeRef.current ?? currentTime)) * 0.001;
    const mouseX = mouseRef.current?.x ?? 0;
    const mouseY = mouseRef.current?.y ?? 0;
    const positions = positionAttribute.array as Float32Array;
    const particleCount = positions.length / 3;

    // Apply gentle wave/drift animation and mouse repulsion
    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;

      // Base position with drift
      const offset = i * 0.1;
      positions[i3] =
        Math.sin(elapsedTime * 0.1 + offset) * 0.5 +
        Math.cos(elapsedTime * 0.15 + offset) * 0.3 +
        (mouseX * 0.5); // Mouse influence

      positions[i3 + 1] =
        Math.cos(elapsedTime * 0.08 + offset) * 0.4 +
        Math.sin(elapsedTime * 0.12 + offset) * 0.3 +
        (mouseY * 0.5); // Mouse influence

      positions[i3 + 2] =
        Math.sin(elapsedTime * 0.06 + offset) * 0.3;
    }

    positionAttribute.needsUpdate = true;
  });

  return (
    <points
      ref={pointsRef}
      position={[0, 0, 0]}
      rotation={[0, 0, 0]}
    >
      <bufferGeometry>
        {/* Generate points - performance budget: 800 points */}
        <FloatTypeAttrib
          attribute="position"
          count={800 * 3}
          array={(() => {
            const positions = new Float32Array(800 * 3);
            for (let i = 0; i < 800; i++) {
              const i3 = i * 3;

              // Distribute points in a sphere-like formation with some clustering
              const radius = 2 + Math.random() * 1.5;
              const theta = Math.acos(2 * Math.random() - 1);
              const phi = Math.random() * Math.PI * 2;

              positions[i3] = radius * Math.sin(theta) * Math.cos(phi);
              positions[i3 + 1] = radius * Math.sin(theta) * Math.sin(phi);
              positions[i3 + 2] = radius * Math.cos(theta);
            }
            return positions;
          })()}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.02}
        sizeAttenuation
        color={new THREE.Color(theme === "dark" ? "#C98CA2" : "#B85B78")}
        opacity={theme === "dark" ? 0.78 : 0.72}
        transparent
        depthWrite={false}
      />
    </points>
  );
}

// Connection lines between nearby points
function NeuralLinks({
  linesRef,
  pointsRef,
  theme = "dark",
}: {
  linesRef: React.RefObject<THREE.Line | null>;
  pointsRef: React.RefObject<THREE.Points | null>;
  theme?: string;
}) {
  useFrame(() => {
    if (!linesRef.current || !pointsRef.current) return;

    // Update line positions based on point proximity
  });

  return (
    <threeLine
      ref={linesRef}
      position={[0, 0, 0]}
    >
      <bufferGeometry>
        {/* Generate connections - simplified static version for performance */}
        <FloatTypeAttrib
          attribute="position"
          count={1200 * 3}
          array={(() => {
            const positions = new Float32Array(1200 * 3);
            let index = 0;

            // Create some connections between nearby points
            for (let i = 0; i < 150; i++) {
              const point1Idx = Math.floor(Math.random() * 800);
              const point2Idx = Math.floor(Math.random() * 800);

              // Point 1
              const radius1 = 2 + Math.random() * 1.5;
              const theta1 = Math.acos(2 * Math.random() - 1);
              const phi1 = Math.random() * Math.PI * 2;

              positions[index++] = radius1 * Math.sin(theta1) * Math.cos(phi1);
              positions[index++] = radius1 * Math.sin(theta1) * Math.sin(phi1);
              positions[index++] = radius1 * Math.cos(theta1);

              // Point 2
              const radius2 = 2 + Math.random() * 1.5;
              const theta2 = Math.acos(2 * Math.random() - 1);
              const phi2 = Math.random() * Math.PI * 2;

              positions[index++] = radius2 * Math.sin(theta2) * Math.cos(phi2);
              positions[index++] = radius2 * Math.sin(theta2) * Math.sin(phi2);
              positions[index++] = radius2 * Math.cos(theta2);
            }
            return positions;
          })()}
      />
      </bufferGeometry>
      <lineBasicMaterial
        color={new THREE.Color(theme === "dark" ? "#C98CA2" : "#B85B78")}
        opacity={theme === "dark" ? 0.18 : 0.28}
        transparent
        linewidth={1}
      />
    </threeLine>
  );
}

// Helper attribute for buffer geometry
function FloatTypeAttrib(props: {
  attribute: string;
  count: number;
  array: Float32Array;
}) {
  return (
    <bufferAttribute
      {...props}
      args={[props.array, 3, false]}
      usage={THREE.DynamicDrawUsage}
    />
  );
}

