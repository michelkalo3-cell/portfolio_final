import * as React from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";

const RED = "#C8102E";
const CHERRY = "#d4423e";
const GREEN = "#046A38";
const HOLLY = "#1E792C";
const GOLD = "#F1B434";
/** Bleu givré : reste visible sur le fond blanc neige du hero. */
const FROST = "#7FA3C8";

type TreeProps = { reducedMotion: boolean };

type Ornament = {
  position: [number, number, number];
  color: string;
  scale: number;
};

const ORNAMENTS: Ornament[] = [
  { y: -0.5, radius: 0.86, count: 9 },
  { y: 0.08, radius: 0.68, count: 7 },
  { y: 0.66, radius: 0.46, count: 5 },
].flatMap((layer, layerIndex) =>
  Array.from({ length: layer.count }, (_, i) => {
    const angle = (i / layer.count) * Math.PI * 2 + layerIndex * 0.45;
    return {
      position: [
        Math.cos(angle) * layer.radius,
        layer.y + Math.sin(i * 2.3) * 0.06,
        Math.sin(angle) * layer.radius,
      ] as [number, number, number],
      color: [RED, GOLD, FROST, CHERRY][(i + layerIndex) % 4],
      scale: 0.075 + ((i + layerIndex) % 3) * 0.012,
    };
  })
);

/**
 * Anime l'entrée du sapin puis s'arrête : le main thread redevient silencieux,
 * ce qui évite un TBT élevé sur les appareils sans GPU.
 */
function IntroAnimation({ duration = 2400, fps = 20 }: { duration?: number; fps?: number }) {
  const invalidate = useThree((state) => state.invalidate);
  React.useEffect(() => {
    const start = performance.now();
    const id = window.setInterval(() => {
      if (performance.now() - start >= duration) {
        window.clearInterval(id);
        invalidate();
        return;
      }
      invalidate();
    }, 1000 / fps);
    return () => window.clearInterval(id);
  }, [invalidate, duration, fps]);
  return null;
}

function StarShape() {
  const shape = React.useMemo(() => {
    const s = new THREE.Shape();
    for (let i = 0; i < 10; i++) {
      const radius = i % 2 === 0 ? 0.26 : 0.11;
      const angle = (i * Math.PI) / 5 - Math.PI / 2;
      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle) * radius;
      if (i === 0) s.moveTo(x, y);
      else s.lineTo(x, y);
    }
    s.closePath();
    return s;
  }, []);

  return (
    <group position={[0, 1.5, 0]}>
      <mesh>
        <shapeGeometry args={[shape]} />
        <meshBasicMaterial color={GOLD} side={THREE.DoubleSide} toneMapped={false} />
      </mesh>
    </group>
  );
}

function Garland() {
  const curve = React.useMemo(() => {
    const points: THREE.Vector3[] = [];
    for (let i = 0; i <= 60; i++) {
      const t = i / 60;
      const angle = t * Math.PI * 7;
      const radius = 0.9 - t * 0.5;
      points.push(new THREE.Vector3(Math.cos(angle) * radius, 1.05 - t * 1.85, Math.sin(angle) * radius));
    }
    return new THREE.CatmullRomCurve3(points);
  }, []);

  const bulbPositions = React.useMemo(
    () =>
      Array.from({ length: 16 }, (_, i) => {
        const p = curve.getPoint((i + 0.5) / 16);
        return {
          position: [p.x, p.y, p.z] as [number, number, number],
          color: [RED, GOLD, HOLLY, FROST][i % 4],
        };
      }),
    [curve]
  );

  return (
    <group>
      <mesh>
        <tubeGeometry args={[curve, 90, 0.016, 6, false]} />
        <meshBasicMaterial color={GOLD} />
      </mesh>
      <group>
        {bulbPositions.map((bulb, i) => (
          <mesh key={i} position={bulb.position}>
            <sphereGeometry args={[0.045, 8, 8]} />
            <meshBasicMaterial color={bulb.color} transparent opacity={0.9} toneMapped={false} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

function Tree({ reducedMotion }: TreeProps) {
  const group = React.useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (reducedMotion || !group.current) return;
    group.current.rotation.y += delta * 0.14;
    group.current.position.y = Math.sin(state.clock.elapsedTime * 1.1) * 0.035;
  });

  return (
    <group ref={group}>
      <mesh position={[0, -1.02, 0]}>
        <cylinderGeometry args={[0.11, 0.14, 0.4, 10]} />
        <meshLambertMaterial color="#7A4A21" />
      </mesh>

      <mesh position={[0, -0.42, 0]}>
        <coneGeometry args={[1.02, 1.18, 24]} />
        <meshLambertMaterial color={GREEN} />
      </mesh>
      <mesh position={[0, 0.18, 0]}>
        <coneGeometry args={[0.8, 1.1, 24]} />
        <meshLambertMaterial color={HOLLY} />
      </mesh>
      <mesh position={[0, 0.76, 0]}>
        <coneGeometry args={[0.55, 1.05, 24]} />
        <meshLambertMaterial color={GREEN} />
      </mesh>

      <Garland />

      {ORNAMENTS.map((ornament, i) => (
        <mesh key={i} position={ornament.position} scale={ornament.scale}>
          <sphereGeometry args={[1, 8, 8]} />
          <meshLambertMaterial color={ornament.color} />
        </mesh>
      ))}

      <StarShape />
    </group>
  );
}

/** Sapin de Noël 3D décoratif, chargé en lazy après le premier rendu du hero. */
export default function ChristmasTreeScene({ className }: { className?: string }) {
  const [reducedMotion, setReducedMotion] = React.useState(false);

  React.useEffect(() => {
    setReducedMotion(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false);
  }, []);

  return (
    <div className={className} aria-hidden>
      <Canvas
        dpr={1}
        camera={{ position: [0, 0.2, 5.2], fov: 42 }}
        gl={{ antialias: false, alpha: true, powerPreference: "low-power" }}
        frameloop="demand"
        style={{ pointerEvents: "none" }}
      >
        <ambientLight intensity={1.15} />
        <directionalLight position={[3.5, 5, 4]} intensity={1.7} />
        <pointLight position={[0, 1.5, 1.4]} color={GOLD} intensity={12} distance={6} />

        <Tree reducedMotion={reducedMotion} />

        {/* Ombre portée simulée : évite une passe de shadow map coûteuse */}
        <mesh rotation-x={-Math.PI / 2} position={[0, -1.27, 0]}>
          <circleGeometry args={[1.25, 24]} />
          <meshBasicMaterial color="#041E42" transparent opacity={0.11} depthWrite={false} />
        </mesh>

        {!reducedMotion && <IntroAnimation duration={2400} fps={20} />}
      </Canvas>
    </div>
  );
}
