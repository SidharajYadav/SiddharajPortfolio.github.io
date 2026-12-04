import { useMemo } from 'react';
import { useReducedMotion } from './useReducedMotion';

interface NavigatorWithMemory extends Navigator {
  deviceMemory?: number;
}

function supportsWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return !!(canvas.getContext('webgl2') ?? canvas.getContext('webgl'));
  } catch {
    return false;
  }
}

function isLowPowerDevice(): boolean {
  const nav = navigator as NavigatorWithMemory;
  const lowCores = (nav.hardwareConcurrency ?? 8) <= 2;
  const lowMemory = (nav.deviceMemory ?? 8) <= 2;
  return lowCores || lowMemory;
}

/** False when the user prefers reduced motion, WebGL is missing, or the device looks underpowered. */
export function useCanRender3D(): boolean {
  const reducedMotion = useReducedMotion();
  const capable = useMemo(
    () => typeof window !== 'undefined' && supportsWebGL() && !isLowPowerDevice(),
    [],
  );
  return capable && !reducedMotion;
}
