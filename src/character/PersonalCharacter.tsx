import { useCallback, useState } from 'react';
import { Character3DCanvas } from './Character3DCanvas';
import type { CharacterControllerConfig, CharacterPoseFrame } from './characterTypes';

export interface PersonalCharacterProps extends CharacterControllerConfig {
  poseFrame: CharacterPoseFrame;
  isWaveActive: boolean;
  isReducedMotion: boolean;
  isLowPowerDevice: boolean;
  dampedTilt: { rx: number; ry: number };
  scrollY?: number;
  chairMode?: boolean;
  entranceKey?: number;
  onActivate?: () => void;
  onWaveFinished?: () => void;
  onEntranceFinished?: () => void;
  ariaLabel?: string;
}

/**
 * Reusable personal character renderer.
 * Uses the rigged `character.glb` 3D model on WebGL-capable desktop devices,
 * with instant `./sculpture.jpg` poster loading and lightweight static fallback
 * for reduced-motion or low-power/mobile environments.
 */
export function PersonalCharacter({
  position = {},
  scale = 1,
  rotation = {},
  animationState = 'idle',
  transitionDurationMs = 220,
  visible = true,
  isReducedMotion,
  isLowPowerDevice,
  dampedTilt,
  scrollY = 0,
  chairMode = true,
  entranceKey = 0,
  onActivate,
  onWaveFinished,
  onEntranceFinished,
  ariaLabel,
}: PersonalCharacterProps) {
  const [, setIsModelReady] = useState(false);
  const [hasModelError, setHasModelError] = useState(false);

  const handleModelReady = useCallback(() => setIsModelReady(true), []);
  const handleModelError = useCallback(() => setHasModelError(true), []);

  if (!visible) return null;

  const posX = position.x ?? 0;
  const posY = position.y ?? 0;
  const posZ = position.z ?? 0;

  const rotX = (rotation.x ?? 0) + dampedTilt.rx;
  const rotY = (rotation.y ?? 0) + dampedTilt.ry;
  const rotZ = rotation.z ?? 0;

  const shouldRender3D = !isReducedMotion && !isLowPowerDevice && !hasModelError;

  const resolvedAriaLabel =
    ariaLabel ??
    (onActivate
      ? 'Jishnu Shaji 3D character — click to wave'
      : 'Jishnu Shaji personal character');

  return (
    <div
      aria-label={resolvedAriaLabel}
      role={onActivate ? 'button' : undefined}
      tabIndex={onActivate ? 0 : undefined}
      onClick={onActivate}
      onKeyDown={
        onActivate
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onActivate();
              }
            }
          : undefined
      }
      className={`relative w-full max-w-[680px] h-[380px] sm:h-[450px] ease-out ${
        onActivate
          ? 'cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E85D04] rounded-2xl'
          : ''
      }`}
      style={{
        transitionProperty: 'transform, opacity',
        transitionDuration: isReducedMotion ? '0ms' : `${transitionDurationMs}ms`,
        transform: shouldRender3D
          ? `translate3d(0px, ${posY * 0.35}px, 0px) scale(${scale})`
          : `translate3d(${posX}px, ${posY}px, ${posZ}px) scale(${scale}) rotateX(${rotX}deg) rotateY(${rotY}deg) rotateZ(${rotZ}deg)`,
      }}
    >
      {/* Static fallback only when 3D is disabled (reduced-motion, low-power/mobile, or WebGL error) */}
      {!shouldRender3D && (
        <img
          alt="Stylized portrait of Jishnu Shaji"
          className="absolute inset-0 w-full h-full object-contain object-center mix-blend-multiply select-none"
          height={450}
          src="./sculpture.jpg"
          style={{
            maskImage: 'radial-gradient(ellipse 46% 80% at 50% 50%, black 50%, transparent 100%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 46% 80% at 50% 50%, black 50%, transparent 100%)',
          }}
          width={680}
        />
      )}

      {/* Interactive rigged 3D character + designer chair canvas (chair renders immediately without image flash) */}
      {shouldRender3D && (
        <div className="absolute inset-0 w-full h-full">
          <Character3DCanvas
            animationState={animationState}
            chairMode={chairMode}
            dampedTilt={dampedTilt}
            entranceKey={entranceKey}
            modelUrl="./character.glb"
            position={{ x: posX, y: posY, z: posZ }}
            rotation={{ x: rotation.x ?? 0, y: rotation.y ?? 0, z: rotZ }}
            scale={1}
            scrollY={scrollY}
            onEntranceFinished={onEntranceFinished}
            onModelError={handleModelError}
            onModelReady={handleModelReady}
            onWaveFinished={onWaveFinished}
          />
        </div>
      )}
    </div>
  );
}
