import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { createStudioEasel } from './createStudioEasel';

interface MorphBinding {
  mesh: THREE.Mesh;
  index: number;
}

function collectMorphBindings(root: THREE.Object3D, targetName: string): MorphBinding[] {
  const bindings: MorphBinding[] = [];
  root.traverse((obj) => {
    if (!(obj instanceof THREE.Mesh)) return;
    const dict = obj.morphTargetDictionary;
    if (dict && typeof dict[targetName] === 'number' && obj.morphTargetInfluences) {
      bindings.push({ mesh: obj, index: dict[targetName] });
    }
  });
  return bindings;
}

/**
 * Rotates `Brushes` and `Brush_Metal` geometries 180 degrees around their shared grip
 * midpoint in rest space so the ferrule and bristle tip face toward the easel canvas
 * rather than upside down toward the wrist/chin.
 */
function flipBrushMeshesInHand(root: THREE.Object3D): void {
  const brushMeshes: THREE.Mesh[] = [];
  root.traverse((obj) => {
    if (obj instanceof THREE.Mesh && (obj.name === 'Brushes' || obj.name === 'Brush_Metal')) {
      brushMeshes.push(obj);
    }
  });
  if (brushMeshes.length === 0) return;

  // Combined rest-pose midpoint & shaft axis across Brushes + Brush_Metal
  const combinedBox = new THREE.Box3();
  brushMeshes.forEach((m) => {
    m.geometry.computeBoundingBox();
    if (m.geometry.boundingBox) combinedBox.union(m.geometry.boundingBox);
  });
  const pivot = new THREE.Vector3();
  combinedBox.getCenter(pivot);

  // Brush shaft in rest space runs from (-0.551, 0.813, -0.083) to (-0.356, 0.748, 0.144)
  const shaftDir = new THREE.Vector3(0.195, -0.065, 0.227).normalize();
  const rotAxis = new THREE.Vector3().crossVectors(shaftDir, new THREE.Vector3(0, 1, 0)).normalize();

  const rotMatrix = new THREE.Matrix4()
    .makeTranslation(pivot.x, pivot.y, pivot.z)
    .multiply(new THREE.Matrix4().makeRotationAxis(rotAxis, Math.PI))
    .multiply(new THREE.Matrix4().makeTranslation(-pivot.x, -pivot.y, -pivot.z));

  brushMeshes.forEach((m) => {
    m.geometry.applyMatrix4(rotMatrix);
    m.geometry.computeBoundingBox();
    m.geometry.computeBoundingSphere();
  });
}

interface ArtistStudioCanvasProps {
  visitKey?: number;
  isReducedMotion: boolean;
  isLowPowerDevice: boolean;
  onModeChange?: (mode: 'painting' | 'waving') => void;
}

/**
 * Renders the rigged `character-artist.glb` beside a wooden studio easel & painted canvas.
 * Starts actively painting on entry, then gives a welcoming wave shortly after arrival
 * (and whenever `visitKey` increments or clicked) before returning to continuous painting.
 */
export function ArtistStudioCanvas({
  visitKey = 0,
  isReducedMotion,
  isLowPowerDevice,
  onModeChange,
}: ArtistStudioCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [hasError, setHasError] = useState(false);

  const onModeChangeRef = useRef(onModeChange);
  onModeChangeRef.current = onModeChange;

  const triggerWaveRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    if (visitKey > 0) {
      triggerWaveRef.current?.();
    }
  }, [visitKey]);

  useEffect(() => {
    if (isReducedMotion || isLowPowerDevice || hasError) return;
    const container = containerRef.current;
    if (!container) return;

    let disposed = false;
    let rafId = 0;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setHasError(true);
      return;
    }

    const width = container.clientWidth || 540;
    const height = container.clientHeight || 420;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(29, width / height, 0.1, 25);
    camera.position.set(0, 0.96, 4.65);
    camera.lookAt(0, 0.88, 0);

    const updateCameraForSize = (w: number, h: number) => {
      const aspect = w / Math.max(1, h);
      camera.aspect = aspect;
      camera.position.z = aspect < 1.05 ? 5.65 : 4.65;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    updateCameraForSize(width, height);

    // Studio IBL environment + balanced warm gallery lighting
    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();

    const hemiLight = new THREE.HemisphereLight(0xfff9f4, 0xd8d5cf, 0.72);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff8f0, 1.85);
    keyLight.position.set(2.5, 3.8, 3.6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xe0e7ff, 0.9);
    rimLight.position.set(-2.6, 2.6, -2.2);
    scene.add(rimLight);

    const accentFill = new THREE.DirectionalLight(0xe85d04, 0.35);
    accentFill.position.set(2.0, 1.1, -1.8);
    scene.add(accentFill);

    // Soft studio ground shadow underneath easel + artist
    const shadowCanvas = document.createElement('canvas');
    shadowCanvas.width = 128;
    shadowCanvas.height = 128;
    const sctx = shadowCanvas.getContext('2d');
    if (sctx) {
      const grad = sctx.createRadialGradient(64, 64, 10, 64, 64, 60);
      grad.addColorStop(0, 'rgba(10, 10, 10, 0.22)');
      grad.addColorStop(0.65, 'rgba(10, 10, 10, 0.07)');
      grad.addColorStop(1, 'rgba(10, 10, 10, 0)');
      sctx.fillStyle = grad;
      sctx.fillRect(0, 0, 128, 128);
    }
    const shadowTex = new THREE.CanvasTexture(shadowCanvas);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
    });
    const shadowGeo = new THREE.PlaneGeometry(1.9, 0.95);
    const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
    shadowMesh.rotation.x = -Math.PI / 2;
    shadowMesh.position.set(-0.04, 0.003, 0.04);

    const stageGroup = new THREE.Group();
    stageGroup.add(shadowMesh);
    scene.add(stageGroup);

    // Left-center wooden A-frame easel & painted canvas angled cleanly toward camera + artist
    const easel = createStudioEasel();
    easel.group.position.set(-0.34, 0, 0.05);
    easel.group.rotation.y = 0.62;
    stageGroup.add(easel.group);

    // Render easel immediately so frame 0 has no pop/flash while GLB loads
    renderer.render(scene, camera);

    const PAINT_YAW = -1.08;
    const WAVE_YAW = 0.08;
    const ARRIVAL_PAINT_DELAY = 0.85;

    let mixer: THREE.AnimationMixer | null = null;
    let activeAction: THREE.AnimationAction | null = null;
    const actionsByName = new Map<string, THREE.AnimationAction>();
    let loadedRoot: THREE.Object3D | null = null;

    let hipsBone: THREE.Object3D | undefined;
    let spineBone: THREE.Object3D | undefined;
    let spine1Bone: THREE.Object3D | undefined;
    let spine2Bone: THREE.Object3D | undefined;
    let neckBone: THREE.Object3D | undefined;
    let headBone: THREE.Object3D | undefined;

    let smileBindings: MorphBinding[] = [];
    let browsUpBindings: MorphBinding[] = [];
    let blinkBindings: MorphBinding[] = [];

    const identityQuat = new THREE.Quaternion(0, 0, 0, 1);

    let studioMode: 'painting' | 'waving' = 'painting';
    let arrivalWavePending = true;
    let arrivalPaintElapsed = 0;
    let currentYaw = PAINT_YAW;
    let currentSmile = 0.25;
    let currentBrows = 0.08;
    let nextBlinkAt = 2.2;
    let blinkProgress = -1;

    const playClip = (clipName: string, fadeSeconds = 0.35) => {
      if (!mixer) return;
      const nextAction = actionsByName.get(clipName) ?? actionsByName.get('Idle');
      if (!nextAction || nextAction === activeAction) return;

      const isOneShot = clipName === 'Wave';
      nextAction.reset();
      if (isOneShot) {
        nextAction.setLoop(THREE.LoopOnce, 1);
        nextAction.clampWhenFinished = true;
      } else {
        nextAction.setLoop(THREE.LoopRepeat, Infinity);
      }

      if (activeAction) {
        nextAction.play();
        activeAction.crossFadeTo(nextAction, fadeSeconds, true);
      } else {
        nextAction.play();
      }
      activeAction = nextAction;
    };

    const startWave = () => {
      if (!mixer || !loadedRoot) return;
      arrivalWavePending = false;
      studioMode = 'waving';
      onModeChangeRef.current?.('waving');
      playClip('Wave', 0.3);
    };

    triggerWaveRef.current = () => {
      if (loadedRoot && mixer) {
        startWave();
      }
    };

    const loader = new GLTFLoader();
    loader.load(
      './character-artist.glb',
      (gltf) => {
        if (disposed) return;

        loadedRoot = gltf.scene;
        flipBrushMeshesInHand(loadedRoot);
        loadedRoot.position.set(0.32, 0, -0.04);
        loadedRoot.rotation.set(0, PAINT_YAW, 0);
        stageGroup.add(loadedRoot);

        hipsBone = loadedRoot.getObjectByName('Hips');
        spineBone = loadedRoot.getObjectByName('Spine');
        spine1Bone = loadedRoot.getObjectByName('Spine1');
        spine2Bone = loadedRoot.getObjectByName('Spine2');
        neckBone = loadedRoot.getObjectByName('Neck');
        headBone = loadedRoot.getObjectByName('Head');

        smileBindings = collectMorphBindings(loadedRoot, 'Smile');
        browsUpBindings = collectMorphBindings(loadedRoot, 'BrowsUp');
        blinkBindings = collectMorphBindings(loadedRoot, 'Blink');

        mixer = new THREE.AnimationMixer(loadedRoot);
        gltf.animations.forEach((clip) => {
          actionsByName.set(clip.name, mixer!.clipAction(clip));
        });

        mixer.addEventListener('finished', (e) => {
          if (e.action.getClip().name === 'Wave') {
            studioMode = 'painting';
            onModeChangeRef.current?.('painting');
            playClip('Paint', 0.4);
          }
        });

        arrivalWavePending = true;
        arrivalPaintElapsed = 0;
        studioMode = 'painting';
        onModeChangeRef.current?.('painting');
        playClip('Paint', 0.15);
        mixer.update(0.15);
        renderer.render(scene, camera);
      },
      undefined,
      () => {
        if (!disposed) setHasError(true);
      },
    );

    const handleResize = () => {
      if (!container || disposed) return;
      updateCameraForSize(container.clientWidth || 540, container.clientHeight || 420);
    };

    const resizeObserver =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(handleResize) : null;
    resizeObserver?.observe(container);

    const clock = new THREE.Clock();
    let elapsed = 0;

    const animate = () => {
      if (disposed) return;
      rafId = window.requestAnimationFrame(animate);

      const delta = Math.min(clock.getDelta(), 0.05);
      elapsed += delta;

      if (mixer) {
        mixer.update(delta);
      }

      if (loadedRoot) {
        // Show artist painting on arrival, then wave shortly after landing on Art page
        if (arrivalWavePending && studioMode === 'painting') {
          arrivalPaintElapsed += delta;
          if (arrivalPaintElapsed >= ARRIVAL_PAINT_DELAY) {
            startWave();
          }
        }

        const targetYaw = studioMode === 'waving' ? WAVE_YAW : PAINT_YAW;
        currentYaw += (targetYaw - currentYaw) * Math.min(1, delta * 7.5);
        loadedRoot.rotation.y = currentYaw;
      }

      // Lock torso & head straight forward during Wave (removes clip yaw/tilt)
      const isWaving = studioMode === 'waving';
      if (isWaving) {
        hipsBone?.quaternion.copy(identityQuat);
        spineBone?.quaternion.copy(identityQuat);
        spine1Bone?.quaternion.copy(identityQuat);
        spine2Bone?.quaternion.copy(identityQuat);
        neckBone?.quaternion.copy(identityQuat);
        headBone?.quaternion.copy(identityQuat);
      }

      // Subtle facial expression transitions & natural blink
      const targetSmile = isWaving ? 0.68 : 0.24;
      const targetBrows = isWaving ? 0.26 : 0.08;
      currentSmile += (targetSmile - currentSmile) * 0.08;
      currentBrows += (targetBrows - currentBrows) * 0.08;

      smileBindings.forEach((b) => {
        if (b.mesh.morphTargetInfluences) b.mesh.morphTargetInfluences[b.index] = currentSmile;
      });
      browsUpBindings.forEach((b) => {
        if (b.mesh.morphTargetInfluences) b.mesh.morphTargetInfluences[b.index] = currentBrows;
      });

      if (elapsed >= nextBlinkAt && blinkProgress < 0) {
        blinkProgress = 0;
      }
      let blinkWeight = 0;
      if (blinkProgress >= 0) {
        blinkProgress += delta / 0.16;
        if (blinkProgress >= 1) {
          blinkProgress = -1;
          nextBlinkAt = elapsed + 2.8 + Math.random() * 2.4;
          blinkWeight = 0;
        } else {
          blinkWeight = Math.sin(blinkProgress * Math.PI);
        }
      }
      blinkBindings.forEach((b) => {
        if (b.mesh.morphTargetInfluences) b.mesh.morphTargetInfluences[b.index] = blinkWeight;
      });

      renderer.render(scene, camera);
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      disposed = true;
      window.cancelAnimationFrame(rafId);
      resizeObserver?.disconnect();
      mixer?.stopAllAction();

      if (loadedRoot) {
        loadedRoot.traverse((obj) => {
          if (obj instanceof THREE.Mesh) {
            obj.geometry.dispose();
            const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
            mats.forEach((m) => m.dispose());
          }
        });
      }

      easel.dispose();
      shadowGeo.dispose();
      shadowMat.dispose();
      shadowTex.dispose();
      envTarget.dispose();
      pmrem.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [isReducedMotion, isLowPowerDevice, hasError]);

  if (isReducedMotion || isLowPowerDevice || hasError) {
    return (
      <div className="w-full h-full flex items-center justify-center rounded-2xl border border-[#0A0A0A]/10 bg-white/70 p-6 text-center">
        <div>
          <span className="inline-block w-2 h-2 rounded-full bg-[#E85D04] mb-2" />
          <p className="font-mono text-[11px] uppercase tracking-widest text-[#6E6A63]">
            Studio Easel &amp; Ink Practice
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      aria-label="Jishnu Shaji 3D artist painting at studio easel — click to wave"
      className="relative w-full h-full cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E85D04] rounded-2xl"
      role="button"
      tabIndex={0}
      onClick={() => triggerWaveRef.current?.()}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          triggerWaveRef.current?.();
        }
      }}
    >
      <div ref={containerRef} className="absolute inset-0 w-full h-full" />
    </div>
  );
}
