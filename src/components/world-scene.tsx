"use client";

import { Grid, RoundedBox } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  AdditiveBlending,
  BufferGeometry,
  CatmullRomCurve3,
  Float32BufferAttribute,
  Vector3,
  type Group,
  type Points as ThreePoints,
} from "three";

type StationKey = {
  pos: [number, number, number];
  look: [number, number, number];
};

const CAMERA_KEYS: StationKey[] = [
  { pos: [0, 0.9, 8], look: [0, 0.3, 0] },
  { pos: [-1.2, 1.3, -8.5], look: [-5, 0.6, -14] },
  { pos: [1.2, 1.7, -22.5], look: [5, 1.2, -28] },
  { pos: [0.6, 2.3, -36.5], look: [-4, 2.4, -42] },
  { pos: [0, 1.2, -47.5], look: [0, 0.9, -56] },
];

const posCurve = new CatmullRomCurve3(CAMERA_KEYS.map((k) => new Vector3(...k.pos)));
const lookCurve = new CatmullRomCurve3(CAMERA_KEYS.map((k) => new Vector3(...k.look)));

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return reduced;
}

function Monolith() {
  const group = useRef<Group>(null);
  const shards = useRef<Group>(null);
  const reduced = useReducedMotion();

  useFrame(({ clock }) => {
    if (!group.current || reduced) return;
    group.current.rotation.y = Math.sin(clock.elapsedTime * 0.22) * 0.35 - 0.2;
    group.current.position.y = Math.sin(clock.elapsedTime * 0.7) * 0.06;
    if (shards.current) shards.current.rotation.y = clock.elapsedTime * 0.14;
  });

  return (
    <group ref={group} position={[2.6, 0, -1.2]} rotation={[0.04, -0.2, 0]}>
      <RoundedBox args={[2.2, 4.1, 1.05]} radius={0.15} smoothness={5} castShadow receiveShadow>
        <meshStandardMaterial color="#aaa99f" metalness={0.94} roughness={0.2} />
      </RoundedBox>
      <mesh position={[0, 0.45, 0.56]} scale={[0.7, 0.025, 0.025]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#b7ff4a" emissive="#6c9d17" emissiveIntensity={0.9} />
      </mesh>
      <mesh position={[0, -0.65, 0.44]} scale={[0.34, 0.02, 0.02]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#b7ff4a" emissive="#6c9d17" emissiveIntensity={0.9} />
      </mesh>
      <mesh position={[0, 0, -0.44]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[1.15, 2.35]} />
        <meshStandardMaterial color="#444640" metalness={0.82} roughness={0.28} />
      </mesh>
      <group ref={shards}>
        {SHARDS.map(([x, y, z, s], i) => (
          <mesh key={i} position={[x, y, z]} rotation={[i * 0.9, i * 1.3, i * 0.4]} scale={s}>
            <tetrahedronGeometry args={[0.35, 0]} />
            <meshStandardMaterial color="#8f8e85" metalness={0.85} roughness={0.35} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

const SHARDS: Array<[number, number, number, number]> = [
  [2.4, 1.6, 0.6, 1],
  [-2.3, -1.1, 0.9, 0.7],
  [1.8, -1.9, -0.8, 0.5],
  [-1.9, 2.1, -0.6, 0.6],
  [2.8, 0.1, -1.2, 0.45],
];

function ResearchStation() {
  const orbit = useRef<Group>(null);
  const core = useRef<Group>(null);
  const reduced = useReducedMotion();

  useFrame(({ clock }) => {
    if (reduced) return;
    if (orbit.current) orbit.current.rotation.y = clock.elapsedTime * 0.25;
    if (core.current) {
      core.current.rotation.y = -clock.elapsedTime * 0.12;
      core.current.rotation.x = clock.elapsedTime * 0.06;
    }
  });

  return (
    <group position={[-5, 0.6, -14]}>
      <group ref={core}>
        <mesh>
          <icosahedronGeometry args={[1.7, 0]} />
          <meshBasicMaterial wireframe color="#b7ff4a" transparent opacity={0.6} />
        </mesh>
        <mesh scale={0.94}>
          <icosahedronGeometry args={[1.7, 0]} />
          <meshStandardMaterial color="#141612" metalness={0.6} roughness={0.5} />
        </mesh>
      </group>
      <group ref={orbit}>
        {ORBIT_NODES.map(([r, y, s, phase], i) => {
          const a = phase * Math.PI * 2;
          return (
            <mesh key={i} position={[Math.cos(a) * r, y, Math.sin(a) * r]} scale={s}>
              <octahedronGeometry args={[0.28, 0]} />
              <meshStandardMaterial
                color="#b7ff4a"
                emissive="#6c9d17"
                emissiveIntensity={0.8}
                metalness={0.4}
                roughness={0.3}
              />
            </mesh>
          );
        })}
        {[0, 1, 2].map((i) => (
          <mesh
            key={`w${i}`}
            position={[0, ORBIT_NODES[i][1], 0]}
            rotation={[Math.PI / 2.6, (i * Math.PI) / 3, 0]}
          >
            <torusGeometry args={[ORBIT_NODES[i][0], 0.012, 8, 72]} />
            <meshBasicMaterial color="#5d6b4a" transparent opacity={0.5} />
          </mesh>
        ))}
      </group>
      <pointLight color="#b7ff4a" intensity={14} distance={12} decay={2} />
    </group>
  );
}

const ORBIT_NODES: Array<[number, number, number, number]> = [
  [3.1, 0.5, 1, 0],
  [3.6, -0.4, 0.7, 0.33],
  [2.7, 1.1, 0.55, 0.66],
];

function WorkStation() {
  const stack = useRef<Group>(null);
  const reduced = useReducedMotion();

  useFrame(({ clock }) => {
    if (!stack.current || reduced) return;
    stack.current.rotation.y = clock.elapsedTime * 0.18;
  });

  return (
    <group position={[5, -1.6, -28]}>
      <group ref={stack}>
        {STACK.map((y, i) => (
          <RoundedBox key={i} args={[2.7, 0.34, 1.8]} radius={0.06} smoothness={4} position={[0, y, i % 2 === 0 ? 0 : 0.22]} castShadow receiveShadow>
            {i === STACK.length - 1 ? (
              <meshStandardMaterial color="#b7ff4a" emissive="#6c9d17" emissiveIntensity={0.55} metalness={0.5} roughness={0.3} />
            ) : (
              <meshStandardMaterial color="#b0aea4" metalness={0.9} roughness={0.24} />
            )}
          </RoundedBox>
        ))}
      </group>
      <pointLight color="#d9e6ff" intensity={18} distance={14} decay={2} position={[2, 6, 3]} />
    </group>
  );
}

const STACK = [0, 0.62, 1.24, 1.86, 2.48, 3.1];

function NotesStation() {
  const group = useRef<Group>(null);
  const reduced = useReducedMotion();

  useFrame(({ clock }) => {
    if (!group.current || reduced) return;
    group.current.rotation.y = clock.elapsedTime * 0.07;
    group.current.children.forEach((child, i) => {
      child.position.y = child.userData.baseY + Math.sin(clock.elapsedTime * 0.6 + i) * 0.35;
    });
  });

  return (
    <group position={[-4, 2.4, -42]}>
      <group ref={group}>
        {NOTE_SHARDS.map(([x, y, z, s], i) => (
          <mesh
            key={i}
            position={[x, y, z]}
            scale={s}
            userData={{ baseY: y }}
            rotation={[i, i * 0.7, 0]}
          >
            <tetrahedronGeometry args={[0.4, 0]} />
            <meshStandardMaterial
              color="#cfcdc5"
              emissive="#2e3a1c"
              emissiveIntensity={0.4}
              metalness={0.7}
              roughness={0.4}
            />
          </mesh>
        ))}
      </group>
      <pointLight color="#b7ff4a" intensity={12} distance={12} decay={2} />
    </group>
  );
}

const NOTE_SHARDS: Array<[number, number, number, number]> = [
  [0, 0, 0, 1],
  [1.8, 1.2, -0.5, 0.6],
  [-1.7, 0.8, 0.4, 0.5],
  [1.1, -1.1, 0.8, 0.45],
  [-1.2, -0.9, -0.7, 0.55],
  [0.4, 1.9, 0.2, 0.4],
];

function ContactStation() {
  const ringA = useRef<Group>(null);
  const ringB = useRef<Group>(null);
  const reduced = useReducedMotion();

  useFrame(({ clock }) => {
    if (reduced) return;
    if (ringA.current) {
      ringA.current.rotation.z = clock.elapsedTime * 0.3;
      ringA.current.rotation.x = 0.4 + Math.sin(clock.elapsedTime * 0.2) * 0.15;
    }
    if (ringB.current) {
      ringB.current.rotation.z = -clock.elapsedTime * 0.22;
      ringB.current.rotation.y = Math.PI / 2.4;
    }
  });

  return (
    <group position={[0, 0.9, -56]}>
      <group ref={ringA}>
        <mesh>
          <torusGeometry args={[2.1, 0.045, 16, 96]} />
          <meshStandardMaterial color="#b7ff4a" emissive="#6c9d17" emissiveIntensity={1} metalness={0.4} roughness={0.3} />
        </mesh>
      </group>
      <group ref={ringB}>
        <mesh>
          <torusGeometry args={[1.6, 0.03, 16, 96]} />
          <meshStandardMaterial color="#e9e7e2" emissive="#3a3d36" emissiveIntensity={0.6} metalness={0.8} roughness={0.25} />
        </mesh>
      </group>
      <mesh scale={0.32}>
        <icosahedronGeometry args={[1, 1]} />
        <meshStandardMaterial color="#b7ff4a" emissive="#8fca2e" emissiveIntensity={1.2} />
      </mesh>
      <pointLight color="#b7ff4a" intensity={22} distance={14} decay={2} />
    </group>
  );
}

function Dust() {
  const points = useRef<ThreePoints>(null);
  const reduced = useReducedMotion();

  const geometry = useMemo(() => {
    const count = 1100;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 34;
      positions[i * 3 + 1] = Math.random() * 9 - 2;
      positions[i * 3 + 2] = 12 - Math.random() * 78;
      const accent = Math.random() < 0.12;
      colors[i * 3] = accent ? 0.72 : 0.45;
      colors[i * 3 + 1] = accent ? 1 : 0.47;
      colors[i * 3 + 2] = accent ? 0.29 : 0.42;
    }
    const geo = new BufferGeometry();
    geo.setAttribute("position", new Float32BufferAttribute(positions, 3));
    geo.setAttribute("color", new Float32BufferAttribute(colors, 3));
    return geo;
  }, []);

  useFrame(({ clock }) => {
    if (!points.current || reduced) return;
    points.current.rotation.y = Math.sin(clock.elapsedTime * 0.03) * 0.04;
  });

  return (
    <points ref={points} geometry={geometry}>
      <pointsMaterial
        size={0.055}
        vertexColors
        transparent
        opacity={0.75}
        depthWrite={false}
        blending={AdditiveBlending}
        sizeAttenuation
      />
    </points>
  );
}

function CameraRig() {
  const { camera, pointer } = useThree();
  const eased = useRef(0);
  const target = useRef(0);
  const reduced = useReducedMotion();
  const pos = useMemo(() => new Vector3(), []);
  const look = useMemo(() => new Vector3(), []);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      target.current = max > 0 ? window.scrollY / max : 0;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useFrame(() => {
    eased.current += (target.current - eased.current) * (reduced ? 1 : 0.055);
    posCurve.getPoint(eased.current, pos);
    lookCurve.getPoint(eased.current, look);
    if (!reduced) {
      pos.x += pointer.x * 0.3;
      pos.y += pointer.y * 0.18;
    }
    camera.position.copy(pos);
    camera.lookAt(look);
  });

  return null;
}

export default function WorldScene() {
  return (
    <Canvas
      aria-label="Interactive 3D world: a monolith, a research constellation, a slab stack, drifting shards, and a beacon ring"
      camera={{ position: [0, 0.9, 8], fov: 42 }}
      dpr={[1, 1.5]}
      fallback={<div className="world-loading"><span className="mono">3D unavailable — static content follows</span></div>}
      frameloop="always"
      gl={{ antialias: true, powerPreference: "low-power" }}
      shadows
    >
      <color attach="background" args={["#0b0c0a"]} />
      <fog attach="fog" args={["#0b0c0a", 9, 40]} />
      <ambientLight intensity={0.5} />
      <directionalLight position={[4, 7, 6]} intensity={2.6} castShadow />
      <directionalLight position={[-5, -2, 2]} intensity={0.9} color="#d9e6ff" />
      <Grid
        position={[0, -2.7, 0]}
        infiniteGrid
        cellSize={0.9}
        cellThickness={0.6}
        cellColor="#23251f"
        sectionSize={4.5}
        sectionThickness={1.1}
        sectionColor="#3c4433"
        fadeDistance={42}
        fadeStrength={1.6}
      />
      <Monolith />
      <ResearchStation />
      <WorkStation />
      <NotesStation />
      <ContactStation />
      <Dust />
      <CameraRig />
    </Canvas>
  );
}
