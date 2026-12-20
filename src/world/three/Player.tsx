import { useFrame } from '@react-three/fiber';
import { CapsuleCollider, RigidBody, useRapier, type RapierRigidBody } from '@react-three/rapier';
import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { buildings, facingYaw, locationById, locations } from '../data/campus';
import { runtime } from '../state/runtime';
import { controlsLocked, useWorld } from '../state/store';
import { Avatar, type Motion } from './Avatar';

const WALK = 4.4;
const SPRINT = 8.5;
const JUMP = 7.2;

export function Player() {
  const body = useRef<RapierRigidBody>(null);
  const model = useRef<THREE.Group>(null);
  const motion = useRef<Motion>({ speed: 0, grounded: true });
  const { world, rapier } = useRapier();
  const setHover = useWorld((s) => s.setHover);
  const travel = useWorld((s) => s.travel);

  // Fast travel: teleport to the location and turn the camera to face its entrance.
  useEffect(() => {
    if (!travel || !body.current) return;
    const l = locationById[travel.id];
    body.current.setTranslation({ x: l.spawn[0], y: 0.2, z: l.spawn[1] }, true);
    body.current.setLinvel({ x: 0, y: 0, z: 0 }, true);
    const b = buildings.find((x) => x.location === travel.id);
    runtime.cam.yaw = b ? facingYaw[b.facing] : 0;
  }, [travel]);

  useFrame((_, delta) => {
    const b = body.current;
    if (!b) return;
    const dt = Math.min(delta, 0.05);
    const p = b.translation();
    const v = b.linvel();

    // Ground check: a short ray down from just above the feet.
    const ray = new rapier.Ray({ x: p.x, y: p.y + 0.15, z: p.z }, { x: 0, y: -1, z: 0 });
    const hit = world.castRay(ray, 0.3, true, undefined, undefined, undefined, b);
    const grounded = hit !== null && v.y < 1.5;

    const locked = controlsLocked();
    const i = runtime.input;
    const yaw = runtime.cam.yaw;
    const fx = -Math.sin(yaw);
    const fz = -Math.cos(yaw);
    let mx = locked ? 0 : fx * i.z + Math.cos(yaw) * i.x;
    let mz = locked ? 0 : fz * i.z - Math.sin(yaw) * i.x;
    const len = Math.hypot(mx, mz);
    if (len > 1) {
      mx /= len;
      mz /= len;
    }
    const speed = i.sprint ? SPRINT : WALK;
    const accel = grounded ? 12 : 3;
    const nx = THREE.MathUtils.damp(v.x, mx * speed, accel, dt);
    const nz = THREE.MathUtils.damp(v.z, mz * speed, accel, dt);
    let ny = v.y;
    if (i.jump) {
      if (grounded && !locked) ny = JUMP;
      i.jump = false;
    }
    b.setLinvel({ x: nx, y: ny, z: nz }, true);

    if (p.y < -10) {
      b.setTranslation({ x: 0, y: 1, z: 55 }, true);
      b.setLinvel({ x: 0, y: 0, z: 0 }, true);
    }

    // Face the direction of travel.
    const planar = Math.hypot(nx, nz);
    if (model.current && planar > 0.4) {
      const target = Math.atan2(nx, nz);
      let diff = target - model.current.rotation.y;
      diff = Math.atan2(Math.sin(diff), Math.cos(diff));
      model.current.rotation.y += diff * (1 - Math.exp(-12 * dt));
    }
    motion.current.speed = planar;
    motion.current.grounded = grounded;

    runtime.player.x = p.x;
    runtime.player.y = p.y;
    runtime.player.z = p.z;
    runtime.player.face = model.current?.rotation.y ?? 0;

    // Proximity to interactive locations, and which area we're in.
    const st = useWorld.getState();
    let near: (typeof locations)[number]['id'] | null = null;
    for (const l of locations) if (Math.hypot(p.x - l.trigger[0], p.z - l.trigger[1]) < 4.2) near = l.id;
    st.setNearby(near);
    let area = Math.hypot(p.x, p.z) < 15 ? 'Central Lawn' : 'Campus Grounds';
    for (const bd of buildings) {
      if (Math.abs(p.x - bd.pos[0]) < bd.size[0] / 2 + 6 && Math.abs(p.z - bd.pos[1]) < bd.size[2] / 2 + 6) area = bd.name;
    }
    if (p.z > 50) area = 'Gate 1 · Main Entrance';
    st.setArea(area);
  });

  return (
    <RigidBody
      ref={body}
      colliders={false}
      enabledRotations={[false, false, false]}
      position={[0, 0.2, 55]}
      ccd
      canSleep={false}
    >
      <CapsuleCollider args={[0.5, 0.35]} position={[0, 0.85, 0]} friction={0} />
      <group
        ref={model}
        rotation={[0, Math.PI, 0]}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHover({ kind: 'me' });
          document.body.style.cursor = 'help';
        }}
        onPointerOut={() => {
          setHover(null);
          document.body.style.cursor = '';
        }}
      >
        <Avatar motion={motion} />
      </group>
    </RigidBody>
  );
}
