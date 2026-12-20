import { Outlines, Text } from '@react-three/drei';
import type { ThreeElements, ThreeEvent } from '@react-three/fiber';
import { useLayoutEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { facingYaw, type BuildingDef } from '../data/campus';
import { useWorld } from '../state/store';
import { INK, toonGradient } from './materials';

const TRIM = '#efe2c8';
const FLOOR_H = 3.2;

function hash(n: number) {
  const s = Math.sin(n * 91.345) * 47453.12;
  return s - Math.floor(s);
}

/** All windows of a building in one instanced draw call; some are lit for dusk. */
function Windows({ w, h, d, dev, seed }: { w: number; h: number; d: number; dev?: boolean; seed: number }) {
  const ref = useRef<THREE.InstancedMesh>(null);
  const items = useMemo(() => {
    const out: { m: THREE.Matrix4; c: THREE.Color }[] = [];
    const floors = Math.max(1, Math.floor((h - 1.2) / FLOOR_H));
    const q = new THREE.Quaternion();
    const faces = [
      { len: w, n: new THREE.Vector3(0, 0, 1), off: d / 2 },
      { len: w, n: new THREE.Vector3(0, 0, -1), off: d / 2 },
      { len: d, n: new THREE.Vector3(1, 0, 0), off: w / 2 },
      { len: d, n: new THREE.Vector3(-1, 0, 0), off: w / 2 },
    ];
    faces.forEach((f, fi) => {
      q.setFromUnitVectors(new THREE.Vector3(0, 0, 1), f.n);
      const cols = Math.floor(f.len / 2.4);
      for (let fl = 0; fl < floors; fl++) {
        for (let c = 0; c < cols; c++) {
          const along = -f.len / 2 + (c + 0.5) * (f.len / cols);
          const y = 1.9 + fl * FLOOR_H;
          const p = f.n.clone().multiplyScalar(f.off + 0.03);
          const tangent = new THREE.Vector3(f.n.z, 0, -f.n.x);
          p.addScaledVector(tangent, along).setY(y);
          const r = hash(seed * 7.1 + fi * 131 + fl * 17 + c);
          const lit = dev ? r > 0.2 : r > 0.72;
          const color = new THREE.Color(lit ? (dev ? (r > 0.6 ? '#4f9dff' : '#ff4d5e') : r > 0.9 ? '#9fd0ff' : '#ffc46b') : '#1c2340');
          out.push({ m: new THREE.Matrix4().compose(p, q, new THREE.Vector3(1.3, 1.5, 1)), c: color });
        }
      }
    });
    return out;
  }, [w, h, d, dev, seed]);

  useLayoutEffect(() => {
    const m = ref.current;
    if (!m) return;
    items.forEach((it, i) => {
      m.setMatrixAt(i, it.m);
      m.setColorAt(i, it.c);
    });
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
  }, [items]);

  return (
    <instancedMesh ref={ref} args={[undefined, undefined, items.length]}>
      <planeGeometry />
      <meshBasicMaterial toneMapped={false} />
    </instancedMesh>
  );
}

function Toon({ color, outline = 0.06, children, ...props }: { color: string; outline?: number } & ThreeElements['mesh']) {
  return (
    <mesh castShadow receiveShadow {...props}>
      {children}
      <meshToonMaterial color={color} gradientMap={toonGradient()} />
      {outline > 0 && <Outlines thickness={outline} color={INK} />}
    </mesh>
  );
}

export function Building({ def, index }: { def: BuildingDef; index: number }) {
  const [x, z] = def.pos;
  const [w, h, d] = def.size;
  const setHover = useWorld((s) => s.setHover);
  const travelTo = useWorld((s) => s.travelTo);
  const phase = useWorld((s) => s.phase);
  const floors = Math.max(1, Math.floor((h - 1.2) / FLOOR_H));
  const trim = def.dev ? '#c0262f' : TRIM;

  // Entrance sits on the facing side; build it in local space facing +z, then rotate.
  const yaw = facingYaw[def.facing];
  const frontDepth = def.facing === 'e' || def.facing === 'w' ? w / 2 : d / 2;
  const frontWidth = def.facing === 'e' || def.facing === 'w' ? d : w;

  const over = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    setHover({ kind: 'building', id: def.id });
    document.body.style.cursor = def.location ? 'pointer' : 'help';
  };
  const out = () => {
    setHover(null);
    document.body.style.cursor = '';
  };
  const click = (e: ThreeEvent<MouseEvent>) => {
    if (e.delta > 4 || !def.location || phase !== 'playing') return;
    e.stopPropagation();
    travelTo(def.location);
  };

  return (
    <group position={[x, 0, z]} onPointerOver={over} onPointerOut={out} onClick={click}>
      {/* plinth */}
      <Toon color={trim} position={[0, 0.3, 0]} outline={0.05}>
        <boxGeometry args={[w + 0.6, 0.6, d + 0.6]} />
      </Toon>
      {/* main mass */}
      <Toon color={def.color} position={[0, h / 2, 0]}>
        <boxGeometry args={[w, h, d]} />
      </Toon>
      {/* floor bands: the sandstone stripes */}
      {Array.from({ length: floors }, (_, i) => (
        <Toon key={i} color={trim} position={[0, 0.6 + (i + 1) * FLOOR_H - 0.35, 0]} outline={0}>
          <boxGeometry args={[w + 0.22, 0.28, d + 0.22]} />
        </Toon>
      ))}
      {/* cornice + parapet */}
      <Toon color={trim} position={[0, h + 0.2, 0]} outline={0.05}>
        <boxGeometry args={[w + 0.8, 0.45, d + 0.8]} />
      </Toon>
      <Toon color={def.color} position={[0, h + 0.75, 0]} outline={0.04}>
        <boxGeometry args={[w * 0.35, 0.9, d * 0.35]} />
      </Toon>
      {def.dome && (
        <Toon color="#d9c7a4" position={[0, h + 1.2, 0]} outline={0.05}>
          <sphereGeometry args={[Math.min(w, d) * 0.26, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
        </Toon>
      )}

      <Windows w={w} h={h} d={d} dev={def.dev} seed={index + 1} />

      {/* entrance: canopy, columns, door, name sign */}
      <group rotation={[0, yaw, 0]}>
        <Toon color={trim} position={[0, 3.6, frontDepth + 1.4]} outline={0.05}>
          <boxGeometry args={[Math.min(frontWidth * 0.5, 9), 0.35, 3]} />
        </Toon>
        {[-1, 1].map((s) => (
          <Toon key={s} color={trim} position={[s * Math.min(frontWidth * 0.22, 4), 1.8, frontDepth + 2.6]} outline={0.04}>
            <cylinderGeometry args={[0.22, 0.22, 3.6, 10]} />
          </Toon>
        ))}
        <mesh position={[0, 1.6, frontDepth + 0.04]}>
          <planeGeometry args={[2.6, 2.8]} />
          <meshBasicMaterial color={def.dev ? '#ff4d5e' : '#ffcf8a'} toneMapped={false} />
        </mesh>
        <Text
          position={[0, 4.15, frontDepth + 2.92]}
          fontSize={0.62}
          color={def.dev ? '#ffffff' : INK}
          anchorX="center"
          anchorY="middle"
          letterSpacing={0.06}
          outlineWidth={def.dev ? 0.02 : 0}
          outlineColor="#c0262f"
        >
          {def.name.toUpperCase()}
        </Text>
      </group>
    </group>
  );
}
