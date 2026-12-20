import { Outlines, Text } from '@react-three/drei';
import { CuboidCollider, CylinderCollider, RigidBody } from '@react-three/rapier';
import type { ThreeElements, ThreeEvent } from '@react-three/fiber';
import { useLayoutEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { buildings, doorOf, GATE_Z, inRect, roads, WORLD_HALF } from '../data/campus';
import { useWorld } from '../state/store';
import { Avatar } from './Avatar';
import { Building } from './Building';
import { INK, toonGradient } from './materials';

const COL = {
  grass: '#3f6b35',
  lawn: '#5a8f3e',
  road: '#22263a',
  path: '#d8c29b',
  brick: '#9a4532',
  trim: '#efe2c8',
};

function Toon({ color, outline = 0.05, children, ...props }: { color: string; outline?: number } & ThreeElements['mesh']) {
  return (
    <mesh castShadow receiveShadow {...props}>
      {children}
      <meshToonMaterial color={color} gradientMap={toonGradient()} />
      {outline > 0 && <Outlines thickness={outline} color={INK} />}
    </mesh>
  );
}

/** Flat ground strip (road/path/lawn) at a tiny height offset to avoid z-fighting. */
function Strip({ x, z, w, d, color, y = 0.02 }: { x: number; z: number; w: number; d: number; color: string; y?: number }) {
  return (
    <mesh position={[x, y, z]} rotation-x={-Math.PI / 2} receiveShadow>
      <planeGeometry args={[w, d]} />
      <meshToonMaterial color={color} gradientMap={toonGradient()} />
    </mesh>
  );
}

function hash(n: number) {
  const s = Math.sin(n * 12.9898) * 43758.5453;
  return s - Math.floor(s);
}

function Trees() {
  const trunks = useRef<THREE.InstancedMesh>(null);
  const crowns = useRef<THREE.InstancedMesh>(null);
  const trees = useMemo(() => {
    const list: { x: number; z: number; s: number; tone: number }[] = [];
    const blocked = (x: number, z: number) =>
      roads.some((r) => inRect(x, z, r, 1.8)) ||
      (Math.abs(x) < 15 && Math.abs(z) < 15) ||
      buildings.some((b) => Math.abs(x - b.pos[0]) < b.size[0] / 2 + 4.5 && Math.abs(z - b.pos[1]) < b.size[2] / 2 + 6.5);
    let i = 0;
    while (list.length < 150 && i < 4000) {
      i++;
      const x = (hash(i) - 0.5) * (WORLD_HALF * 2 - 8);
      const z = (hash(i + 999) - 0.5) * (WORLD_HALF * 2 - 8);
      if (blocked(x, z) || Math.hypot(x, z) < 12) continue;
      if (list.some((t) => Math.hypot(t.x - x, t.z - z) < 4.2)) continue;
      list.push({ x, z, s: 0.8 + hash(i + 7) * 0.7, tone: hash(i + 3) });
    }
    // Avenue of trees lining the main road from the gate.
    for (let zz = 22; zz < GATE_Z - 4; zz += 7) for (const xx of [-6.5, 6.5]) list.push({ x: xx, z: zz, s: 0.95, tone: 0.5 });
    return list;
  }, []);

  useLayoutEffect(() => {
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const greens = ['#2f5a2c', '#3d7034', '#4f8a3a'].map((c) => new THREE.Color(c));
    trees.forEach((t, i) => {
      m.compose(new THREE.Vector3(t.x, 1.2 * t.s, t.z), q, new THREE.Vector3(t.s, t.s, t.s));
      trunks.current?.setMatrixAt(i, m);
      m.compose(new THREE.Vector3(t.x, 3.3 * t.s, t.z), q.setFromEuler(new THREE.Euler(0, t.tone * 6, 0)), new THREE.Vector3(t.s * 1.1, t.s, t.s * 1.1));
      crowns.current?.setMatrixAt(i, m);
      crowns.current?.setColorAt(i, greens[Math.floor(t.tone * 3)]);
      q.identity();
    });
    if (trunks.current) trunks.current.instanceMatrix.needsUpdate = true;
    if (crowns.current) {
      crowns.current.instanceMatrix.needsUpdate = true;
      if (crowns.current.instanceColor) crowns.current.instanceColor.needsUpdate = true;
    }
  }, [trees]);

  return (
    <>
      <instancedMesh ref={trunks} args={[undefined, undefined, trees.length]} castShadow>
        <cylinderGeometry args={[0.18, 0.26, 2.4, 6]} />
        <meshToonMaterial color="#5a3b28" gradientMap={toonGradient()} />
      </instancedMesh>
      <instancedMesh ref={crowns} args={[undefined, undefined, trees.length]} castShadow receiveShadow>
        <icosahedronGeometry args={[1.7, 0]} />
        <meshToonMaterial gradientMap={toonGradient()} />
        <Outlines thickness={0.05} color={INK} />
      </instancedMesh>
      <RigidBody type="fixed" colliders={false}>
        {trees.map((t, i) => (
          <CylinderCollider key={i} args={[1.2, 0.3]} position={[t.x, 1.2, t.z]} />
        ))}
      </RigidBody>
    </>
  );
}

function StreetLights() {
  const spots = useMemo(() => {
    const s: [number, number][] = [];
    for (let z = 24; z < GATE_Z; z += 12) s.push([-3.8, z], [3.8, z + 6]);
    for (let a = 0; a < 8; a++) s.push([Math.cos((a / 8) * Math.PI * 2 + 0.4) * 21.5, Math.sin((a / 8) * Math.PI * 2 + 0.4) * 21.5]);
    return s;
  }, []);
  return (
    <>
      {spots.map(([x, z], i) => (
        <group key={i} position={[x, 0, z]}>
          <Toon color="#1d2238" position={[0, 2.4, 0]} outline={0.03}>
            <cylinderGeometry args={[0.07, 0.1, 4.8, 6]} />
          </Toon>
          <mesh position={[0, 4.9, 0]}>
            <sphereGeometry args={[0.28, 10, 8]} />
            <meshBasicMaterial color="#ffd58a" toneMapped={false} />
          </mesh>
        </group>
      ))}
    </>
  );
}

function Fountain() {
  const water = useRef<THREE.Mesh>(null);
  return (
    <group position={[0, 0, 4]}>
      <Toon color={COL.trim} position={[0, 0.35, 0]}>
        <cylinderGeometry args={[4, 4.2, 0.7, 28]} />
      </Toon>
      <mesh ref={water} position={[0, 0.72, 0]} rotation-x={-Math.PI / 2}>
        <circleGeometry args={[3.6, 28]} />
        <meshToonMaterial color="#3d8bd9" gradientMap={toonGradient()} />
      </mesh>
      <Toon color={COL.trim} position={[0, 1.4, 0]}>
        <cylinderGeometry args={[0.35, 0.6, 1.6, 12]} />
      </Toon>
      <Toon color="#7fc4ff" position={[0, 2.5, 0]} outline={0.03}>
        <coneGeometry args={[0.9, 1.4, 12, 1, true]} />
      </Toon>
    </group>
  );
}

function Amphitheatre() {
  return (
    <group position={[-2, 0, -6]}>
      {[0, 1, 2, 3].map((i) => (
        <Toon key={i} color={i % 2 ? COL.trim : '#cdb38a'} position={[0, 0.25 + i * 0.5, -i * 1.4]} outline={0.04}>
          <boxGeometry args={[16 - i * 0.6, 0.5 + i * 1, 1.4]} />
        </Toon>
      ))}
    </group>
  );
}

function Bench({ x, z, yaw = 0 }: { x: number; z: number; yaw?: number }) {
  return (
    <group position={[x, 0, z]} rotation={[0, yaw, 0]}>
      <Toon color="#7a4a2c" position={[0, 0.48, 0]} outline={0.03}>
        <boxGeometry args={[1.8, 0.1, 0.55]} />
      </Toon>
      <Toon color="#7a4a2c" position={[0, 0.85, -0.25]} outline={0.03}>
        <boxGeometry args={[1.8, 0.5, 0.08]} />
      </Toon>
      {[-0.75, 0.75].map((s) => (
        <Toon key={s} color="#1d2238" position={[s, 0.24, 0]} outline={0}>
          <boxGeometry args={[0.08, 0.48, 0.5]} />
        </Toon>
      ))}
    </group>
  );
}

function Gate() {
  return (
    <group position={[0, 0, GATE_Z + 1]}>
      {[-6.5, 6.5].map((x) => (
        <Toon key={x} color={COL.brick} position={[x, 3.5, 0]}>
          <boxGeometry args={[2, 7, 2]} />
        </Toon>
      ))}
      <Toon color={COL.trim} position={[0, 7.4, 0]}>
        <boxGeometry args={[16, 1.4, 2.2]} />
      </Toon>
      <Toon color={COL.brick} position={[0, 8.5, 0]} outline={0.04}>
        <boxGeometry args={[6, 0.8, 1.6]} />
      </Toon>
      <Text position={[0, 7.4, 1.13]} fontSize={0.72} color={INK} letterSpacing={0.12} anchorX="center" anchorY="middle">
        GGSIPU · DWARKA CAMPUS
      </Text>
      <Text position={[0, 7.4, -1.13]} rotation={[0, Math.PI, 0]} fontSize={0.72} color={INK} letterSpacing={0.12} anchorX="center" anchorY="middle">
        WELCOME TO THE AMANVERSE
      </Text>
      {/* guard booth */}
      <Toon color={COL.trim} position={[10, 1.4, -3]}>
        <boxGeometry args={[2.4, 2.8, 2.4]} />
      </Toon>
    </group>
  );
}

function BoundaryWall() {
  const H = 1.6;
  const L = WORLD_HALF * 2;
  const sides: { pos: [number, number, number]; size: [number, number, number] }[] = [
    { pos: [0, H / 2, -WORLD_HALF], size: [L, H, 0.8] },
    { pos: [-WORLD_HALF, H / 2, 0], size: [0.8, H, L] },
    { pos: [WORLD_HALF, H / 2, 0], size: [0.8, H, L] },
    { pos: [-(WORLD_HALF + 7.5) / 2, H / 2, WORLD_HALF], size: [WORLD_HALF - 7.5, H, 0.8] },
    { pos: [(WORLD_HALF + 7.5) / 2, H / 2, WORLD_HALF], size: [WORLD_HALF - 7.5, H, 0.8] },
  ];
  return (
    <RigidBody type="fixed" colliders={false}>
      {sides.map((s, i) => (
        <group key={i}>
          <Toon color={COL.brick} position={s.pos} outline={0.04}>
            <boxGeometry args={s.size} />
          </Toon>
          <CuboidCollider args={[s.size[0] / 2, 4, s.size[2] / 2]} position={[s.pos[0], 4, s.pos[2]]} />
        </group>
      ))}
      {/* invisible wall across the gate road beyond the entrance plaza */}
      <CuboidCollider args={[8, 4, 0.5]} position={[0, 4, WORLD_HALF + 6]} />
    </RigidBody>
  );
}

/** "Past me", coding on a bench outside the lab. Hover to say hi. */
function CodingMe() {
  const setHover = useWorld((s) => s.setHover);
  const d = buildings.find((b) => b.id === 'dblock')!;
  const [x, z] = doorOf(d, 4);
  return (
    <group
      position={[x + 7, 0, z]}
      rotation={[0, Math.PI, 0]}
      onPointerOver={(e: ThreeEvent<PointerEvent>) => {
        e.stopPropagation();
        setHover({ kind: 'npc' });
        document.body.style.cursor = 'help';
      }}
      onPointerOut={() => {
        setHover(null);
        document.body.style.cursor = '';
      }}
    >
      <Bench x={0} z={0} />
      <group position={[0, 0.02, 0.05]}>
        <Avatar pose="type" />
      </group>
    </group>
  );
}

export function Campus() {
  return (
    <group>
      {/* ground */}
      <RigidBody type="fixed" colliders={false}>
        <CuboidCollider args={[WORLD_HALF + 20, 0.5, WORLD_HALF + 20]} position={[0, -0.5, 0]} />
        {buildings.map((b) => (
          <CuboidCollider key={b.id} args={[b.size[0] / 2 + 0.3, b.size[1] / 2 + 1, b.size[2] / 2 + 0.3]} position={[b.pos[0], b.size[1] / 2, b.pos[1]]} />
        ))}
        <CylinderCollider args={[1, 4.2]} position={[0, 0, 4]} />
        <CuboidCollider args={[8, 1.2, 3]} position={[-2, 1.2, -8]} />
      </RigidBody>

      <Strip x={0} z={0} w={400} d={400} color={COL.grass} y={0} />
      <Strip x={0} z={0} w={26} d={26} color={COL.lawn} y={0.01} />
      {/* ring road around the central lawn */}
      {roads.map((r, i) => (
        <Strip key={i} x={r.x} z={r.z} w={r.w} d={r.d} color={r.kind === 'road' ? COL.road : COL.path} y={r.kind === 'road' ? 0.02 : 0.03} />
      ))}
      {Array.from({ length: 9 }, (_, i) => (
        <Strip key={i} x={0} z={24 + i * 4.4} w={0.25} d={2} color="#f2e6c9" y={0.035} />
      ))}

      {buildings.map((b, i) => (
        <Building key={b.id} def={b} index={i} />
      ))}

      <Trees />
      <StreetLights />
      <Fountain />
      <Amphitheatre />
      <Gate />
      <BoundaryWall />
      <Bench x={-10} z={8} yaw={Math.PI / 2} />
      <Bench x={10} z={8} yaw={-Math.PI / 2} />
      <Bench x={-10} z={-4} yaw={Math.PI / 2} />
      <Bench x={10} z={-4} yaw={-Math.PI / 2} />
      <CodingMe />
    </group>
  );
}
