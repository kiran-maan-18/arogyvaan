"use client";

import { Sparkles } from "@react-three/drei";

export function SteamParticles() {
  return (
    <>
      <Sparkles
        count={70}
        scale={[5, 3.2, 2.5]}
        size={2.2}
        speed={0.25}
        opacity={0.45}
        color="#F7F2E8"
        position={[0, 1.6, 0]}
      />
      <Sparkles
        count={40}
        scale={[6, 2, 3]}
        size={1.4}
        speed={0.15}
        opacity={0.3}
        color="#C9A84C"
        position={[0, -0.4, -1]}
      />
    </>
  );
}
