import { useCallback, useEffect, useRef, useState } from 'react';
import {
  CHARACTER_STATE_CAPABILITIES,
  type CharacterAnimationState,
  type CharacterPoseFrame,
} from './characterTypes';

interface UseCharacterControllerOptions {
  initialState?: CharacterAnimationState;
  controlledState?: CharacterAnimationState;
  cursorTrackingIntensity?: number;
  autoPlayGreeting?: boolean;
}

interface TiltVector {
  rx: number;
  ry: number;
}

function getInitialReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function getInitialLowPowerDevice(): boolean {
  if (typeof window === 'undefined') return false;
  const coarse = window.matchMedia('(pointer: coarse)').matches;
  const navWithMemory = navigator as Navigator & { deviceMemory?: number };
  const lowMemory =
    typeof navWithMemory.deviceMemory === 'number' && navWithMemory.deviceMemory <= 2;
  return coarse || lowMemory;
}

/**
 * Central animation controller for the personal character.
 * Manages state resolution, skeletal greeting/wave triggers, damped cursor
 * interpolation, reduced-motion preferences, and low-power/coarse-pointer fallback.
 */
export function useCharacterController({
  initialState = 'idle',
  controlledState,
  cursorTrackingIntensity = 1,
  autoPlayGreeting = false,
}: UseCharacterControllerOptions = {}) {
  const [internalState, setInternalState] = useState<CharacterAnimationState>(initialState);
  const [poseFrame, setPoseFrame] = useState<CharacterPoseFrame>('idle');
  const [isWaveActive, setIsWaveActive] = useState(false);
  const [tilt, setTilt] = useState<TiltVector>({ rx: 0, ry: 0 });
  const [isReducedMotion, setIsReducedMotion] = useState(getInitialReducedMotion);
  const [isLowPowerDevice, setIsLowPowerDevice] = useState(getInitialLowPowerDevice);

  const fallbackTimerRef = useRef<number | null>(null);
  const targetTiltRef = useRef<TiltVector>({ rx: 0, ry: 0 });
  const currentTiltRef = useRef<TiltVector>({ rx: 0, ry: 0 });
  const rafRef = useRef<number | null>(null);

  const requestedState = controlledState ?? internalState;
  const capability = CHARACTER_STATE_CAPABILITIES[requestedState];
  const effectiveState = capability.supportedByCurrentAsset
    ? requestedState
    : capability.fallbackState;

  const clearFallbackTimer = useCallback(() => {
    if (fallbackTimerRef.current !== null) {
      window.clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }
  }, []);

  // Detect reduced motion & coarse-pointer / low-memory devices for lightweight fallback
  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const coarseQuery = window.matchMedia('(pointer: coarse)');

    const syncPreferences = () => {
      setIsReducedMotion(motionQuery.matches);
      const navWithMemory = navigator as Navigator & { deviceMemory?: number };
      const lowMemory =
        typeof navWithMemory.deviceMemory === 'number' && navWithMemory.deviceMemory <= 2;
      setIsLowPowerDevice(coarseQuery.matches || lowMemory);
    };

    syncPreferences();
    motionQuery.addEventListener('change', syncPreferences);
    coarseQuery.addEventListener('change', syncPreferences);

    return () => {
      motionQuery.removeEventListener('change', syncPreferences);
      coarseQuery.removeEventListener('change', syncPreferences);
    };
  }, []);

  const settleToIdle = useCallback(() => {
    clearFallbackTimer();
    setIsWaveActive(false);
    setPoseFrame('idle');
    setInternalState('idle');
  }, [clearFallbackTimer]);

  const triggerWaveSequence = useCallback(
    (stateName: 'greeting' | 'goodbye' = 'greeting') => {
      clearFallbackTimer();
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        setInternalState('idle');
        setIsWaveActive(false);
        setPoseFrame('idle');
        return;
      }

      setInternalState(stateName);
      setIsWaveActive(true);
      setPoseFrame('wave-1');

      // Safety fallback if 3D mixer callback hasn't fired (e.g., raster fallback mode)
      fallbackTimerRef.current = window.setTimeout(() => {
        settleToIdle();
      }, 3700);
    },
    [clearFallbackTimer, settleToIdle],
  );

  useEffect(() => {
    if (autoPlayGreeting) {
      triggerWaveSequence('greeting');
    }
    return () => clearFallbackTimer();
  }, [autoPlayGreeting, triggerWaveSequence, clearFallbackTimer]);

  // Smooth damped interpolation loop for cursor-based perspective & head/neck tracking
  useEffect(() => {
    if (isReducedMotion || isLowPowerDevice || cursorTrackingIntensity <= 0) {
      targetTiltRef.current = { rx: 0, ry: 0 };
      currentTiltRef.current = { rx: 0, ry: 0 };
      setTilt({ rx: 0, ry: 0 });
      return;
    }

    let running = true;
    const step = () => {
      if (!running) return;
      const cur = currentTiltRef.current;
      const tgt = targetTiltRef.current;
      const nextRx = cur.rx + (tgt.rx - cur.rx) * 0.14;
      const nextRy = cur.ry + (tgt.ry - cur.ry) * 0.14;

      if (Math.abs(nextRx - cur.rx) > 0.01 || Math.abs(nextRy - cur.ry) > 0.01) {
        currentTiltRef.current = { rx: nextRx, ry: nextRy };
        setTilt({ rx: nextRx, ry: nextRy });
      }
      rafRef.current = window.requestAnimationFrame(step);
    };

    rafRef.current = window.requestAnimationFrame(step);
    return () => {
      running = false;
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, [isReducedMotion, isLowPowerDevice, cursorTrackingIntensity]);

  const handlePointerPosition = useCallback(
    (normalizedX: number, normalizedY: number) => {
      if (isReducedMotion || isLowPowerDevice || cursorTrackingIntensity <= 0) return;
      const clampedX = Math.max(-0.5, Math.min(0.5, normalizedX));
      const clampedY = Math.max(-0.5, Math.min(0.5, normalizedY));
      targetTiltRef.current = {
        rx: clampedY * -14 * cursorTrackingIntensity,
        ry: clampedX * 18 * cursorTrackingIntensity,
      };
    },
    [isReducedMotion, isLowPowerDevice, cursorTrackingIntensity],
  );

  const resetPointer = useCallback(() => {
    targetTiltRef.current = { rx: 0, ry: 0 };
  }, []);

  return {
    effectiveState,
    poseFrame,
    isWaveActive,
    tilt,
    isReducedMotion,
    isLowPowerDevice,
    triggerWaveSequence,
    settleToIdle,
    handlePointerPosition,
    resetPointer,
  };
}
