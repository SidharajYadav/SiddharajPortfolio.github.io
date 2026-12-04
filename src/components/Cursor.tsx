import { useEffect, useRef } from 'react';
import { useFinePointer } from '../hooks/useFinePointer';
import { useReducedMotion } from '../hooks/useReducedMotion';

type CursorState = 'idle' | 'link' | 'drag' | 'hidden';

const LINKABLE = 'a, button, summary, [role="button"]';
/** How much of the gap to the pointer the ring closes each frame. */
const FOLLOW = 0.18;

/**
 * A dot that sits on the pointer and a ring that trails it. Both invert whatever they cover.
 * Drawn only for a fine pointer without reduced motion; the system cursor returns the moment either changes.
 */
export function Cursor() {
  const fine = useFinePointer();
  const reduced = useReducedMotion();
  const enabled = fine && !reduced;

  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!enabled) return;
    const target = { x: -100, y: -100 };
    const ringAt = { x: -100, y: -100 };
    let frame = 0;
    let seen = false;

    const setState = (state: CursorState) => {
      ring.current?.setAttribute('data-state', state);
      if (label.current) label.current.textContent = state === 'drag' ? 'Drag' : '';
    };

    const onMove = (event: PointerEvent) => {
      if (!seen) {
        seen = true;
        ringAt.x = event.clientX;
        ringAt.y = event.clientY;
        document.documentElement.classList.add('has-cursor');
      }
      target.x = event.clientX;
      target.y = event.clientY;
      if (dot.current) dot.current.style.transform = `translate3d(${target.x}px, ${target.y}px, 0)`;

      const over = event.target instanceof Element ? event.target : null;
      if (over?.closest('[data-cursor="drag"]')) setState('drag');
      else if (over?.closest(LINKABLE)) setState('link');
      else setState('idle');
    };
    const onLeave = () => setState('hidden');
    const onEnter = () => setState('idle');

    const tick = () => {
      ringAt.x += (target.x - ringAt.x) * FOLLOW;
      ringAt.y += (target.y - ringAt.y) * FOLLOW;
      if (ring.current)
        ring.current.style.transform = `translate3d(${ringAt.x}px, ${ringAt.y}px, 0)`;
      frame = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    document.documentElement.addEventListener('pointerenter', onEnter);
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      document.documentElement.removeEventListener('pointerenter', onEnter);
      document.documentElement.classList.remove('has-cursor');
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div className="cursor" aria-hidden="true">
      <div ref={dot} className="cursor__dot" />
      <div ref={ring} className="cursor__ring" data-state="hidden">
        <span ref={label} className="cursor__label" />
      </div>
    </div>
  );
}
