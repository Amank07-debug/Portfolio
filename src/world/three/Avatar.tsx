import { Outlines } from '@react-three/drei';
import { useFrame, type ThreeElements } from '@react-three/fiber';
import { useRef, type ReactNode, type RefObject } from 'react';
import * as THREE from 'three';
import { INK, toonGradient } from './materials';

/**
 * Aman, the nerdy CS student: red hoodie, navy backpack, glasses, blue
 * headphones. Built from simple shapes and animated procedurally, so it's
 * original and needs no downloaded rig.
 */
export type Motion = { speed: number; grounded: boolean };
export type Pose = 'move' | 'type';

const C = {
  skin: '#b97a56',
  hair: '#141218',
  hoodie: '#c0262f',
  hoodieDark: '#8f1b24',
  jeans: '#2b3d73',
  shoe: '#f1ece2',
  pack: '#1a2350',
  phones: '#2f7bff',
};

function Part({ children, color, outline = 0.025, ...props }: { children: ReactNode; color: string; outline?: number } & ThreeElements['mesh']) {
  return (
    <mesh castShadow {...props}>
      {children}
      <meshToonMaterial color={color} gradientMap={toonGradient()} />
      {outline > 0 && <Outlines thickness={outline} color={INK} />}
    </mesh>
  );
}

export function Avatar({ motion, pose = 'move' }: { motion?: { current: Motion }; pose?: Pose }) {
  const root = useRef<THREE.Group>(null);
  const hips = useRef<THREE.Group>(null);
  const legL = useRef<THREE.Group>(null);
  const legR = useRef<THREE.Group>(null);
  const armL = useRef<THREE.Group>(null);
  const armR = useRef<THREE.Group>(null);
  const head = useRef<THREE.Group>(null);
  const phase = useRef(0);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    if (!hips.current || !legL.current || !legR.current || !armL.current || !armR.current || !head.current) return;

    if (pose === 'type') {
      // Seated, hunched over the laptop, fingers going.
      legL.current.rotation.x = legR.current.rotation.x = -Math.PI / 2;
      armL.current.rotation.x = -1.05 + Math.sin(t * 18) * 0.05;
      armR.current.rotation.x = -1.05 + Math.sin(t * 18 + 1.7) * 0.05;
      armL.current.rotation.z = 0.25;
      armR.current.rotation.z = -0.25;
      head.current.rotation.x = 0.3 + Math.sin(t * 0.7) * 0.04;
      return;
    }

    const m = motion?.current ?? { speed: 0, grounded: true };
    const k = THREE.MathUtils.clamp(m.speed / 8, 0, 1);
    phase.current += dt * (4 + m.speed * 1.35);
    const s = Math.sin(phase.current);
    const damp = (cur: number, to: number) => THREE.MathUtils.damp(cur, to, 14, dt);

    if (!m.grounded) {
      legL.current.rotation.x = damp(legL.current.rotation.x, -0.9);
      legR.current.rotation.x = damp(legR.current.rotation.x, 0.35);
      armL.current.rotation.x = damp(armL.current.rotation.x, -2.4);
      armR.current.rotation.x = damp(armR.current.rotation.x, -2.1);
    } else if (m.speed > 0.3) {
      legL.current.rotation.x = damp(legL.current.rotation.x, s * (0.45 + k * 0.5));
      legR.current.rotation.x = damp(legR.current.rotation.x, -s * (0.45 + k * 0.5));
      armL.current.rotation.x = damp(armL.current.rotation.x, -s * (0.35 + k * 0.6));
      armR.current.rotation.x = damp(armR.current.rotation.x, s * (0.35 + k * 0.6));
    } else {
      // Idle: breathe, and occasionally push the glasses up.
      const fix = Math.max(0, Math.sin(t * 0.45) - 0.93) * 14;
      legL.current.rotation.x = damp(legL.current.rotation.x, 0);
      legR.current.rotation.x = damp(legR.current.rotation.x, 0);
      armL.current.rotation.x = damp(armL.current.rotation.x, Math.sin(t * 1.6) * 0.03);
      armR.current.rotation.x = damp(armR.current.rotation.x, -fix * 2.6 + Math.sin(t * 1.6) * 0.03);
    }
    armL.current.rotation.z = damp(armL.current.rotation.z, 0.08);
    armR.current.rotation.z = damp(armR.current.rotation.z, -0.08 - (m.speed < 0.3 ? Math.max(0, Math.sin(t * 0.45) - 0.93) * 4 : 0));
    hips.current.position.y = 0.95 + (m.grounded ? Math.abs(s) * 0.06 * Math.min(1, m.speed / 3) : 0) + Math.sin(t * 1.6) * 0.006;
    hips.current.rotation.x = damp(hips.current.rotation.x, k * 0.16);
    head.current.rotation.x = damp(head.current.rotation.x, -k * 0.1);
  });

  const seated = pose === 'type';

  return (
    <group ref={root}>
      <group ref={hips} position={[0, seated ? 0.5 : 0.95, 0]}>
        {/* legs */}
        {[
          [legL, -0.12],
          [legR, 0.12],
        ].map(([ref, x]) => (
          <group key={x as number} ref={ref as RefObject<THREE.Group>} position={[x as number, 0, 0]}>
            <Part color={C.jeans} position={[0, -0.4, 0]}>
              <capsuleGeometry args={[0.095, 0.6, 4, 10]} />
            </Part>
            <Part color={C.shoe} position={[0, -0.86, 0.06]}>
              <boxGeometry args={[0.16, 0.12, 0.3]} />
            </Part>
          </group>
        ))}

        {/* torso: hoodie with pocket and drawstrings */}
        <Part color={C.hoodie} position={[0, 0.33, 0]}>
          <capsuleGeometry args={[0.23, 0.32, 6, 14]} />
        </Part>
        <Part color={C.hoodieDark} position={[0, 0.2, 0.2]} outline={0.015}>
          <boxGeometry args={[0.3, 0.12, 0.05]} />
        </Part>
        <Part color="#f4efe6" position={[-0.05, 0.47, 0.215]} outline={0}>
          <boxGeometry args={[0.015, 0.14, 0.015]} />
        </Part>
        <Part color="#f4efe6" position={[0.05, 0.47, 0.215]} outline={0}>
          <boxGeometry args={[0.015, 0.14, 0.015]} />
        </Part>
        {/* hood bunched behind the neck */}
        <Part color={C.hoodieDark} position={[0, 0.66, -0.12]} outline={0.015}>
          <sphereGeometry args={[0.16, 12, 8]} />
        </Part>

        {/* backpack + straps */}
        <Part color={C.pack} position={[0, 0.36, -0.27]}>
          <boxGeometry args={[0.38, 0.46, 0.16]} />
        </Part>
        <Part color="#ffcf4a" position={[0.11, 0.48, -0.36]} outline={0.01}>
          <boxGeometry args={[0.07, 0.07, 0.02]} />
        </Part>
        {[-0.14, 0.14].map((x) => (
          <Part key={x} color={C.pack} position={[x, 0.42, 0.13]} outline={0}>
            <boxGeometry args={[0.05, 0.42, 0.24]} />
          </Part>
        ))}

        {/* arms */}
        {[
          [armL, -0.31],
          [armR, 0.31],
        ].map(([ref, x]) => (
          <group key={x as number} ref={ref as RefObject<THREE.Group>} position={[x as number, 0.58, 0]}>
            <Part color={C.hoodie} position={[0, -0.27, 0]}>
              <capsuleGeometry args={[0.075, 0.42, 4, 10]} />
            </Part>
            <Part color={C.skin} position={[0, -0.56, 0]} outline={0.015}>
              <sphereGeometry args={[0.07, 10, 8]} />
            </Part>
          </group>
        ))}

        {/* head */}
        <group ref={head} position={[0, 0.83, 0]}>
          <Part color={C.skin}>
            <sphereGeometry args={[0.17, 18, 14]} />
          </Part>
          {/* messy hair */}
          <Part color={C.hair} position={[0, 0.07, -0.02]} scale={[1.08, 0.72, 1.1]}>
            <sphereGeometry args={[0.17, 14, 10, 0, Math.PI * 2, 0, Math.PI / 1.9]} />
          </Part>
          <Part color={C.hair} position={[0.04, 0.15, 0.08]} rotation={[0.6, 0, -0.4]} outline={0.01}>
            <coneGeometry args={[0.05, 0.12, 5]} />
          </Part>
          {/* glasses */}
          {[-0.065, 0.065].map((x) => (
            <mesh key={x} position={[x, 0.0, 0.16]}>
              <torusGeometry args={[0.048, 0.011, 6, 16]} />
              <meshBasicMaterial color={INK} />
            </mesh>
          ))}
          <mesh position={[0, 0.0, 0.165]}>
            <boxGeometry args={[0.04, 0.012, 0.012]} />
            <meshBasicMaterial color={INK} />
          </mesh>
          {/* headphones */}
          <mesh position={[0, 0.03, 0]} rotation={[0, 0, 0]}>
            <torusGeometry args={[0.19, 0.018, 6, 20, Math.PI]} />
            <meshToonMaterial color={C.phones} gradientMap={toonGradient()} />
          </mesh>
          {[-0.18, 0.18].map((x) => (
            <Part key={x} color={C.phones} position={[x, 0.0, 0]} rotation={[0, 0, Math.PI / 2]} outline={0.012}>
              <cylinderGeometry args={[0.06, 0.06, 0.05, 14]} />
            </Part>
          ))}
        </group>

        {seated && (
          <group position={[0, 0.02, 0.42]}>
            <Part color="#3b3f4f" outline={0.012}>
              <boxGeometry args={[0.42, 0.025, 0.3]} />
            </Part>
            <group position={[0, 0.0, -0.15]} rotation={[-0.35, 0, 0]}>
              <Part color="#3b3f4f" position={[0, 0.15, 0]} outline={0.012}>
                <boxGeometry args={[0.42, 0.3, 0.02]} />
              </Part>
              <mesh position={[0, 0.15, 0.012]}>
                <planeGeometry args={[0.38, 0.26]} />
                <meshBasicMaterial color="#5fa8ff" toneMapped={false} />
              </mesh>
            </group>
          </group>
        )}
      </group>
    </group>
  );
}
