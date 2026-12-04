import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import {
  EdgesGeometry,
  MathUtils,
  BoxGeometry,
  OctahedronGeometry,
  IcosahedronGeometry,
  Vector3,
  BufferGeometry,
  Float32BufferAttribute,
  type Group,
} from 'three';
import type { ScenePalette } from './palette';

export type ModelKind = 'knot' | 'network' | 'cube';

const CAMERA_Z: Record<ModelKind, number> = { knot: 6.4, network: 4.6, cube: 6.5 };

/** Pointer position in [-1, 1] across the window; the models lean toward it. */
function useWindowPointer() {
  const pointer = useRef({ x: 0, y: 0 });
  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (event.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);
  return pointer;
}

/** Turns slowly on its own and leans toward the pointer. */
function useLean(group: React.RefObject<Group | null>, speed: number, lean = 0.35) {
  const pointer = useWindowPointer();
  useFrame((_, delta) => {
    const node = group.current;
    if (!node) return;
    node.rotation.y += delta * speed;
    node.rotation.x = MathUtils.damp(node.rotation.x, pointer.current.y * lean, 2.5, delta);
    node.position.x = MathUtils.damp(node.position.x, pointer.current.x * 0.25, 2.5, delta);
  });
}

function Knot({ palette }: { palette: ScenePalette }) {
  const group = useRef<Group>(null);
  useLean(group, 0.12);
  return (
    <group ref={group}>
      <mesh>
        <torusKnotGeometry args={[1.25, 0.36, 140, 16, 2, 3]} />
        <meshBasicMaterial color={palette.hues.violet} wireframe transparent opacity={0.6} />
      </mesh>
    </group>
  );
}

/** A small deterministic generator (mulberry32) so the layout is the same on every load. */
function createRandom(seed: number) {
  let state = seed;
  return () => {
    state |= 0;
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function buildNetwork(count: number, radius: number, reach: number) {
  const random = createRandom(7);
  const nodes: Vector3[] = Array.from({ length: count }, () => {
    const theta = random() * Math.PI * 2;
    const phi = Math.acos(2 * random() - 1);
    const r = radius * (0.55 + 0.45 * Math.cbrt(random()));
    return new Vector3(
      r * Math.sin(phi) * Math.cos(theta),
      r * Math.sin(phi) * Math.sin(theta),
      r * Math.cos(phi),
    );
  });
  const points: number[] = [];
  nodes.forEach((a, i) => {
    nodes.slice(i + 1).forEach((b) => {
      if (a.distanceTo(b) < reach) points.push(...a.toArray(), ...b.toArray());
    });
  });
  const links = new BufferGeometry();
  links.setAttribute('position', new Float32BufferAttribute(points, 3));
  return { nodes, links };
}

function Network({ palette }: { palette: ScenePalette }) {
  const group = useRef<Group>(null);
  const { nodes, links } = useMemo(() => buildNetwork(54, 2.1, 1.25), []);
  useLean(group, 0.09, 0.25);
  return (
    <group ref={group}>
      <lineSegments geometry={links}>
        <lineBasicMaterial color={palette.hues.teal} transparent opacity={0.55} />
      </lineSegments>
      {nodes.map((position, i) => (
        <mesh key={i} position={position}>
          <sphereGeometry args={[0.055, 10, 8]} />
          <meshBasicMaterial color={palette.hues.teal} />
        </mesh>
      ))}
    </group>
  );
}

/** A cube, an octahedron and an icosahedron nested and counter-turning with the page's scroll. */
function Cube({ palette }: { palette: ScenePalette }) {
  const outer = useRef<Group>(null);
  const inner = useRef<Group>(null);
  const edges = useMemo(
    () => ({
      cube: new EdgesGeometry(new BoxGeometry(2.4, 2.4, 2.4)),
      octa: new EdgesGeometry(new OctahedronGeometry(1.5)),
      ico: new EdgesGeometry(new IcosahedronGeometry(0.75)),
    }),
    [],
  );
  const pointer = useWindowPointer();

  useFrame((_, delta) => {
    const scroll = window.scrollY * 0.0025;
    if (outer.current) {
      outer.current.rotation.y = scroll + pointer.current.x * 0.3;
      outer.current.rotation.x = 0.5 + pointer.current.y * 0.3;
    }
    if (inner.current) {
      inner.current.rotation.y -= delta * 0.35;
      inner.current.rotation.z += delta * 0.2;
    }
  });

  return (
    <group ref={outer}>
      <lineSegments geometry={edges.cube}>
        <lineBasicMaterial color={palette.hues.amber} transparent opacity={0.9} />
      </lineSegments>
      <group ref={inner}>
        <lineSegments geometry={edges.octa}>
          <lineBasicMaterial color={palette.hues.rose} transparent opacity={0.8} />
        </lineSegments>
        <lineSegments geometry={edges.ico}>
          <lineBasicMaterial color={palette.hot} />
        </lineSegments>
      </group>
    </group>
  );
}

interface ModelsProps {
  kind: ModelKind;
  active: boolean;
  palette: ScenePalette;
}

export default function Models({ kind, active, palette }: ModelsProps) {
  return (
    <Canvas
      frameloop={active ? 'always' : 'never'}
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, CAMERA_Z[kind]], fov: 45 }}
      gl={{ antialias: true, alpha: true }}
      style={{ pointerEvents: 'none' }}
    >
      {kind === 'knot' && <Knot palette={palette} />}
      {kind === 'network' && <Network palette={palette} />}
      {kind === 'cube' && <Cube palette={palette} />}
    </Canvas>
  );
}
