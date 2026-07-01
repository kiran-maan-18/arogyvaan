"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, Html } from "@react-three/drei";
import * as THREE from "three";
import type { Group } from "three";

interface TeaCanisterProps {
  name: string;
  tagline: string;
  accentColor: string;
  startX: number;
  endX: number;
  baseY: number;
  progressRef: React.MutableRefObject<{ value: number }>;
}

export function TeaCanister({
  name,
  tagline,
  accentColor,
  startX,
  endX,
  baseY,
  progressRef,
}: TeaCanisterProps) {
  const groupRef = useRef<Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    const p = progressRef.current.value;
    const targetX = THREE.MathUtils.lerp(startX, endX, p);
    groupRef.current.position.x = THREE.MathUtils.lerp(
      groupRef.current.position.x,
      targetX,
      0.08,
    );
    // Kept within a small arc (never past ±90°) so the front-facing Html
    // label never rotates edge-on and mirrors.
    groupRef.current.rotation.y =
      Math.sin(state.clock.elapsedTime * 0.25) * 0.18 + p * 0.5;
  });

  return (
    <group ref={groupRef} position={[startX, baseY, 0]}>
      <Float speed={1.3} rotationIntensity={0.25} floatIntensity={1.1}>
        <group>
          {/* body */}
          <mesh castShadow receiveShadow>
            <cylinderGeometry args={[0.56, 0.62, 1.7, 48]} />
            <meshStandardMaterial color="#182720" metalness={0.4} roughness={0.35} />
          </mesh>

          {/* lid */}
          <mesh position={[0, 0.98, 0]}>
            <cylinderGeometry args={[0.6, 0.56, 0.3, 48]} />
            <meshStandardMaterial color={accentColor} metalness={0.65} roughness={0.2} />
          </mesh>

          {/* rim */}
          <mesh position={[0, 0.83, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.58, 0.025, 16, 48]} />
            <meshStandardMaterial color={accentColor} metalness={0.85} roughness={0.15} />
          </mesh>

          {/* base ring */}
          <mesh position={[0, -0.85, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.62, 0.02, 16, 48]} />
            <meshStandardMaterial color={accentColor} metalness={0.7} roughness={0.25} />
          </mesh>

          {/* label plate */}
          <mesh position={[0, -0.05, 0.58]}>
            <planeGeometry args={[0.8, 0.95]} />
            <meshStandardMaterial color="#F7F2E8" roughness={0.65} />
          </mesh>

          <Html
            transform
            position={[0, -0.05, 0.585]}
            distanceFactor={2.6}
            style={{ pointerEvents: "none" }}
          >
            <div className="w-[130px] select-none text-center">
              <p
                className="font-heading text-[15px] leading-tight font-semibold"
                style={{ color: accentColor }}
              >
                {name}
              </p>
              <p className="mt-1 text-[7px] tracking-[0.15em] text-[#2B4D3A] uppercase">
                {tagline}
              </p>
            </div>
          </Html>
        </group>
      </Float>
    </group>
  );
}
