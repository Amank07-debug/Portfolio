import { Canvas } from '@react-three/fiber';
import { Physics } from '@react-three/rapier';
import { Bloom, EffectComposer, Vignette } from '@react-three/postprocessing';
import { Suspense, useEffect } from 'react';
import { useWorld } from '../state/store';
import { Campus } from './Campus';
import { CameraRig } from './CameraRig';
import { Player } from './Player';
import { Sky } from './Sky';

function Ready() {
  const setPhase = useWorld((s) => s.setPhase);
  useEffect(() => {
    if (useWorld.getState().phase === 'loading') setPhase('intro');
  }, [setPhase]);
  return null;
}

export default function Experience({ reduced, lowPower }: { reduced: boolean; lowPower: boolean }) {
  return (
    <Canvas
      shadows
      dpr={[1, lowPower ? 1.25 : 1.75]}
      camera={{ position: [0, 8, 90], fov: 50, near: 0.1, far: 900 }}
      gl={{ powerPreference: 'high-performance', antialias: true }}
      onPointerMissed={() => useWorld.getState().setHover(null)}
    >
      <fog attach="fog" args={['#3a2f58', 70, 210]} />
      <Sky />
      <hemisphereLight args={['#6f86e0', '#2e4a26', 1.0]} />
      <ambientLight intensity={0.25} color="#8a7bd1" />
      <directionalLight
        position={[-70, 45, 40]}
        intensity={2.6}
        color="#ffb27a"
        castShadow
        shadow-mapSize={[lowPower ? 1024 : 2048, lowPower ? 1024 : 2048]}
        shadow-camera-left={-80}
        shadow-camera-right={80}
        shadow-camera-top={80}
        shadow-camera-bottom={-80}
        shadow-camera-far={220}
        shadow-bias={-0.0005}
        shadow-normalBias={0.04}
      />

      <Suspense fallback={null}>
        <Physics gravity={[0, -22, 0]}>
          <Campus />
          <Player />
        </Physics>
        <Ready />
      </Suspense>

      <CameraRig reduced={reduced} />

      {!lowPower && (
        <EffectComposer>
          <Bloom mipmapBlur intensity={0.7} luminanceThreshold={0.82} luminanceSmoothing={0.2} />
          <Vignette darkness={0.55} offset={0.3} />
        </EffectComposer>
      )}
    </Canvas>
  );
}
