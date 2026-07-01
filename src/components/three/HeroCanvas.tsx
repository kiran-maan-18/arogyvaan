"use client";

import { Canvas } from "@react-three/fiber";
import { TeaCanister } from "./TeaCanister";
import { FloatingLeaves } from "./FloatingLeaves";
import { SteamParticles } from "./SteamParticles";
import { products } from "@/lib/products";

interface HeroCanvasProps {
  progressRef: React.MutableRefObject<{ value: number }>;
}

const LAYOUT = [
  { startX: -0.6, endX: -2.4, baseY: 0.15 },
  { startX: 0, endX: 0, baseY: -0.1 },
  { startX: 0.6, endX: 2.4, baseY: 0.15 },
];

export function HeroCanvas({ progressRef }: HeroCanvasProps) {
  return (
    <Canvas
      shadows
      dpr={[1, 1.75]}
      camera={{ position: [0, 0.3, 6], fov: 42 }}
      gl={{ antialias: true, alpha: true }}
    >
      <color attach="background" args={["#0D121C"]} />
      <fog attach="fog" args={["#0D121C", 6, 13]} />

      <ambientLight intensity={0.55} />
      <directionalLight
        position={[3, 4, 5]}
        intensity={1.1}
        color="#F7F2E8"
        castShadow
      />
      <pointLight position={[-4, -2, 2]} intensity={0.4} color="#C9A84C" />
      <pointLight position={[0, 3, -2]} intensity={0.5} color="#8A6A20" />

      {products.map((product, i) => (
        <TeaCanister
          key={product.id}
          name={product.name}
          tagline={product.tagline}
          accentColor={product.accentColor}
          startX={LAYOUT[i].startX}
          endX={LAYOUT[i].endX}
          baseY={LAYOUT[i].baseY}
          progressRef={progressRef}
        />
      ))}

      <FloatingLeaves />
      <SteamParticles />
    </Canvas>
  );
}
