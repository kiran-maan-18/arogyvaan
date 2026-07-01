"use client";

import { useMemo } from "react";
import * as THREE from "three";
import { Float } from "@react-three/drei";

function buildLeafGeometry() {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.bezierCurveTo(0.32, 0.42, 0.3, 1.05, 0, 1.5);
  shape.bezierCurveTo(-0.3, 1.05, -0.32, 0.42, 0, 0);
  return new THREE.ShapeGeometry(shape);
}

const LEAF_POSITIONS: Array<{
  pos: [number, number, number];
  scale: number;
  color: string;
  speed: number;
}> = [
  { pos: [-2.6, 1.3, -0.6], scale: 0.4, color: "#3D6B52", speed: 1.1 },
  { pos: [2.7, 0.7, -1.1], scale: 0.32, color: "#C9A84C", speed: 0.9 },
  { pos: [-2.1, -0.9, 0.3], scale: 0.36, color: "#C9A84C", speed: 1.3 },
  { pos: [2.3, -1.2, 0.1], scale: 0.3, color: "#3D6B52", speed: 1.0 },
  { pos: [0.3, 2.0, -1.6], scale: 0.28, color: "#3D6B52", speed: 1.2 },
  { pos: [-3.2, -0.1, -0.9], scale: 0.34, color: "#C9A84C", speed: 0.85 },
  { pos: [3.3, 1.5, -0.5], scale: 0.3, color: "#3D6B52", speed: 1.15 },
  { pos: [0.7, -1.8, 0.5], scale: 0.32, color: "#C9A84C", speed: 1.05 },
];

export function FloatingLeaves() {
  const geometry = useMemo(() => buildLeafGeometry(), []);

  return (
    <group>
      {LEAF_POSITIONS.map((leaf, i) => (
        <Float
          key={i}
          speed={leaf.speed}
          rotationIntensity={1.4}
          floatIntensity={1.8}
        >
          <mesh
            geometry={geometry}
            position={leaf.pos}
            scale={leaf.scale}
            rotation={[0.3, i, i * 0.6]}
          >
            <meshStandardMaterial
              color={leaf.color}
              side={THREE.DoubleSide}
              transparent
              opacity={0.75}
              roughness={0.6}
              metalness={0.1}
            />
          </mesh>
        </Float>
      ))}
    </group>
  );
}
