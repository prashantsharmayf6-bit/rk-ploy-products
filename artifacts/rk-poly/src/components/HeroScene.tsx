import { useRef, useState, useEffect, Component, type ReactNode } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles, OrbitControls } from "@react-three/drei";
import * as THREE from "three";

function isWebGLAvailable(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

class WebGLErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: ReactNode; fallback: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function RotatingComponents() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.1;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.1;
    }
  });

  const metallic = { metalness: 0.9, roughness: 0.2 };

  return (
    <group ref={groupRef}>
      <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
        <mesh position={[0, 1, 0]}>
          <torusKnotGeometry args={[1, 0.3, 128, 32]} />
          <meshStandardMaterial {...metallic} color="#0ea5e9" />
        </mesh>
      </Float>
      <Float speed={1.5} rotationIntensity={1} floatIntensity={2}>
        <mesh position={[-3, 0, -2]}>
          <icosahedronGeometry args={[0.8, 0]} />
          <meshStandardMaterial {...metallic} color="#6b7280" />
        </mesh>
      </Float>
      <Float speed={2.5} rotationIntensity={1.5} floatIntensity={1.5}>
        <mesh position={[3, 2, -1]}>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial {...metallic} color="#94a3b8" />
        </mesh>
      </Float>
      <Float speed={1.8} rotationIntensity={0.8} floatIntensity={1.2}>
        <mesh position={[2, -1, 2]}>
          <cylinderGeometry args={[0.5, 0.5, 2, 32]} />
          <meshStandardMaterial {...metallic} color="#475569" />
        </mesh>
      </Float>
      <Float speed={3} rotationIntensity={2} floatIntensity={0.8}>
        <mesh position={[-2, 2.5, 1]}>
          <octahedronGeometry args={[0.6, 0]} />
          <meshStandardMaterial {...metallic} color="#0284c7" />
        </mesh>
      </Float>
    </group>
  );
}

function CSSFallback() {
  return (
    <div className="absolute inset-0 z-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_#0c1929_0%,_#030508_70%)]" />
      <div className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `
            linear-gradient(rgba(14,165,233,0.15) 1px, transparent 1px),
            linear-gradient(90deg, rgba(14,165,233,0.15) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />
      {[...Array(6)].map((_, i) => (
        <div
          key={i}
          className="absolute rounded-full opacity-20 blur-xl"
          style={{
            width: `${80 + i * 40}px`,
            height: `${80 + i * 40}px`,
            background: i % 2 === 0 ? "#0ea5e9" : "#1e3a5f",
            left: `${10 + i * 15}%`,
            top: `${20 + (i % 3) * 20}%`,
            animation: `float-${i} ${4 + i}s ease-in-out infinite alternate`,
          }}
        />
      ))}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#030508] to-transparent" />
    </div>
  );
}

export default function HeroScene() {
  const [webglSupported, setWebglSupported] = useState<boolean | null>(null);

  useEffect(() => {
    setWebglSupported(isWebGLAvailable());
  }, []);

  if (webglSupported === null) return null;

  if (!webglSupported) return <CSSFallback />;

  return (
    <WebGLErrorBoundary fallback={<CSSFallback />}>
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 2, 8], fov: 45 }}>
          <color attach="background" args={["#030508"]} />
          <fog attach="fog" args={["#030508", 5, 20]} />
          <ambientLight intensity={0.5} />
          <pointLight position={[5, 5, 5]} intensity={2} color="#0ea5e9" />
          <pointLight position={[-5, -5, -5]} intensity={1.5} color="#fbbf24" />
          <spotLight position={[0, 10, 0]} intensity={2} color="#ffffff" angle={0.5} penumbra={1} />
          <RotatingComponents />
          <Sparkles count={200} scale={12} size={2} speed={0.4} opacity={0.5} color="#0ea5e9" />
          <mesh position={[0, -2.5, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[50, 50]} />
            <meshStandardMaterial color="#111111" metalness={0.5} roughness={0.8} />
          </mesh>
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            autoRotate
            autoRotateSpeed={0.5}
            maxPolarAngle={Math.PI / 2}
          />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
