import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Environment, MeshDistortMaterial, OrbitControls } from "@react-three/drei";
import type { Mesh } from "three";
import { useMounted } from "@/hooks/useMounted";

function Knot() {
  const ref = useRef<Mesh>(null);
  useFrame((_, dt) => {
    if (!ref.current) return;
    ref.current.rotation.x += dt * 0.15;
    ref.current.rotation.y += dt * 0.2;
  });
  return (
    <Float speed={1.6} rotationIntensity={0.6} floatIntensity={1.2}>
      <mesh ref={ref}>
        <torusKnotGeometry args={[1.1, 0.32, 200, 32]} />
        <MeshDistortMaterial
          color="#B58863"
          roughness={0.25}
          metalness={0.85}
          distort={0.35}
          speed={1.4}
        />
      </mesh>
    </Float>
  );
}

function Cube({ position, color }: { position: [number, number, number]; color: string }) {
  const ref = useRef<Mesh>(null);
  useFrame((_, dt) => {
    if (!ref.current) return;
    ref.current.rotation.x += dt * 0.4;
    ref.current.rotation.y += dt * 0.3;
  });
  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={1.5}>
      <mesh ref={ref} position={position}>
        <boxGeometry args={[0.45, 0.45, 0.45]} />
        <meshStandardMaterial color={color} metalness={0.6} roughness={0.3} />
      </mesh>
    </Float>
  );
}

function Sphere({ position }: { position: [number, number, number] }) {
  return (
    <Float speed={1.4} rotationIntensity={0.4} floatIntensity={2}>
      <mesh position={position}>
        <icosahedronGeometry args={[0.3, 0]} />
        <meshStandardMaterial color="#D3C3B9" metalness={0.4} roughness={0.4} wireframe />
      </mesh>
    </Float>
  );
}

export function HeroScene() {
  const mounted = useMounted();
  if (!mounted) return null;
  return (
    <Canvas
      dpr={[1, 1.6]}
      camera={{ position: [0, 0, 5], fov: 50 }}
      gl={{ antialias: true, alpha: true }}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 5, 5]} intensity={1.2} color="#D3C3B9" />
        <pointLight position={[-4, -2, -2]} intensity={1.5} color="#10232A" />
        <pointLight position={[3, 3, 2]} intensity={1.2} color="#B58863" />
        <Knot />
        <Cube position={[2.2, 1.2, -1]} color="#3D4D55" />
        <Cube position={[-2.4, -1, -0.5]} color="#B58863" />
        <Sphere position={[2.6, -1.4, 0.5]} />
        <Sphere position={[-2.2, 1.6, -0.8]} />
        <Environment preset="night" />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.4}
          rotateSpeed={0.4}
        />
      </Suspense>
    </Canvas>
  );
}
