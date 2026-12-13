import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Billboard, RoundedBox } from '@react-three/drei';
import { useFrame, useThree } from '@react-three/fiber';
import { getCodeTexture, getLabelTexture } from './textures.js';

const BADGES = [
  { text: 'HTML5', accent: '#FF9E95', pos: [-2.75, 1.25, 0.7], size: 0.95 },
  { text: 'CSS3', accent: '#FF3B30', pos: [-2.55, -0.35, 1.35], size: 0.85 },
  { text: 'JavaScript', accent: '#FF9E95', pos: [2.7, 1.15, 0.75], size: 1.05 },
  { text: 'React', accent: '#FF3B30', pos: [2.45, -0.5, 1.4], size: 0.9 },
  { text: 'Node.js', accent: '#FF8A4C', pos: [-1.35, 2.15, -0.5], size: 0.95 },
  { text: 'Database', accent: '#FFC7A8', pos: [1.5, 2.05, -0.6], size: 0.95 },
];

// Narrow panels cannot hold the wide ring, so the labels move in close.
const NARROW_BADGES = [
  { text: 'HTML5', accent: '#FF9E95', pos: [-1.5, 1.5, 1.1], size: 0.8 },
  { text: 'JavaScript', accent: '#FF9E95', pos: [1.5, 1.5, 1.1], size: 0.85 },
  { text: 'CSS3', accent: '#FF3B30', pos: [-1.55, -1.35, 1.2], size: 0.75 },
  { text: 'React', accent: '#FF3B30', pos: [1.55, -1.35, 1.2], size: 0.8 },
];

function Laptop() {
  const screen = useMemo(() => getCodeTexture(), []);
  const lid = useRef(null);
  const glow = useRef(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const material = glow.current?.material;
    if (material) material.opacity = 0.28 + Math.sin(t * 1.4) * 0.05;
  });

  return (
    <group position={[0, -0.15, 0]} rotation={[0.12, -0.32, 0]}>
      {/* deck */}
      <RoundedBox args={[3.4, 0.1, 2.2]} radius={0.05} smoothness={4} position={[0, -0.62, 0]}>
        <meshStandardMaterial color="#1C1C1C" metalness={0.85} roughness={0.32} />
      </RoundedBox>

      {/* keyboard */}
      <mesh position={[0, -0.565, -0.08]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[2.9, 1.25]} />
        <meshStandardMaterial color="#101010" metalness={0.4} roughness={0.7} />
      </mesh>
      <mesh position={[0, -0.558, -0.08]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[2.55, 1.02]} />
        <meshBasicMaterial color="#2A2A2A" transparent opacity={0.55} />
      </mesh>

      {/* trackpad */}
      <mesh position={[0, -0.565, 0.72]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.95, 0.55]} />
        <meshStandardMaterial color="#141414" metalness={0.5} roughness={0.4} />
      </mesh>

      {/* hinge + lid */}
      <group ref={lid} position={[0, -0.57, -1.1]} rotation={[-0.28, 0, 0]}>
        <RoundedBox args={[3.4, 2.2, 0.09]} radius={0.06} smoothness={4} position={[0, 1.1, -0.02]}>
          <meshStandardMaterial color="#1F1F1F" metalness={0.8} roughness={0.35} />
        </RoundedBox>
        <mesh position={[0, 1.1, 0.045]}>
          <planeGeometry args={[3.12, 1.94]} />
          <meshBasicMaterial map={screen} toneMapped={false} />
        </mesh>
        {/* screen bloom */}
        <mesh ref={glow} position={[0, 1.1, -0.9]}>
          <planeGeometry args={[3.9, 2.6]} />
          <meshBasicMaterial color="#FF3B30" transparent opacity={0.3} blending={THREE.AdditiveBlending} depthWrite={false} />
        </mesh>
        <pointLight position={[0, 1.1, 0.9]} color="#FF8A4C" intensity={3.2} distance={5} decay={2} />
      </group>
    </group>
  );
}

function Badges({ quality, narrow }) {
  const list = narrow ? NARROW_BADGES : BADGES;
  return list.map((b, i) => (
    <FloatingBadge key={b.text} {...b} index={i} simplified={quality === 'low'} />
  ));
}

function FloatingBadge({ text, accent, pos, size, index, simplified }) {
  const tex = useMemo(() => getLabelTexture(text, accent), [text, accent]);
  const ref = useRef(null);
  const base = pos;

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime();
    const amp = simplified ? 0.03 : 0.09;
    ref.current.position.y = base[1] + Math.sin(t * 0.8 + index * 1.7) * amp;
    ref.current.position.x = base[0] + Math.cos(t * 0.5 + index) * amp * 0.6;
  });

  return (
    <Billboard ref={ref} position={base}>
      <mesh>
        <planeGeometry args={[size, size * 0.4]} />
        <meshBasicMaterial map={tex} transparent toneMapped={false} />
      </mesh>
    </Billboard>
  );
}

function WireGlobe({ simplified }) {
  const ref = useRef(null);
  useFrame((_, dt) => {
    if (ref.current) {
      ref.current.rotation.y += dt * 0.08;
      ref.current.rotation.x += dt * 0.015;
    }
  });
  return (
    <group ref={ref} position={[0, 0.15, -2.6]}>
      <mesh>
        <icosahedronGeometry args={[2.2, simplified ? 1 : 3]} />
        <meshBasicMaterial color="#FF3B30" wireframe transparent opacity={0.13} />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[2.15, 1]} />
        <meshBasicMaterial color="#FF3B30" wireframe transparent opacity={0.08} />
      </mesh>
    </group>
  );
}

/** Two thin rings that turn slowly behind the laptop. */
function Halo({ simplified }) {
  const ref = useRef(null);

  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.z += dt * 0.045;
  });

  const seg = simplified ? 64 : 140;

  return (
    <group ref={ref} position={[0, 0.25, -1.5]} rotation={[-1.18, 0, 0.12]}>
      <mesh>
        <torusGeometry args={[3.05, 0.008, 6, seg]} />
        <meshBasicMaterial color="#FF3B30" transparent opacity={0.42} />
      </mesh>
      <mesh rotation={[0, 0, Math.PI / 2.6]}>
        <torusGeometry args={[3.42, 0.006, 6, seg]} />
        <meshBasicMaterial color="#FF9E95" transparent opacity={0.22} />
      </mesh>
    </group>
  );
}

function Particles({ count = 220 }) {
  const points = useRef(null);
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 2.6 + Math.random() * 4;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = (r * Math.cos(phi)) / 2.2 + 0.1;
      arr[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta) * 0.7;
    }
    return arr;
  }, [count]);

  useFrame((_, dt) => {
    if (points.current) points.current.rotation.y += dt * 0.02;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#FF9E95" size={0.035} sizeAttenuation transparent opacity={0.65} depthWrite={false} />
    </points>
  );
}

/** Scene contents: laptop, globe, badges, particles. */
export default function Workspace({ quality = 'high', reduced = false }) {
  const group = useRef(null);
  const { size } = useThree();
  const narrow = size.width / Math.max(size.height, 1) < 1.25;

  useFrame((state) => {
    if (!group.current) return;
    const targetY = reduced ? 0.05 : state.pointer.x * 0.22;
    const targetX = reduced ? 0 : -state.pointer.y * 0.12;
    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, targetY, 0.04);
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, targetX, 0.04);
  });

  return (
    <group ref={group}>
      <ambientLight intensity={0.75} />
      <directionalLight position={[4, 6, 5]} intensity={1.5} color="#FFFFFF" />
      <pointLight position={[-4, 2, -3]} intensity={5} distance={9} decay={2} color="#FF9E95" />
      <pointLight position={[4, -1, 3]} intensity={3.5} distance={9} decay={2} color="#FF3B30" />

      <WireGlobe simplified={quality === 'low'} />
      <Halo simplified={quality === 'low'} />
      <Laptop />
      <Badges quality={quality} narrow={narrow} />
      {quality === 'high' && <Particles count={140} />}
      {quality === 'low' && <Particles count={40} />}
    </group>
  );
}
