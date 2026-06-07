"use client";

import { useRef, useMemo, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import * as THREE from "three";
import { useMobileDetect } from "@/hooks/useMobileDetect";

// Pure seeded pseudo-random generator to satisfy React 19 render purity rules
function getSeededRandom(seed: number) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

export default function AICoreScene() {
  const coreRef = useRef<THREE.Group>(null);
  const sphereRef = useRef<THREE.Mesh>(null);
  const ringXRef = useRef<THREE.Mesh>(null);
  const ringYRef = useRef<THREE.Mesh>(null);
  const ringZRef = useRef<THREE.Mesh>(null);

  const [hovered, setHovered] = useState(false);
  const isMobile = useMobileDetect();

  // Memoized geometries
  const dodecGeo = useMemo(() => new THREE.DodecahedronGeometry(0.85, 2), []);
  const innerGeo = useMemo(() => new THREE.SphereGeometry(0.55, 32, 32), []);
  const ringXGeo = useMemo(() => new THREE.TorusGeometry(1.3, 0.03, 8, 64), []);
  const ringYGeo = useMemo(() => new THREE.TorusGeometry(1.5, 0.02, 8, 64), []);
  const ringZGeo = useMemo(() => new THREE.TorusGeometry(1.7, 0.015, 8, 64), []);

  // Memoized materials
  const sphereMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: "#00E5FF",
    wireframe: true,
    transparent: true,
    opacity: 0.35,
    emissive: new THREE.Color("#00E5FF"),
    emissiveIntensity: 0.8,
  }), []);

  const innerMat = useMemo(() => new THREE.MeshBasicMaterial({
    color: "#8A2BE2",
    transparent: true,
    opacity: 0.65,
  }), []);

  const ringXMat = useMemo(() => new THREE.MeshBasicMaterial({ color: "#00E5FF", transparent: true, opacity: 0.7 }), []);
  const ringYMat = useMemo(() => new THREE.MeshBasicMaterial({ color: "#8A2BE2", transparent: true, opacity: 0.5 }), []);
  const ringZMat = useMemo(() => new THREE.MeshBasicMaterial({ color: "#00E5FF", transparent: true, opacity: 0.4 }), []);

  // Particle count reduced on mobile
  const particleCount = isMobile ? 100 : 300;
  const [particlePositions] = useMemo(() => {
    const count = particleCount;
    const positions = new Float32Array(count * 3);
    let seed = 1;
    for (let i = 0; i < count; i++) {
      const u = getSeededRandom(seed++);
      const v = getSeededRandom(seed++);
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = 1.3 + getSeededRandom(seed++) * 1.5;
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    return [positions];
  }, [particleCount]);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    const mouseX = state.pointer.x;
    const mouseY = state.pointer.y;

    const baseSpeed = hovered ? 2.5 : 1.0;
    const targetScale = hovered ? 1.25 : 1.0;

    if (sphereRef.current) {
      sphereRef.current.rotation.y = time * 0.3 * baseSpeed;
      sphereRef.current.rotation.z = time * 0.15;
      const currScale = sphereRef.current.scale.x;
      const nextScale = THREE.MathUtils.lerp(currScale, targetScale, 0.08);
      sphereRef.current.scale.setScalar(nextScale);
    }

    if (ringXRef.current) {
      ringXRef.current.rotation.x = time * 0.6 * baseSpeed;
      ringXRef.current.rotation.y = time * 0.2;
    }
    if (ringYRef.current) {
      ringYRef.current.rotation.y = -time * 0.8 * baseSpeed;
      ringYRef.current.rotation.z = time * 0.3;
    }
    if (ringZRef.current) {
      ringZRef.current.rotation.z = time * 1.1 * baseSpeed;
      ringZRef.current.rotation.x = -time * 0.4;
    }

    if (coreRef.current) {
      coreRef.current.rotation.y = THREE.MathUtils.lerp(
        coreRef.current.rotation.y,
        mouseX * 0.4,
        0.05
      );
      coreRef.current.rotation.x = THREE.MathUtils.lerp(
        coreRef.current.rotation.x,
        -mouseY * 0.4,
        0.05
      );
    }
  });

  return (
    <group
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      {/* Reduced lights on mobile */}
      <ambientLight intensity={0.2} />
      <pointLight position={[5, 5, 5]} intensity={isMobile ? 1.5 : 2.5} color="#00E5FF" />
      {!isMobile && <pointLight position={[-5, -5, -5]} intensity={1.5} color="#8A2BE2" />}
      <directionalLight position={[0, 10, 0]} intensity={isMobile ? 0.6 : 1.0} color="#ffffff" />

      <group ref={coreRef}>
        {/* Core glowing wireframe orb */}
        <mesh ref={sphereRef} geometry={dodecGeo} material={sphereMat} />

        {/* Inner glow orb */}
        <mesh geometry={innerGeo} material={innerMat}>
          <pointLight distance={3} intensity={8} color="#8A2BE2" />
        </mesh>

        {/* Orbit rings – hidden on mobile for perf */}
        {!isMobile && (
          <>
            <mesh ref={ringXRef} rotation={[Math.PI / 2, 0, 0]} geometry={ringXGeo} material={ringXMat} />
            <mesh ref={ringYRef} rotation={[0, Math.PI / 2, 0]} geometry={ringYGeo} material={ringYMat} />
            <mesh ref={ringZRef} rotation={[Math.PI / 4, Math.PI / 4, 0]} geometry={ringZGeo} material={ringZMat} />
          </>
        )}
      </group>

      {/* Floating sparkles */}
      <Points positions={particlePositions} stride={3}>
        <PointMaterial
          transparent
          color="#00E5FF"
          size={0.04}
          sizeAttenuation={true}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </Points>
    </group>
  );
}
