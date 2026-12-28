import type { SectionId } from '../data/portfolioData';

/**
 * Planned narrative states for the personal character system.
 * Driven by embedded skeletal clips, bone offsets, and facial morph targets
 * from `character.glb` (`Idle`, `Wave`, `Talk`, `ThumbsUp`, `Smile`, `BrowsUp`, `Blink`).
 */
export type CharacterAnimationState =
  | 'idle'
  | 'greeting'
  | 'thinking'
  | 'presenting'
  | 'looking-left'
  | 'looking-right'
  | 'goodbye';

export type CharacterPoseFrame = 'idle' | 'wave-1' | 'wave-2';

export interface Vector3Like {
  x: number;
  y: number;
  z: number;
}

export interface CharacterCapabilityMeta {
  state: CharacterAnimationState;
  supportedByCurrentAsset: boolean;
  fallbackState: CharacterAnimationState;
  clipName: 'Idle' | 'Wave' | 'Talk' | 'ThumbsUp';
  notes: string;
}

/**
 * Capability registry mapped to the verified 65-joint rig, 8 animation clips,
 * and 3 morph targets (`Smile`, `BrowsUp`, `Blink`) inside `character.glb`.
 */
export const CHARACTER_STATE_CAPABILITIES: Record<
  CharacterAnimationState,
  CharacterCapabilityMeta
> = {
  idle: {
    state: 'idle',
    supportedByCurrentAsset: true,
    fallbackState: 'idle',
    clipName: 'Idle',
    notes: 'Skeletal Idle clip with automatic Blink morph, subtle Smile, and Neck/Head cursor tracking.',
  },
  greeting: {
    state: 'greeting',
    supportedByCurrentAsset: true,
    fallbackState: 'idle',
    clipName: 'Wave',
    notes: 'Skeletal Wave clip (3.60s) with warm Smile and BrowsUp morphs, crossfading to Idle.',
  },
  thinking: {
    state: 'thinking',
    supportedByCurrentAsset: true,
    fallbackState: 'idle',
    clipName: 'Idle',
    notes: 'Skeletal Idle clip with pensive Head/Neck tilt and BrowsUp morph.',
  },
  presenting: {
    state: 'presenting',
    supportedByCurrentAsset: true,
    fallbackState: 'idle',
    clipName: 'Talk',
    notes: 'Skeletal Talk clip with engaged expression for showcasing case studies.',
  },
  'looking-left': {
    state: 'looking-left',
    supportedByCurrentAsset: true,
    fallbackState: 'idle',
    clipName: 'Idle',
    notes: 'Skeletal Idle clip with Spine2/Neck/Head yaw oriented left.',
  },
  'looking-right': {
    state: 'looking-right',
    supportedByCurrentAsset: true,
    fallbackState: 'idle',
    clipName: 'Idle',
    notes: 'Skeletal Idle clip with Spine2/Neck/Head yaw oriented right.',
  },
  goodbye: {
    state: 'goodbye',
    supportedByCurrentAsset: true,
    fallbackState: 'idle',
    clipName: 'Wave',
    notes: 'Skeletal Wave clip with warm Smile for farewell interactions.',
  },
};

export interface CharacterControllerConfig {
  position?: Partial<Vector3Like>;
  scale?: number;
  rotation?: Partial<Vector3Like>;
  animationState?: CharacterAnimationState;
  cursorTrackingIntensity?: number;
  activeSection?: SectionId;
  transitionDurationMs?: number;
  visible?: boolean;
}

/**
 * Future section presets prepared for Phase 4 extensibility (not yet rendered outside Hero).
 */
export const SECTION_CHARACTER_PRESETS: Partial<Record<SectionId, CharacterControllerConfig>> = {
  home: {
    animationState: 'idle',
    cursorTrackingIntensity: 1,
    scale: 1,
    visible: true,
  },
  studio: {
    animationState: 'idle',
    cursorTrackingIntensity: 0.65,
    scale: 0.94,
    visible: true,
  },
  works: {
    animationState: 'presenting',
    cursorTrackingIntensity: 0.5,
    scale: 0.9,
    visible: true,
  },
  capabilities: {
    animationState: 'thinking',
    cursorTrackingIntensity: 0.45,
    scale: 0.9,
    visible: true,
  },
  connect: {
    animationState: 'goodbye',
    cursorTrackingIntensity: 0.7,
    scale: 0.85,
    visible: true,
  },
};
