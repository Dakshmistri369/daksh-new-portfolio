/**
 * src/components/three/NewspaperScene.tsx
 * Live 3D WebGL Hero & Backdrop Scene in classic light newsprint aesthetic.
 */

import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';
import { paperCurlFragmentShader, paperCurlVertexShader } from '../../shaders/paperCurlShader';
import { createNewsprintTexture } from '../../utils/newsprintTexture';
import {
  isWebGLAvailable,
  WebGLErrorBoundary,
  WebGLFallbackBackdrop,
} from './WebGLFallback';

interface ScrapConfig {
  id: number;
  basePos: [number, number, number];
  baseRot: [number, number, number];
  scale: [number, number];
  seed: number;
  curlStrength: number;
  opacity: number;
  fogDepth: number;
  texIndex: number;
  driftSpeed: number;
  driftAmp: number;
}

const SCRAP_CONFIGS: ScrapConfig[] = [
  { id: 0, basePos: [-5.8, 2.2, 2.4], baseRot: [0.22, 0.35, -0.28], scale: [1.35, 1.8], seed: 1.1, curlStrength: 0.24, opacity: 0.78, fogDepth: 0.05, texIndex: 1, driftSpeed: 0.42, driftAmp: 0.28 },
  { id: 1, basePos: [5.7, -2.1, 2.1], baseRot: [-0.18, -0.4, 0.32], scale: [1.45, 1.9], seed: 2.6, curlStrength: 0.26, opacity: 0.74, fogDepth: 0.08, texIndex: 3, driftSpeed: 0.38, driftAmp: 0.24 },
  { id: 2, basePos: [-4.4, -1.6, 0.3], baseRot: [0.1, 0.24, 0.16], scale: [1.75, 2.3], seed: 3.4, curlStrength: 0.19, opacity: 0.88, fogDepth: 0.18, texIndex: 0, driftSpeed: 0.32, driftAmp: 0.22 },
  { id: 3, basePos: [4.2, 2.3, -0.4], baseRot: [-0.12, -0.28, -0.22], scale: [1.7, 2.2], seed: 4.9, curlStrength: 0.18, opacity: 0.86, fogDepth: 0.22, texIndex: 2, driftSpeed: 0.35, driftAmp: 0.25 },
  { id: 4, basePos: [-2.6, 3.1, -1.3], baseRot: [0.28, 0.15, -0.42], scale: [1.5, 1.95], seed: 6.2, curlStrength: 0.22, opacity: 0.8, fogDepth: 0.3, texIndex: 1, driftSpeed: 0.29, driftAmp: 0.2 },
  { id: 5, basePos: [1.8, -3.2, -1.2], baseRot: [-0.24, -0.18, 0.36], scale: [1.65, 2.1], seed: 7.5, curlStrength: 0.2, opacity: 0.78, fogDepth: 0.32, texIndex: 3, driftSpeed: 0.31, driftAmp: 0.21 },
  { id: 6, basePos: [-6.4, -0.2, -1.8], baseRot: [0.08, 0.48, 0.12], scale: [1.9, 2.45], seed: 8.7, curlStrength: 0.17, opacity: 0.76, fogDepth: 0.36, texIndex: 2, driftSpeed: 0.26, driftAmp: 0.26 },
  { id: 7, basePos: [6.5, 0.4, -2.1], baseRot: [-0.1, -0.44, -0.18], scale: [1.85, 2.4], seed: 10.1, curlStrength: 0.18, opacity: 0.74, fogDepth: 0.4, texIndex: 0, driftSpeed: 0.28, driftAmp: 0.24 },
  { id: 8, basePos: [-3.8, 0.7, -4.4], baseRot: [0.18, 0.22, -0.15], scale: [2.3, 3.0], seed: 11.4, curlStrength: 0.15, opacity: 0.6, fogDepth: 0.62, texIndex: 3, driftSpeed: 0.2, driftAmp: 0.3 },
  { id: 9, basePos: [3.2, -0.9, -4.8], baseRot: [-0.15, -0.2, 0.22], scale: [2.4, 3.1], seed: 12.8, curlStrength: 0.14, opacity: 0.58, fogDepth: 0.66, texIndex: 1, driftSpeed: 0.22, driftAmp: 0.28 },
  { id: 10, basePos: [0.2, 3.4, -5.6], baseRot: [0.26, 0.05, 0.4], scale: [2.2, 2.8], seed: 14.3, curlStrength: 0.16, opacity: 0.52, fogDepth: 0.74, texIndex: 2, driftSpeed: 0.18, driftAmp: 0.24 },
  { id: 11, basePos: [-1.4, -3.3, -5.9], baseRot: [-0.22, 0.14, -0.32], scale: [2.1, 2.75], seed: 15.9, curlStrength: 0.16, opacity: 0.5, fogDepth: 0.78, texIndex: 0, driftSpeed: 0.19, driftAmp: 0.24 },
  { id: 12, basePos: [5.4, 3.5, -6.4], baseRot: [0.14, -0.32, 0.26], scale: [2.2, 2.85], seed: 17.2, curlStrength: 0.15, opacity: 0.46, fogDepth: 0.84, texIndex: 1, driftSpeed: 0.17, driftAmp: 0.25 },
  { id: 13, basePos: [-5.6, -3.1, -6.8], baseRot: [-0.16, 0.34, -0.24], scale: [2.3, 2.95], seed: 18.6, curlStrength: 0.15, opacity: 0.44, fogDepth: 0.88, texIndex: 3, driftSpeed: 0.16, driftAmp: 0.25 },
];

interface FloatingScrapProps {
  config: ScrapConfig;
  texture: THREE.CanvasTexture;
  reducedMotion: boolean;
  geometry: THREE.PlaneGeometry;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  scrollProgressRef: React.MutableRefObject<number>;
}

function FloatingScrap({
  config,
  texture,
  reducedMotion,
  geometry,
  pointerRef,
  scrollProgressRef,
}: FloatingScrapProps) {
  const meshRef = useRef<THREE.Mesh>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uSeed: { value: config.seed },
      uCurlStrength: { value: config.curlStrength },
      uMotionScale: { value: reducedMotion ? 0.0 : 1.0 },
      uTexture: { value: texture },
      uRimColor: { value: new THREE.Color('#b02a2a') },
      uTintColor: { value: new THREE.Color('#fbf6ea') },
      uOpacity: { value: config.opacity },
      uFogDepth: { value: config.fogDepth },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [config.seed, config.curlStrength, config.opacity, config.fogDepth]
  );

  useEffect(() => {
    uniforms.uTexture.value = texture;
    uniforms.uMotionScale.value = reducedMotion ? 0.0 : 1.0;
  }, [texture, reducedMotion, uniforms]);

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: paperCurlVertexShader,
        fragmentShader: paperCurlFragmentShader,
        uniforms,
        side: THREE.DoubleSide,
        transparent: true,
        depthWrite: false,
      }),
    [uniforms]
  );

  useEffect(() => {
    return () => {
      material.dispose();
    };
  }, [material]);

  useFrame((state) => {
    const mesh = meshRef.current;
    if (!mesh) return;

    const elapsed = state.clock.getElapsedTime();
    if (!reducedMotion) {
      uniforms.uTime.value = elapsed;
    }

    const scroll = scrollProgressRef.current;
    const parallaxFactor = (1 - config.fogDepth * 0.7) * 0.35;
    const motionMult = reducedMotion ? 0 : 1;

    const targetX =
      config.basePos[0] +
      Math.sin(elapsed * config.driftSpeed + config.seed) * config.driftAmp * motionMult +
      pointerRef.current.x * parallaxFactor;
    const targetY =
      config.basePos[1] +
      Math.cos(elapsed * config.driftSpeed * 0.8 + config.seed) * config.driftAmp * motionMult +
      pointerRef.current.y * parallaxFactor * 0.65 +
      scroll * (1.1 + config.fogDepth);

    mesh.position.x = THREE.MathUtils.lerp(mesh.position.x, targetX, 0.06);
    mesh.position.y = THREE.MathUtils.lerp(mesh.position.y, targetY, 0.06);

    mesh.rotation.x =
      config.baseRot[0] + Math.sin(elapsed * 0.35 + config.seed) * 0.08 * motionMult;
    mesh.rotation.y =
      config.baseRot[1] +
      Math.cos(elapsed * 0.28 + config.seed) * 0.1 * motionMult +
      scroll * 0.22;
    mesh.rotation.z =
      config.baseRot[2] + Math.sin(elapsed * 0.22 + config.seed) * 0.06 * motionMult;
  });

  return (
    <mesh
      ref={meshRef}
      geometry={geometry}
      material={material}
      position={config.basePos}
      rotation={config.baseRot}
      scale={[config.scale[0], config.scale[1], 1]}
    />
  );
}

interface FrontPageMonolithProps {
  textures: THREE.CanvasTexture[];
  reducedMotion: boolean;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  scrollProgressRef: React.MutableRefObject<number>;
}

function FrontPageMonolith({
  textures,
  reducedMotion,
  pointerRef,
  scrollProgressRef,
}: FrontPageMonolithProps) {
  const groupRef = useRef<THREE.Group>(null);
  const sheetRefs = useRef<(THREE.Mesh | null)[]>([]);
  const stackGeometry = useMemo(() => new THREE.PlaneGeometry(2.85, 3.75, 16, 20), []);

  useEffect(() => {
    return () => {
      stackGeometry.dispose();
    };
  }, [stackGeometry]);

  useFrame((state) => {
    const group = groupRef.current;
    if (!group) return;

    const scroll = scrollProgressRef.current;
    const elapsed = state.clock.getElapsedTime();
    const motionMult = reducedMotion ? 0 : 1;

    const targetRotY = -0.34 + pointerRef.current.x * 0.24 - scroll * 0.55;
    const targetRotX = 0.08 - pointerRef.current.y * 0.16 + scroll * 0.18;
    const targetRotZ = -0.05 + Math.sin(elapsed * 0.4) * 0.02 * motionMult - scroll * 0.35;

    group.rotation.y = THREE.MathUtils.lerp(group.rotation.y, targetRotY, 0.07);
    group.rotation.x = THREE.MathUtils.lerp(group.rotation.x, targetRotX, 0.07);
    group.rotation.z = THREE.MathUtils.lerp(group.rotation.z, targetRotZ, 0.07);

    const targetPosY = 0.15 + Math.sin(elapsed * 0.6) * 0.08 * motionMult - scroll * 1.4;
    const targetPosZ = -0.6 - scroll * 2.4;
    group.position.y = THREE.MathUtils.lerp(group.position.y, targetPosY, 0.07);
    group.position.z = THREE.MathUtils.lerp(group.position.z, targetPosZ, 0.07);

    sheetRefs.current.forEach((sheet, idx) => {
      if (!sheet) return;
      const spread = 0.08 + scroll * 0.48;
      sheet.position.z = THREE.MathUtils.lerp(sheet.position.z, -idx * spread, 0.08);
      sheet.position.x = THREE.MathUtils.lerp(
        sheet.position.x,
        idx * (0.04 + scroll * 0.28),
        0.08
      );
      sheet.rotation.z = THREE.MathUtils.lerp(
        sheet.rotation.z,
        (idx - 1.5) * (0.025 + scroll * 0.14),
        0.08
      );
    });
  });

  return (
    <group ref={groupRef} position={[2.85, 0.15, -0.6]} rotation={[0.08, -0.34, -0.05]}>
      {Array.from({ length: 4 }).map((_, idx) => (
        <mesh
          key={idx}
          ref={(el) => {
            sheetRefs.current[idx] = el;
          }}
          geometry={stackGeometry}
          position={[idx * 0.04, -idx * 0.03, -idx * 0.08]}
          rotation={[0, 0, (idx - 1.5) * 0.025]}
        >
          <meshStandardMaterial
            map={textures[idx % textures.length]}
            side={THREE.DoubleSide}
            roughness={0.9}
            metalness={0.01}
            alphaTest={0.12}
            transparent
            opacity={1 - idx * 0.08}
          />
        </mesh>
      ))}
    </group>
  );
}

interface SceneContentProps {
  reducedMotion: boolean;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  scrollProgressRef: React.MutableRefObject<number>;
}

function SceneContent({
  reducedMotion,
  pointerRef,
  scrollProgressRef,
}: SceneContentProps) {
  const sharedGeometry = useMemo(() => new THREE.PlaneGeometry(1, 1, 14, 18), []);

  const textures = useMemo(() => {
    return [
      createNewsprintTexture({
        variant: 'frontpage',
        headline: 'GUJARATI VOICE RAG',
        kicker: '8-STAGE PIPELINE',
        stamp: 'NLP',
        seed: 1.7,
      }),
      createNewsprintTexture({
        variant: 'casefile',
        headline: 'ORBIT ATLAS 3D SKILL',
        kicker: '3,609 POSES BENCHMARK',
        stamp: 'THREE.JS',
        seed: 2.9,
      }),
      createNewsprintTexture({
        variant: 'classifieds',
        headline: 'JARVISE CPU ASSISTANT',
        kicker: '8-BIT FASTER-WHISPER',
        stamp: '98 TESTS',
        seed: 4.3,
      }),
      createNewsprintTexture({
        variant: 'editorial',
        headline: 'AGENTGUARD AI SCAN',
        kicker: 'SEMGREP & NEMOTRON',
        stamp: 'FASTAPI',
        seed: 6.1,
      }),
    ];
  }, []);

  useEffect(() => {
    return () => {
      textures.forEach((tex) => tex.dispose());
    };
  }, [textures]);

  useEffect(() => {
    return () => {
      sharedGeometry.dispose();
    };
  }, [sharedGeometry]);

  return (
    <>
      <ambientLight intensity={1.15} color="#fffaf0" />
      <directionalLight position={[6, 8, 7]} intensity={1.05} color="#fff2dc" />
      <pointLight position={[-6, -3, 4]} intensity={0.7} distance={18} color="#1b365d" />

      <FrontPageMonolith
        textures={textures}
        reducedMotion={reducedMotion}
        pointerRef={pointerRef}
        scrollProgressRef={scrollProgressRef}
      />

      {SCRAP_CONFIGS.map((config) => (
        <FloatingScrap
          key={config.id}
          config={config}
          texture={textures[config.texIndex % textures.length]}
          reducedMotion={reducedMotion}
          geometry={sharedGeometry}
          pointerRef={pointerRef}
          scrollProgressRef={scrollProgressRef}
        />
      ))}
    </>
  );
}

interface NewspaperSceneProps {
  reducedMotion: boolean;
}

export function NewspaperScene({ reducedMotion }: NewspaperSceneProps) {
  const [webglSupported] = useState(() => isWebGLAvailable());
  const [isTabHidden, setIsTabHidden] = useState(
    typeof document !== 'undefined' ? document.hidden : false
  );
  const pointerRef = useRef({ x: 0, y: 0 });
  const scrollProgressRef = useRef(0);

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      const ny = -((e.clientY / Math.max(window.innerHeight, 1)) * 2 - 1);
      pointerRef.current.x = nx;
      pointerRef.current.y = ny;
    };

    const handleScroll = () => {
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      scrollProgressRef.current = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
    };

    const handleVisibility = () => {
      setIsTabHidden(document.hidden);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    document.addEventListener('visibilitychange', handleVisibility);
    handleScroll();

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  if (!webglSupported) {
    return <WebGLFallbackBackdrop />;
  }

  return (
    <WebGLErrorBoundary fallback={<WebGLFallbackBackdrop />}>
      <div aria-hidden="true" className="fixed inset-0 pointer-events-none z-0">
        <Canvas
          dpr={[1, 2]}
          frameloop={isTabHidden ? 'demand' : 'always'}
          camera={{ position: [0, 0.1, 9.2], fov: 45 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
          }}
        >
          <SceneContent
            reducedMotion={reducedMotion}
            pointerRef={pointerRef}
            scrollProgressRef={scrollProgressRef}
          />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
