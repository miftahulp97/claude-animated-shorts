import React from "react";
import * as THREE from "three";
import { ThreeCanvas } from "@remotion/three";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { useThree } from "@react-three/fiber";

export const AI_SHORT_FPS = 30;
export const AI_SHORT_DURATION = 60 * AI_SHORT_FPS;

type EpisodeProps = {
  title: string;
  subtitle: string;
};

const CameraMove: React.FC = () => {
  const frame = useCurrentFrame();
  const { camera } = useThree();
  const t = frame / AI_SHORT_FPS;
  camera.position.set(Math.sin(t * 0.18) * 0.65, 4.1 + Math.sin(t * 0.12) * 0.12, 11.5 - t * 0.025);
  camera.lookAt(0, 1.15, 0);
  return null;
};

const Tree: React.FC<{ x: number; z: number; scale?: number }> = ({ x, z, scale = 1 }) => (
  <group position={[x, 0, z]} scale={scale}>
    <mesh position={[0, 0.85, 0]} castShadow>
      <cylinderGeometry args={[0.12, 0.18, 1.7, 8]} />
      <meshStandardMaterial color="#805438" roughness={1} />
    </mesh>
    <mesh position={[0, 2.0, 0]} castShadow>
      <icosahedronGeometry args={[0.9, 1]} />
      <meshStandardMaterial color="#4e9565" flatShading roughness={1} />
    </mesh>
    <mesh position={[0.38, 2.35, 0.08]} castShadow>
      <icosahedronGeometry args={[0.58, 1]} />
      <meshStandardMaterial color="#6eae72" flatShading roughness={1} />
    </mesh>
  </group>
);

const House: React.FC<{ x: number; z: number; color: string }> = ({ x, z, color }) => (
  <group position={[x, 0, z]}>
    <mesh position={[0, 1.0, 0]} castShadow>
      <boxGeometry args={[2.0, 2.0, 1.8]} />
      <meshStandardMaterial color={color} roughness={0.95} />
    </mesh>
    <mesh position={[0, 2.25, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
      <coneGeometry args={[1.55, 1.0, 4]} />
      <meshStandardMaterial color="#874e43" flatShading roughness={1} />
    </mesh>
    <mesh position={[0.35, 0.7, 0.92]}>
      <boxGeometry args={[0.42, 0.8, 0.06]} />
      <meshStandardMaterial color="#493b36" />
    </mesh>
  </group>
);

const Character: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / AI_SHORT_FPS;
  const bob = Math.abs(Math.sin(t * 5.2)) * 0.13;
  const stride = Math.sin(t * 5.2) * 0.48;
  return (
    <group position={[Math.sin(t * 0.35) * 0.45, bob, 1.5]} rotation={[0, -0.12, 0]}>
      <mesh position={[0, 1.0, 0]} castShadow>
        <capsuleGeometry args={[0.34, 0.72, 5, 10]} />
        <meshStandardMaterial color="#e8a34b" flatShading roughness={1} />
      </mesh>
      <mesh position={[0, 1.85, 0.03]} castShadow>
        <sphereGeometry args={[0.36, 20, 16]} />
        <meshStandardMaterial color="#f0c69b" flatShading roughness={1} />
      </mesh>
      <mesh position={[-0.13, 1.91, 0.34]}>
        <sphereGeometry args={[0.035, 8, 8]} />
        <meshBasicMaterial color="#282a31" />
      </mesh>
      <mesh position={[0.13, 1.91, 0.34]}>
        <sphereGeometry args={[0.035, 8, 8]} />
        <meshBasicMaterial color="#282a31" />
      </mesh>
      <mesh position={[-0.43, 1.05, 0]} rotation={[0, 0, stride * 0.42]}>
        <capsuleGeometry args={[0.11, 0.55, 4, 8]} />
        <meshStandardMaterial color="#f0c69b" flatShading />
      </mesh>
      <mesh position={[0.43, 1.05, 0]} rotation={[0, 0, -stride * 0.42]}>
        <capsuleGeometry args={[0.11, 0.55, 4, 8]} />
        <meshStandardMaterial color="#f0c69b" flatShading />
      </mesh>
      <mesh position={[-0.18, 0.28, stride * 0.18]} rotation={[stride * 0.5, 0, 0]}>
        <capsuleGeometry args={[0.13, 0.42, 4, 8]} />
        <meshStandardMaterial color="#394d67" flatShading />
      </mesh>
      <mesh position={[0.18, 0.28, -stride * 0.18]} rotation={[-stride * 0.5, 0, 0]}>
        <capsuleGeometry args={[0.13, 0.42, 4, 8]} />
        <meshStandardMaterial color="#394d67" flatShading />
      </mesh>
    </group>
  );
};

const World: React.FC = () => {
  const { scene } = useThree();
  scene.background = new THREE.Color("#c8e0e7");
  return (
    <>
      <CameraMove />
      <ambientLight intensity={1.45} />
      <directionalLight position={[-5, 9, 6]} intensity={2.2} castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024} />
      <hemisphereLight args={["#e9f4ff", "#71845b", 0.75]} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.04, 0]} receiveShadow>
        <planeGeometry args={[80, 80]} />
        <meshStandardMaterial color="#91ad78" roughness={1} />
      </mesh>
      <mesh position={[0, 0.015, 0]} receiveShadow>
        <boxGeometry args={[3.3, 0.035, 35]} />
        <meshStandardMaterial color="#d6c39d" roughness={1} />
      </mesh>
      <House x={-4.5} z={-3.5} color="#e8bd91" />
      <House x={4.8} z={-5.5} color="#d79d83" />
      <House x={-6.0} z={3.0} color="#e1d5a9" />
      <Tree x={-3.2} z={-1.8} scale={1.2} />
      <Tree x={3.3} z={-2.8} scale={1.35} />
      <Tree x={-5.2} z={5.0} scale={1.4} />
      <Tree x={5.5} z={3.8} scale={1.1} />
      <Character />
    </>
  );
};

export const AIShort: React.FC<EpisodeProps> = ({ title, subtitle }) => {
  const frame = useCurrentFrame();
  const titleOpacity = interpolate(frame, [0, 15, 82, 108], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const titleY = interpolate(frame, [0, 24], [38, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ backgroundColor: "#c8e0e7" }}>
      <ThreeCanvas
        width={1440}
        height={2560}
        shadows
        camera={{ position: [0, 4.1, 11.5], fov: 35, near: 0.1, far: 100 }}
        gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
      >
        <World />
      </ThreeCanvas>
      <AbsoluteFill
        style={{
          justifyContent: "flex-start",
          padding: "190px 110px",
          color: "#26343a",
          fontFamily: "Arial, sans-serif",
          opacity: titleOpacity,
          transform: `translateY(${titleY}px)`,
          pointerEvents: "none",
        }}
      >
        <div style={{ fontSize: 82, lineHeight: 1.08, fontWeight: 800, maxWidth: 1120, textShadow: "0 3px 16px rgba(255,255,255,0.38)" }}>{title}</div>
        <div style={{ marginTop: 28, fontSize: 34, fontWeight: 600, letterSpacing: 2, color: "#4b6268" }}>{subtitle}</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};