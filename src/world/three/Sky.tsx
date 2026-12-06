import { useMemo } from 'react';
import * as THREE from 'three';

/** Dusk gradient with Ben-Day halftone dots that thicken toward the horizon. */
export function Sky() {
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        side: THREE.BackSide,
        depthWrite: false,
        fog: false,
        uniforms: {
          top: { value: new THREE.Color('#070a1f') },
          mid: { value: new THREE.Color('#2a2a63') },
          horizon: { value: new THREE.Color('#ff7b4a') },
        },
        vertexShader: /* glsl */ `
          varying vec3 vDir;
          void main() {
            vDir = normalize(position);
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }`,
        fragmentShader: /* glsl */ `
          uniform vec3 top; uniform vec3 mid; uniform vec3 horizon;
          varying vec3 vDir;
          void main() {
            float h = clamp(vDir.y, -0.2, 1.0);
            vec3 col = mix(horizon, mid, smoothstep(-0.02, 0.22, h));
            col = mix(col, top, smoothstep(0.22, 0.75, h));
            // Halftone: dot radius grows near the horizon.
            vec2 cell = fract(gl_FragCoord.xy / 7.0) - 0.5;
            float r = mix(0.38, 0.0, smoothstep(0.0, 0.35, h));
            float dotMask = 1.0 - smoothstep(r - 0.04, r, length(cell));
            col = mix(col, col * vec3(0.78, 0.62, 0.86), dotMask * 0.55);
            gl_FragColor = vec4(col, 1.0);
            #include <colorspace_fragment>
          }`,
      }),
    [],
  );
  return (
    <mesh material={material} renderOrder={-1}>
      <sphereGeometry args={[420, 32, 16]} />
    </mesh>
  );
}
