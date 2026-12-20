import * as THREE from 'three';

export const INK = '#0b0d1a';

let gradient: THREE.DataTexture | null = null;

/** Three hard light bands: the cel-shaded, comic-book look. */
export function toonGradient() {
  if (gradient) return gradient;
  gradient = new THREE.DataTexture(new Uint8Array([70, 150, 255]), 3, 1, THREE.RedFormat);
  gradient.minFilter = THREE.NearestFilter;
  gradient.magFilter = THREE.NearestFilter;
  gradient.generateMipmaps = false;
  gradient.needsUpdate = true;
  return gradient;
}
