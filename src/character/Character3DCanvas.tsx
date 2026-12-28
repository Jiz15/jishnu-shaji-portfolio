import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import {
  CHARACTER_STATE_CAPABILITIES,
  type CharacterAnimationState,
  type Vector3Like,
} from './characterTypes';
import { createDesignerChair } from './createDesignerChair';

interface Character3DCanvasProps {
  modelUrl: string;
  animationState: CharacterAnimationState;
  dampedTilt: { rx: number; ry: number };
  position: Vector3Like;
  rotation: Vector3Like;
  scale: number;
  scrollY?: number;
  chairMode?: boolean;
  entranceKey?: number;
  onModelReady: () => void;
  onModelError: () => void;
  onWaveFinished?: () => void;
  onEntranceFinished?: () => void;
}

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

function smoothStep01(t: number): number {
  const x = Math.max(0, Math.min(1, t));
  return x * x * (3 - 2 * x);
}

/**
 * Renders `character.glb` inside a studio-lit Three.js WebGL canvas.
 * When `chairMode` is active, places a minimalist architectural studio chair at center
 * and choreographs: walk from left side -> turn front -> sit smoothly -> seated idle/wave.
 */
export function Character3DCanvas({
  modelUrl,
  animationState,
  dampedTilt,
  position,
  rotation,
  scale,
  scrollY = 0,
  chairMode = true,
  entranceKey = 0,
  onModelReady,
  onModelError,
  onWaveFinished,
  onEntranceFinished,
}: Character3DCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  const tiltRef = useRef(dampedTilt);
  const positionRef = useRef(position);
  const rotationRef = useRef(rotation);
  const scaleRef = useRef(scale);
  const scrollYRef = useRef(scrollY);
  const stateRef = useRef(animationState);
  const chairModeRef = useRef(chairMode);
  const onWaveFinishedRef = useRef(onWaveFinished);
  const onEntranceFinishedRef = useRef(onEntranceFinished);
  const switchClipRef = useRef<((clipName: string) => void) | null>(null);
  const resetEntranceRef = useRef<(() => void) | null>(null);

  tiltRef.current = dampedTilt;
  positionRef.current = position;
  rotationRef.current = rotation;
  scaleRef.current = scale;
  scrollYRef.current = scrollY;
  stateRef.current = animationState;
  chairModeRef.current = chairMode;
  onWaveFinishedRef.current = onWaveFinished;
  onEntranceFinishedRef.current = onEntranceFinished;

  // Respond to external animation state triggers (e.g., Wave on click) once seated/idle
  useEffect(() => {
    const meta = CHARACTER_STATE_CAPABILITIES[animationState];
    if (animationState === 'greeting' || animationState === 'goodbye') {
      switchClipRef.current?.(meta.clipName);
    } else {
      switchClipRef.current?.(meta.clipName);
    }
  }, [animationState]);

  // Replay walk-in -> sit entrance when entranceKey increments
  useEffect(() => {
    if (entranceKey > 0) {
      resetEntranceRef.current?.();
    }
  }, [entranceKey]);

  useEffect(() => {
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
      onModelError();
      return;
    }

    const updateCameraForSize = (w: number, h: number) => {
      const aspect = w / Math.max(1, h);
      camera.aspect = aspect;
      camera.position.z = aspect < 1.15 ? 5.35 : 4.45;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 440;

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
    camera.position.set(0, 0.96, 4.45);
    camera.lookAt(0, 0.84, 0);
    updateCameraForSize(width, height);

    // Studio IBL environment + 3-point portrait lighting
    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();

    const hemiLight = new THREE.HemisphereLight(0xfff9f4, 0xd8d5cf, 0.68);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff8f0, 1.8);
    keyLight.position.set(2.3, 3.6, 3.4);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xe0e7ff, 0.95);
    rimLight.position.set(-2.5, 2.6, -2.5);
    scene.add(rimLight);

    const accentFill = new THREE.DirectionalLight(0xe85d04, 0.35);
    accentFill.position.set(2.2, 1.0, -2.0);
    scene.add(accentFill);

    // Soft studio contact shadow disc beneath chair & character
    const shadowCanvas = document.createElement('canvas');
    shadowCanvas.width = 128;
    shadowCanvas.height = 128;
    const sctx = shadowCanvas.getContext('2d');
    if (sctx) {
      const grad = sctx.createRadialGradient(64, 64, 10, 64, 64, 60);
      grad.addColorStop(0, 'rgba(10, 10, 10, 0.24)');
      grad.addColorStop(0.6, 'rgba(10, 10, 10, 0.08)');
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
    const shadowGeo = new THREE.PlaneGeometry(1.5, 0.85);
    const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
    shadowMesh.rotation.x = -Math.PI / 2;
    shadowMesh.position.set(0, 0.003, 0.02);

    const stageGroup = new THREE.Group();
    stageGroup.add(shadowMesh);
    scene.add(stageGroup);

    // Straight front-facing minimalist studio chair centered in hero stage
    const SEATED_YAW = 0;
    const chair = createDesignerChair();
    chair.group.position.set(0, 0, -0.04);
    chair.group.rotation.y = SEATED_YAW;
    chair.group.visible = chairMode;
    stageGroup.add(chair.group);

    let mixer: THREE.AnimationMixer | null = null;
    let activeAction: THREE.AnimationAction | null = null;
    const actionsByName = new Map<string, THREE.AnimationAction>();

    let hipsBone: THREE.Object3D | undefined;
    let spineBone: THREE.Object3D | undefined;
    let spine1Bone: THREE.Object3D | undefined;
    let spine2Bone: THREE.Object3D | undefined;
    let neckBone: THREE.Object3D | undefined;
    let headBone: THREE.Object3D | undefined;
    let leftUpLegBone: THREE.Object3D | undefined;
    let leftLegBone: THREE.Object3D | undefined;
    let leftFootBone: THREE.Object3D | undefined;
    let rightUpLegBone: THREE.Object3D | undefined;
    let rightLegBone: THREE.Object3D | undefined;
    let rightFootBone: THREE.Object3D | undefined;
    let leftArmBone: THREE.Object3D | undefined;
    let leftForeArmBone: THREE.Object3D | undefined;
    let leftHandBone: THREE.Object3D | undefined;
    let rightArmBone: THREE.Object3D | undefined;
    let rightForeArmBone: THREE.Object3D | undefined;
    let rightHandBone: THREE.Object3D | undefined;
    let fingerBones: THREE.Object3D[] = [];

    let smileBindings: MorphBinding[] = [];
    let browsUpBindings: MorphBinding[] = [];
    let blinkBindings: MorphBinding[] = [];

    const eulerScratch = new THREE.Euler(0, 0, 0, 'YXZ');
    const quatScratch = new THREE.Quaternion();

    // Target seated bone poses: each hand resting cleanly above its own thigh (zero overlap)
    const sitHipsQuat = new THREE.Quaternion(0, 0, 0, 1);
    const sitSpineQuat = new THREE.Quaternion().setFromEuler(new THREE.Euler(0.06, 0, 0, 'YXZ'));
    const sitIdentityQuat = new THREE.Quaternion(0, 0, 0, 1);
    const sitLeftUpLegQuat = new THREE.Quaternion().setFromEuler(
      new THREE.Euler(-1.46, 0.05, -0.04, 'YXZ'),
    );
    const sitRightUpLegQuat = new THREE.Quaternion().setFromEuler(
      new THREE.Euler(-1.46, -0.05, 0.04, 'YXZ'),
    );
    const sitLegQuat = new THREE.Quaternion().setFromEuler(new THREE.Euler(1.46, 0, 0, 'YXZ'));
    const sitFootQuat = new THREE.Quaternion().setFromEuler(new THREE.Euler(-0.04, 0, 0, 'YXZ'));
    const sitLeftArmQuat = new THREE.Quaternion().setFromEuler(
      new THREE.Euler(-0.15, 0.0, -0.72, 'YXZ'),
    );
    const sitRightArmQuat = new THREE.Quaternion().setFromEuler(
      new THREE.Euler(-0.15, 0.0, 0.72, 'YXZ'),
    );
    const sitLeftForeArmQuat = new THREE.Quaternion().setFromEuler(
      new THREE.Euler(-0.75, -0.15, -0.18, 'YXZ'),
    );
    const sitRightForeArmQuat = new THREE.Quaternion().setFromEuler(
      new THREE.Euler(-0.75, 0.15, 0.18, 'YXZ'),
    );
    const sitLeftHandQuat = new THREE.Quaternion().setFromEuler(
      new THREE.Euler(0.15, 0.0, -0.1, 'YXZ'),
    );
    const sitRightHandQuat = new THREE.Quaternion().setFromEuler(
      new THREE.Euler(0.15, 0.0, 0.1, 'YXZ'),
    );
    const sitFingerCurlQuat = new THREE.Quaternion().setFromEuler(
      new THREE.Euler(0.32, 0, 0, 'YXZ'),
    );

    let currentSmile = 0.22;
    let currentBrows = 0.05;
    let nextBlinkAt = 2.4;
    let blinkProgress = -1;

    // Entrance choreography state: Walk in -> Turn front -> Stand in front of chair (sit driven by scroll)
    let entranceElapsed = 0;
    let entrancePhase: 'walk' | 'turn' | 'ready' = chairMode ? 'walk' : 'ready';
    let currentSitBlend = 0;

    const playClip = (clipName: string, fadeSeconds = 0.3) => {
      if (!mixer) return;
      const nextAction = actionsByName.get(clipName) ?? actionsByName.get('Idle');
      if (!nextAction || nextAction === activeAction) return;

      const isOneShot = clipName === 'Wave' || clipName === 'ThumbsUp';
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

    switchClipRef.current = (clipName: string) => {
      // Allow Wave/Idle triggering once past walk-in, or force immediately if requested
      if (entrancePhase === 'walk' && clipName === 'Idle') return;
      playClip(clipName, 0.32);
    };

    const WALK_START_X = -1.95;

    resetEntranceRef.current = () => {
      entranceElapsed = 0;
      currentSitBlend = 0;
      entrancePhase = chairModeRef.current ? 'walk' : 'ready';
      if (loadedRoot && chairModeRef.current) {
        loadedRoot.position.set(WALK_START_X, 0, 0.24);
        loadedRoot.rotation.set(0, Math.PI / 2, 0);
        playClip('Walk', 0.2);
      }
    };

    const loader = new GLTFLoader();
    let loadedRoot: THREE.Object3D | null = null;

    loader.load(
      modelUrl,
      (gltf) => {
        if (disposed) return;

        loadedRoot = gltf.scene;
        stageGroup.add(loadedRoot);

        hipsBone = loadedRoot.getObjectByName('Hips');
        spineBone = loadedRoot.getObjectByName('Spine');
        spine1Bone = loadedRoot.getObjectByName('Spine1');
        spine2Bone = loadedRoot.getObjectByName('Spine2');
        neckBone = loadedRoot.getObjectByName('Neck');
        headBone = loadedRoot.getObjectByName('Head');
        leftUpLegBone = loadedRoot.getObjectByName('LeftUpLeg');
        leftLegBone = loadedRoot.getObjectByName('LeftLeg');
        leftFootBone = loadedRoot.getObjectByName('LeftFoot');
        rightUpLegBone = loadedRoot.getObjectByName('RightUpLeg');
        rightLegBone = loadedRoot.getObjectByName('RightLeg');
        rightFootBone = loadedRoot.getObjectByName('RightFoot');
        leftArmBone = loadedRoot.getObjectByName('LeftArm');
        leftForeArmBone = loadedRoot.getObjectByName('LeftForeArm');
        leftHandBone = loadedRoot.getObjectByName('LeftHand');
        rightArmBone = loadedRoot.getObjectByName('RightArm');
        rightForeArmBone = loadedRoot.getObjectByName('RightForeArm');
        rightHandBone = loadedRoot.getObjectByName('RightHand');
        fingerBones = [
          'LeftHandIndex1',
          'LeftHandMiddle1',
          'LeftHandRing1',
          'LeftHandPinky1',
          'RightHandIndex1',
          'RightHandMiddle1',
          'RightHandRing1',
          'RightHandPinky1',
        ]
          .map((n) => loadedRoot!.getObjectByName(n))
          .filter((b): b is THREE.Object3D => Boolean(b));

        smileBindings = collectMorphBindings(loadedRoot, 'Smile');
        browsUpBindings = collectMorphBindings(loadedRoot, 'BrowsUp');
        blinkBindings = collectMorphBindings(loadedRoot, 'Blink');

        mixer = new THREE.AnimationMixer(loadedRoot);
        gltf.animations.forEach((clip) => {
          actionsByName.set(clip.name, mixer!.clipAction(clip));
        });

        mixer.addEventListener('finished', (e) => {
          const finishedClipName = e.action.getClip().name;
          if (finishedClipName === 'Wave') {
            playClip('Idle', 0.35);
            onWaveFinishedRef.current?.();
          }
        });

        if (chairModeRef.current) {
          entranceElapsed = 0;
          currentSitBlend = 0;
          entrancePhase = 'walk';
          loadedRoot.position.set(WALK_START_X, 0, 0.24);
          loadedRoot.rotation.set(0, Math.PI / 2, 0);
          playClip('Walk', 0.15);
        } else {
          entrancePhase = 'ready';
          playClip('Idle', 0.15);
        }

        mixer.update(0);
        renderer.render(scene, camera);
        onModelReady();
      },
      undefined,
      () => {
        if (!disposed) onModelError();
      },
    );

    const handleResize = () => {
      if (!container || disposed) return;
      const w = container.clientWidth || 640;
      const h = container.clientHeight || 440;
      updateCameraForSize(w, h);
    };

    const resizeObserver =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(handleResize) : null;
    resizeObserver?.observe(container);

    const clock = new THREE.Clock();
    let elapsed = 0;

    const applyBoneOffset = (bone: THREE.Object3D | undefined, pitch: number, yaw: number) => {
      if (!bone) return;
      eulerScratch.set(pitch, yaw, 0, 'YXZ');
      quatScratch.setFromEuler(eulerScratch);
      bone.quaternion.multiply(quatScratch);
    };

    const WALK_END = 1.85;
    const TURN_END = 2.45;

    const animate = () => {
      if (disposed) return;
      rafId = window.requestAnimationFrame(animate);

      const delta = Math.min(clock.getDelta(), 0.05);
      elapsed += delta;

      if (mixer) {
        mixer.update(delta);
      }

      // Compute entrance walk -> turn -> stand in front of chair; scroll drives sit/stand
      if (loadedRoot && chairModeRef.current) {
        entranceElapsed += delta;

        if (entranceElapsed < WALK_END) {
          entrancePhase = 'walk';
          currentSitBlend = 0;
          const p = smoothStep01(entranceElapsed / WALK_END);
          loadedRoot.position.x = THREE.MathUtils.lerp(WALK_START_X, 0, p);
          loadedRoot.position.z = 0.24;
          loadedRoot.rotation.y = Math.PI / 2;
        } else if (entranceElapsed < TURN_END) {
          if (entrancePhase === 'walk') {
            entrancePhase = 'turn';
            playClip('Idle', 0.32);
          }
          currentSitBlend = 0;
          const p = smoothStep01((entranceElapsed - WALK_END) / (TURN_END - WALK_END));
          loadedRoot.position.x = 0;
          loadedRoot.position.z = THREE.MathUtils.lerp(0.24, 0.19, p);
          loadedRoot.rotation.y = THREE.MathUtils.lerp(Math.PI / 2, SEATED_YAW, p);
        } else {
          if (entrancePhase !== 'ready') {
            entrancePhase = 'ready';
            onEntranceFinishedRef.current?.();
          }
          const targetSit = smoothStep01((scrollYRef.current - 24) / 130);
          currentSitBlend += (targetSit - currentSitBlend) * Math.min(1, delta * 9);
          if (Math.abs(targetSit - currentSitBlend) < 0.002) {
            currentSitBlend = targetSit;
          }
          loadedRoot.position.set(0, 0, THREE.MathUtils.lerp(0.19, 0.02, currentSitBlend));
          loadedRoot.rotation.set(0, SEATED_YAW, 0);
        }
      }
      const sitBlend = currentSitBlend;

      // Apply external scroll/stage position and scale (never rotate when chairMode is active)
      const pos = positionRef.current;
      const rot = rotationRef.current;
      const t = tiltRef.current;
      const s = scaleRef.current;

      stageGroup.position.set(pos.x * 0.002, -pos.y * 0.0025, pos.z * 0.002);
      if (chairModeRef.current) {
        stageGroup.rotation.set(0, 0, 0);
      } else {
        stageGroup.rotation.set(
          THREE.MathUtils.degToRad(rot.x * 0.35),
          THREE.MathUtils.degToRad(rot.y * 0.85),
          THREE.MathUtils.degToRad(rot.z),
        );
      }
      stageGroup.scale.setScalar(s);

      // Apply procedural seated posture blend AFTER mixer.update(delta)
      const st = stateRef.current;
      const isWaving = st === 'greeting' || st === 'goodbye';

      if (sitBlend > 0) {
        if (hipsBone) {
          hipsBone.position.y = THREE.MathUtils.lerp(hipsBone.position.y, 0.485, sitBlend);
          hipsBone.position.z = THREE.MathUtils.lerp(hipsBone.position.z, -0.02, sitBlend);
          hipsBone.quaternion.slerp(sitHipsQuat, sitBlend);
        }
        leftUpLegBone?.quaternion.slerp(sitLeftUpLegQuat, sitBlend);
        rightUpLegBone?.quaternion.slerp(sitRightUpLegQuat, sitBlend);
        leftLegBone?.quaternion.slerp(sitLegQuat, sitBlend);
        rightLegBone?.quaternion.slerp(sitLegQuat, sitBlend);
        leftFootBone?.quaternion.slerp(sitFootQuat, sitBlend);
        rightFootBone?.quaternion.slerp(sitFootQuat, sitBlend);

        if (!isWaving) {
          applyBoneOffset(spineBone, 0.06 * sitBlend, 0);
        }

        // Separate hands resting cleanly above each thigh (keep right arm free when waving)
        if (!isWaving) {
          leftArmBone?.quaternion.slerp(sitLeftArmQuat, sitBlend);
          leftForeArmBone?.quaternion.slerp(sitLeftForeArmQuat, sitBlend);
          leftHandBone?.quaternion.slerp(sitLeftHandQuat, sitBlend);
          rightArmBone?.quaternion.slerp(sitRightArmQuat, sitBlend);
          rightForeArmBone?.quaternion.slerp(sitRightForeArmQuat, sitBlend);
          rightHandBone?.quaternion.slerp(sitRightHandQuat, sitBlend);
          fingerBones.forEach((b) => b.quaternion.slerp(sitFingerCurlQuat, sitBlend));
        } else {
          leftArmBone?.quaternion.slerp(sitLeftArmQuat, sitBlend);
          leftForeArmBone?.quaternion.slerp(sitLeftForeArmQuat, sitBlend);
          leftHandBone?.quaternion.slerp(sitLeftHandQuat, sitBlend);
        }
      }

      // Lock torso straight forward when waving (both standing and seated, removing Wave clip yaw/tilt)
      if (isWaving) {
        hipsBone?.quaternion.copy(sitIdentityQuat);
        if (spineBone) {
          spineBone.quaternion.copy(sitIdentityQuat).slerp(sitSpineQuat, sitBlend);
        }
        spine1Bone?.quaternion.copy(sitIdentityQuat);
        spine2Bone?.quaternion.copy(sitIdentityQuat);
      }

      // Subtle neck/head cursor follow only (never twist torso; zero rotation while waving)
      const baseYaw = st === 'looking-left' ? -0.35 : st === 'looking-right' ? 0.35 : 0;
      const basePitch = st === 'thinking' ? 0.09 : 0;

      const cursorWeight = entrancePhase === 'walk' || isWaving ? 0 : 1;
      const cursorYaw = THREE.MathUtils.degToRad(t.ry * 1.15) * cursorWeight + baseYaw;
      const cursorPitch = THREE.MathUtils.degToRad(-t.rx * 0.9) * cursorWeight + basePitch;

      if (isWaving) {
        neckBone?.quaternion.copy(sitIdentityQuat);
        headBone?.quaternion.copy(sitIdentityQuat);
      } else {
        applyBoneOffset(neckBone, cursorPitch * 0.35, cursorYaw * 0.4);
        applyBoneOffset(headBone, cursorPitch * 0.55, cursorYaw * 0.65);
      }

      // Smooth facial morph targets: Smile, BrowsUp, and periodic Blink
      const targetSmile =
        isWaving ? 0.68 : st === 'presenting' ? 0.4 : sitBlend > 0.5 ? 0.26 : 0.2;
      const targetBrows =
        isWaving || st === 'thinking' ? 0.28 : st === 'presenting' ? 0.18 : 0.05;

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

      chair.dispose();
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
  }, [modelUrl, onModelReady, onModelError]);

  return <div ref={containerRef} className="absolute inset-0 w-full h-full" />;
}
