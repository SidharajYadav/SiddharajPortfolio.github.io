import { lazy, Suspense, useEffect, useState } from 'react';
import { useCanRender3D } from '../hooks/useCanRender3D';
import { useInView } from '../hooks/useInView';
import { useScenePalette } from '../hooks/useScenePalette';
import type { ModelKind } from '../three/Models';

// The models share one lazy chunk (three.js), loaded when the first slot comes near the viewport.
const Models = lazy(() => import('../three/Models'));

interface Model3DProps {
  kind: ModelKind;
  className?: string;
}

/** A decorative 3D slot: hidden from assistive tech, not drawn at all when the device or the visitor says no. */
export function Model3D({ kind, className }: Model3DProps) {
  const canRender3D = useCanRender3D();
  const palette = useScenePalette();
  const { ref, inView } = useInView<HTMLDivElement>('200px');
  const [near, setNear] = useState(false);

  // Mount the canvas once the slot has been near the screen; after that only its render loop pauses.
  useEffect(() => {
    if (inView) setNear(true);
  }, [inView]);

  if (!canRender3D) return null;

  return (
    <div ref={ref} className={className} aria-hidden="true">
      {near && palette && (
        <Suspense fallback={null}>
          <Models kind={kind} active={inView} palette={palette} />
        </Suspense>
      )}
    </div>
  );
}
