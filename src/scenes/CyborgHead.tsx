"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import * as THREE from "three";
import { useMobileDetect } from "@/hooks/useMobileDetect";

// Pure seeded pseudo-random generator to satisfy React 19 render purity rules
function getSeededRandom(seed: number) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

export default function CyborgHead() {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);

  const isMobile = useMobileDetect();

  // Memoized geometries – avoids re-creating on every render
  const icosaGeo = useMemo(() => new THREE.IcosahedronGeometry(0.9, 1), []);
  const shellGeo = useMemo(() => new THREE.SphereGeometry(1.2, 32, 32), []);
  const wireGeo = useMemo(() => new THREE.SphereGeometry(1.21, 16, 16), []);
  const ring1Geo = useMemo(() => new THREE.TorusGeometry(1.6, 0.02, 8, 64), []);
  const ring2Geo = useMemo(() => new THREE.TorusGeometry(1.9, 0.015, 8, 64), []);
  const eyeGeo = useMemo(() => new THREE.SphereGeometry(0.08, 12, 12), []);
  const plateGeo = useMemo(() => new THREE.BoxGeometry(0.5, 0.1, 0.2), []);
  const jawGeo = useMemo(() => new THREE.BoxGeometry(0.1, 0.3, 0.1), []);

  // Memoized materials – prevents GC pressure
  const coreMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: "#8A2BE2",
    wireframe: true,
    transparent: true,
    opacity: 0.4,
    emissive: new THREE.Color("#8A2BE2"),
    emissiveIntensity: 0.6,
  }), []);

  const shellMat = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: "#111",
    transparent: true,
    opacity: 0.15,
    roughness: 0.1,
    metalness: 0.9,
    clearcoat: 1,
    clearcoatRoughness: 0.1,
    transmission: 0.6,
    thickness: 1,
  }), []);

  const wireMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: "#00E5FF",
    wireframe: true,
    transparent: true,
    opacity: 0.25,
  }), []);

  const ring1Mat = useMemo(() => new THREE.MeshBasicMaterial({ color: "#00E5FF", transparent: true, opacity: 0.6 }), []);
  const ring2Mat = useMemo(() => new THREE.MeshBasicMaterial({ color: "#8A2BE2", transparent: true, opacity: 0.4 }), []);
  const eyeMat = useMemo(() => new THREE.MeshBasicMaterial({ color: "#00E5FF" }), []);
  const plateMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#00E5FF", transparent: true, opacity: 0.3, metalness: 0.8, roughness: 0.2 }), []);
  const jawMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#8A2BE2", transparent: true, opacity: 0.3 }), []);

  // Particle count scaled down on mobile for performance
  const particleCount = isMobile ? 150 : 400;
  const pointsPositions = useMemo(() => {
    const positions = new Float32Array(particleCount * 3);
    let seed = 1;
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (getSeededRandom(seed++) - 0.5) * 5;
      positions[i * 3 + 1] = (getSeededRandom(seed++) - 0.5) * 5;
      positions[i * 3 + 2] = (getSeededRandom(seed++) - 0.5) * 5;
    }
    return positions;
  }, [particleCount]);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    const mouseX = state.pointer.x;
    const mouseY = state.pointer.y;

    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(time * 1.5) * 0.12;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        mouseX * (isMobile ? 0.3 : 0.6),
        0.06
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -mouseY * (isMobile ? 0.2 : 0.4),
        0.06
      );
    }

    if (coreRef.current) {
      coreRef.current.rotation.y = time * 0.4;
      coreRef.current.rotation.x = time * 0.2;
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.y = time * 0.8;
      ring1Ref.current.rotation.z = time * 0.3;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.x = -time * 0.6;
      ring2Ref.current.rotation.y = -time * 0.4;
    }
  });

  return (
    <group>
      {/* Reduced lights on mobile for GPU performance */}
      <ambientLight intensity={0.15} />
      <pointLight position={[10, 10, 10]} intensity={isMobile ? 1.0 : 1.5} color="#00E5FF" />
      {!isMobile && <pointLight position={[-10, -10, -10]} intensity={0.8} color="#8A2BE2" />}
      <directionalLight position={[0, 5, 5]} intensity={isMobile ? 0.8 : 1.2} color="#ffffff" />

      <group ref={groupRef}>
        {/* Core brain wireframe */}
        <mesh ref={coreRef} geometry={icosaGeo} material={coreMat} />

        {/* Semi-transparent shell */}
        <mesh geometry={shellGeo} material={shellMat} />

        {/* Wireframe outline */}
        <mesh geometry={wireGeo} material={wireMat} />

        {/* Orbit rings – hidden on mobile for performance */}
        {!isMobile && (
          <>
            <mesh ref={ring1Ref} geometry={ring1Geo} material={ring1Mat} />
            <mesh ref={ring2Ref} geometry={ring2Geo} material={ring2Mat} />
          </>
        )}

        {/* Dual glowing eyes */}
        <group>
          {/* Left Eye */}
          <group position={[-0.35, 0.2, 1.05]}>
            <mesh geometry={eyeGeo} material={eyeMat} />
            <pointLight distance={1.5} intensity={4} color="#00E5FF" />
          </group>
          {/* Right Eye */}
          <group position={[0.35, 0.2, 1.05]}>
            <mesh geometry={eyeGeo} material={eyeMat} />
            <pointLight distance={1.5} intensity={4} color="#00E5FF" />
          </group>
        </group>

        {/* Cybernetic face plates */}
        <group>
          <mesh position={[0, 0.7, 0.8]} rotation={[0.4, 0, 0]} geometry={plateGeo} material={plateMat} />
          <mesh position={[-0.4, -0.6, 0.7]} rotation={[0, 0.2, -0.2]} geometry={jawGeo} material={jawMat} />
          <mesh position={[0.4, -0.6, 0.7]} rotation={[0, -0.2, 0.2]} geometry={jawGeo} material={jawMat} />
        </group>
      </group>

      {/* Floating data dust */}
      <Points positions={pointsPositions} stride={3}>
        <PointMaterial
          transparent
          color="#00E5FF"
          size={0.035}
          sizeAttenuation={true}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </Points>
    </group>
  );
}
