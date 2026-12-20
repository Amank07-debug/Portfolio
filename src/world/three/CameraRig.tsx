import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { GATE_Z } from '../data/campus';
import { runtime } from '../state/runtime';
import { useWorld } from '../state/store';

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/**
 * Intro: a slow crane shot toward Gate 1. Playing: third-person follow camera
 * orbiting with mouse/touch drag, zoom with the wheel.
 */
export function CameraRig({ reduced }: { reduced: boolean }) {
  const gl = useThree((s) => s.gl);
  const look = useRef(new THREE.Vector3(0, 2, GATE_Z));
  const playStart = useRef<number | null>(null);
  const introPos = useRef(new THREE.Vector3());
  const introLook = useRef(new THREE.Vector3());

  useEffect(() => {
    const el = gl.domElement;
    let dragging = false;
    let lx = 0;
    let ly = 0;
    const down = (e: PointerEvent) => {
      if (e.pointerType === 'touch' && e.clientX < window.innerWidth * 0.4) return; // left side = joystick
      dragging = true;
      lx = e.clientX;
      ly = e.clientY;
    };
    const move = (e: PointerEvent) => {
      if (!dragging) return;
      const c = runtime.cam;
      c.yaw -= (e.clientX - lx) * 0.0055;
      c.pitch = THREE.MathUtils.clamp(c.pitch + (e.clientY - ly) * 0.004, 0.08, 1.25);
      lx = e.clientX;
      ly = e.clientY;
    };
    const up = () => (dragging = false);
    const wheel = (e: WheelEvent) => {
      runtime.cam.dist = THREE.MathUtils.clamp(runtime.cam.dist + e.deltaY * 0.01, 4.5, 18);
    };
    el.addEventListener('pointerdown', down);
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    el.addEventListener('wheel', wheel, { passive: true });
    return () => {
      el.removeEventListener('pointerdown', down);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      el.removeEventListener('wheel', wheel);
    };
  }, [gl]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const cam = state.camera;
    const phase = useWorld.getState().phase;

    // Intro crane: outside the gate, drifting closer.
    const drift = reduced ? 0 : Math.min(t / 30, 1);
    introPos.current.set(Math.sin(t * 0.08) * 6, 3.5 + (1 - drift) * 5, GATE_Z + 30 - drift * 10);
    introLook.current.set(0, 5.5, GATE_Z - 10);

    // Follow target.
    const c = runtime.cam;
    const p = runtime.player;
    const target = new THREE.Vector3(p.x, p.y + 1.6, p.z);
    const follow = new THREE.Vector3(
      p.x + Math.sin(c.yaw) * Math.cos(c.pitch) * c.dist,
      p.y + 1.6 + Math.sin(c.pitch) * c.dist,
      p.z + Math.cos(c.yaw) * Math.cos(c.pitch) * c.dist,
    );
    follow.y = Math.max(follow.y, 0.6);

    // Blend on wall-clock time so slow frames don't stretch the move.
    if (phase !== 'playing') playStart.current = null;
    else if (playStart.current === null) playStart.current = t;
    const k = playStart.current === null ? 0 : reduced ? 1 : ease(Math.min(1, (t - playStart.current) / 2.2));

    if (k < 1) {
      cam.position.lerpVectors(introPos.current, follow, k);
      look.current.lerpVectors(introLook.current, target, k);
    } else {
      cam.position.lerp(follow, 1 - Math.exp(-10 * dt));
      look.current.lerp(target, 1 - Math.exp(-14 * dt));
    }
    cam.lookAt(look.current);
  });

  return null;
}
