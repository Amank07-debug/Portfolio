import { Outlines, Text } from '@react-three/drei';
import { useFrame, useThree, type ThreeElements } from '@react-three/fiber';
import { useEffect, useLayoutEffect, useMemo, useRef, type ReactNode } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import type { Project } from '../data/content';
import { INK, toonGradient } from './materials';

export const SPACING = 40;

function Toon({ color, outline = 0.03, children, ...props }: { color: string; outline?: number } & ThreeElements['mesh']) {
  return (
    <mesh castShadow receiveShadow {...props}>
      {children}
      <meshToonMaterial color={color} gradientMap={toonGradient()} />
      {outline > 0 && <Outlines thickness={outline} color={INK} />}
    </mesh>
  );
}

/** TerraVision: a tiny city whose blocks are tinted like a heat/AQI map. */
function CityDiorama() {
  const ref = useRef<THREE.InstancedMesh>(null);
  const cells = useMemo(() => {
    const out: { x: number; z: number; h: number; heat: number }[] = [];
    for (let i = -4; i <= 4; i++)
      for (let j = -4; j <= 4; j++) {
        if (i === 0 || j === 1) continue;
        const r = Math.abs(Math.sin(i * 12.9 + j * 78.2) * 437.5) % 1;
        out.push({ x: i * 0.9, z: j * 0.9, h: 0.3 + r * 2.2 * Math.exp(-(i * i + j * j) / 18), heat: r });
      }
    return out;
  }, []);
  useLayoutEffect(() => {
    const m = new THREE.Matrix4();
    const ramp = ['#3fae5a', '#f5b700', '#ff6b35', '#e23744'].map((c) => new THREE.Color(c));
    cells.forEach((c, i) => {
      m.compose(new THREE.Vector3(c.x, c.h / 2, c.z), new THREE.Quaternion(), new THREE.Vector3(0.7, c.h, 0.7));
      ref.current!.setMatrixAt(i, m);
      ref.current!.setColorAt(i, ramp[Math.min(3, Math.floor(c.heat * 4))]);
    });
    ref.current!.instanceMatrix.needsUpdate = true;
    if (ref.current!.instanceColor) ref.current!.instanceColor.needsUpdate = true;
  }, [cells]);
  return (
    <group>
      <Toon color="#22263a" position={[0, -0.1, 0]} outline={0.04}>
        <cylinderGeometry args={[5.4, 5.6, 0.2, 40]} />
      </Toon>
      <instancedMesh ref={ref} args={[undefined, undefined, cells.length]} castShadow>
        <boxGeometry />
        <meshToonMaterial gradientMap={toonGradient()} />
        <Outlines thickness={0.03} color={INK} />
      </instancedMesh>
      <Ring y={3.2} color="#ff6b35" r={2.4} />
    </group>
  );
}

/** Akhada: a map tile with location pins around a dumbbell. */
function MapDiorama() {
  const pins = [[-2.6, -1.4], [2.2, -2.2], [1.6, 2.4], [-1.8, 2.6], [3.2, 0.6]];
  return (
    <group>
      <Toon color="#e9dcc2" position={[0, -0.1, 0]} outline={0.04}>
        <boxGeometry args={[9, 0.2, 9]} />
      </Toon>
      {[-3, -1, 1, 3].map((v) => (
        <group key={v}>
          <mesh position={[v, 0.01, 0]} rotation-x={-Math.PI / 2}><planeGeometry args={[0.18, 9]} /><meshBasicMaterial color="#b9a57f" /></mesh>
          <mesh position={[0, 0.01, v]} rotation-x={-Math.PI / 2}><planeGeometry args={[9, 0.18]} /><meshBasicMaterial color="#b9a57f" /></mesh>
        </group>
      ))}
      {pins.map(([x, z], i) => (
        <Bob key={i} offset={i}>
          <group position={[x, 0, z]}>
            <Toon color="#e23744" position={[0, 0.9, 0]}><sphereGeometry args={[0.32, 14, 10]} /></Toon>
            <Toon color="#e23744" position={[0, 0.45, 0]} rotation={[Math.PI, 0, 0]}><coneGeometry args={[0.22, 0.6, 12]} /></Toon>
          </group>
        </Bob>
      ))}
      <group position={[0, 0.5, 0]} rotation={[0, 0.5, 0]}>
        <Toon color="#1d2238" rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.12, 0.12, 2.4, 12]} /></Toon>
        {[-1, 1].map((s) => (
          <Toon key={s} color="#0b0d1a" position={[s * 1.05, 0, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.5, 0.5, 0.35, 18]} /></Toon>
        ))}
      </group>
    </group>
  );
}

/** NavDrishti: a smart cane sending pulses out from its tip. */
function SignalDiorama() {
  return (
    <group>
      <Toon color="#22263a" position={[0, -0.1, 0]} outline={0.04}>
        <cylinderGeometry args={[5.4, 5.6, 0.2, 40]} />
      </Toon>
      <group rotation={[0, 0, 0.18]}>
        <Toon color="#f4efe6" position={[0, 2, 0]}><cylinderGeometry args={[0.07, 0.07, 4, 10]} /></Toon>
        <Toon color="#e23744" position={[0, 0.25, 0]}><cylinderGeometry args={[0.075, 0.075, 0.5, 10]} /></Toon>
        <Toon color="#0b0d1a" position={[0.3, 4.05, 0]} rotation={[0, 0, Math.PI / 2]}><capsuleGeometry args={[0.1, 0.5, 4, 8]} /></Toon>
        <Toon color="#2f7bff" position={[0, 3.3, 0.08]}><boxGeometry args={[0.22, 0.4, 0.12]} /></Toon>
      </group>
      <Pulses />
    </group>
  );
}

function UnknownDiorama({ hue }: { hue: string }) {
  return (
    <group>
      <Toon color="#22263a" position={[0, -0.1, 0]} outline={0.04}>
        <cylinderGeometry args={[4.5, 4.7, 0.2, 40]} />
      </Toon>
      <Bob offset={0}>
        <mesh position={[0, 2, 0]}>
          <boxGeometry args={[2.4, 2.4, 2.4]} />
          <meshBasicMaterial color={hue} wireframe />
        </mesh>
        <Text position={[0, 2, 0]} fontSize={1.6} color={hue} anchorX="center" anchorY="middle">?</Text>
      </Bob>
    </group>
  );
}

function Bob({ children, offset }: { children: ReactNode; offset: number }) {
  const g = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (g.current) g.current.position.y = Math.sin(clock.elapsedTime * 2 + offset) * 0.12;
  });
  return <group ref={g}>{children}</group>;
}

function Ring({ y, color, r }: { y: number; color: string; r: number }) {
  const g = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (g.current) g.current.rotation.z = clock.elapsedTime * 0.5;
  });
  return (
    <mesh ref={g} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
      <torusGeometry args={[r, 0.04, 6, 48, Math.PI * 1.6]} />
      <meshBasicMaterial color={color} toneMapped={false} />
    </mesh>
  );
}

function Pulses() {
  const rings = useRef<THREE.Mesh[]>([]);
  useFrame(({ clock }) => {
    rings.current.forEach((m, i) => {
      if (!m) return;
      const t = (clock.elapsedTime * 0.6 + i / 3) % 1;
      m.scale.setScalar(0.3 + t * 4.5);
      (m.material as THREE.MeshBasicMaterial).opacity = 1 - t;
    });
  });
  return (
    <>
      {[0, 1, 2].map((i) => (
        <mesh key={i} ref={(m) => { if (m) rings.current[i] = m; }} position={[0, 0.05, 0]} rotation-x={-Math.PI / 2}>
          <ringGeometry args={[0.92, 1, 48]} />
          <meshBasicMaterial color="#2f7bff" transparent toneMapped={false} />
        </mesh>
      ))}
    </>
  );
}

function Spin({ children }: { children: ReactNode }) {
  const g = useRef<THREE.Group>(null);
  useFrame((_, d) => {
    if (g.current) g.current.rotation.y += d * 0.15;
  });
  return <group ref={g}>{children}</group>;
}

/** Swings the camera between dioramas: rise, travel, settle. */
function Director({ index }: { index: number }) {
  const camera = useThree((s) => s.camera);
  const look = useRef(new THREE.Vector3(0, 1.4, 0));
  useEffect(() => {
    const x = index * SPACING;
    const tl = gsap.timeline();
    tl.to(camera.position, { x: x + 9, y: 11, z: 12, duration: 0.7, ease: 'power2.in' })
      .to(look.current, { x, duration: 1.4, ease: 'power3.inOut' }, 0)
      .to(camera.position, { x: x + 8.5, y: 7, z: 12.5, duration: 0.9, ease: 'power3.out' });
    return () => {
      tl.kill();
    };
  }, [index, camera]);
  useFrame(() => camera.lookAt(look.current));
  return null;
}

export function Dioramas({ projects, index }: { projects: Project[]; index: number }) {
  return (
    <>
      <color attach="background" args={['#0b0d1a']} />
      <hemisphereLight args={['#8fa4ff', '#2a1a2e', 1.1]} />
      <directionalLight position={[6, 10, 4]} intensity={2.4} color="#ffd2b0" castShadow />
      {projects.map((p, i) => (
        <group key={p.id} position={[i * SPACING, 0, 0]}>
          <Spin>
            {p.diorama === 'city' && <CityDiorama />}
            {p.diorama === 'map' && <MapDiorama />}
            {p.diorama === 'signal' && <SignalDiorama />}
            {p.diorama === 'unknown' && <UnknownDiorama hue={p.hue} />}
          </Spin>
        </group>
      ))}
      <Director index={index} />
    </>
  );
}
