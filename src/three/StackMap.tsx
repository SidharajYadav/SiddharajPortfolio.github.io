import { useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Html, OrbitControls } from '@react-three/drei';
import { BufferGeometry, Float32BufferAttribute, Vector3 } from 'three';
import type { SkillGroup } from '../data/types';
import { tintForGroup } from '../lib/tints';
import type { ScenePalette } from './palette';

const RADIUS = 2.5;

interface Node {
  skill: string;
  groupId: string;
  position: Vector3;
}

/**
 * Lays every skill on a Fibonacci sphere in group order, so each group lands in its own band of the globe.
 */
function buildNodes(groups: SkillGroup[]): Node[] {
  const flat = groups.flatMap((group) =>
    group.skills.map((skill) => ({ skill, groupId: group.id })),
  );
  const golden = Math.PI * (3 - Math.sqrt(5));
  return flat.map((item, i) => {
    const y = 1 - (i / Math.max(flat.length - 1, 1)) * 2;
    const ring = Math.sqrt(1 - y * y);
    const theta = golden * i;
    const position = new Vector3(Math.cos(theta) * ring, y, Math.sin(theta) * ring).multiplyScalar(
      RADIUS,
    );
    return { ...item, position };
  });
}

/** One line geometry per group: each point joined to its two nearest neighbours in the same band. */
function buildLinks(nodes: Node[], groupId: string): BufferGeometry {
  const own = nodes.filter((node) => node.groupId === groupId);
  const seen = new Set<string>();
  const points: number[] = [];
  own.forEach((node, i) => {
    const nearest = own
      .map((other, j) => ({ j, distance: node.position.distanceToSquared(other.position) }))
      .filter(({ j }) => j !== i)
      .sort((x, y) => x.distance - y.distance)
      .slice(0, 2);
    for (const { j } of nearest) {
      const key = i < j ? `${i}-${j}` : `${j}-${i}`;
      const other = own[j];
      if (!other || seen.has(key)) continue;
      seen.add(key);
      points.push(...node.position.toArray(), ...other.position.toArray());
    }
  });
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new Float32BufferAttribute(points, 3));
  return geometry;
}

interface GlobeProps {
  groups: SkillGroup[];
  selected: string | null;
  palette: ScenePalette;
}

function Globe({ groups, selected, palette }: GlobeProps) {
  const nodes = useMemo(() => buildNodes(groups), [groups]);
  const links = useMemo(
    () => groups.map((group) => ({ id: group.id, geometry: buildLinks(nodes, group.id) })),
    [groups, nodes],
  );
  const labels = useRef<(HTMLSpanElement | null)[]>([]);
  const selectedRef = useRef(selected);
  selectedRef.current = selected;
  const cameraDir = useMemo(() => new Vector3(), []);
  const pointDir = useMemo(() => new Vector3(), []);
  const { viewport } = useThree();
  // Leave horizontal room for the widest labels on narrow canvases.
  const scale = Math.min(1, viewport.width / (RADIUS * 2 + 2.2));

  // Labels on the far side of the globe fade, so depth reads without any glow.
  useFrame(({ camera }) => {
    cameraDir.copy(camera.position).normalize();
    nodes.forEach((node, i) => {
      const label = labels.current[i];
      if (!label) return;
      const facing = pointDir.copy(node.position).normalize().dot(cameraDir);
      const depth = 0.12 + 0.88 * ((facing + 1) / 2);
      const dim = selectedRef.current && selectedRef.current !== node.groupId ? 0.3 : 1;
      label.style.opacity = String(depth * dim);
    });
  });

  const colourFor = (groupId: string) => {
    if (selected && selected !== groupId) return palette.dim;
    return palette.hues[tintForGroup(groupId)];
  };

  return (
    <group scale={scale}>
      <mesh>
        <sphereGeometry args={[RADIUS * 0.99, 28, 18]} />
        <meshBasicMaterial color={palette.line} wireframe transparent opacity={0.16} />
      </mesh>
      {links.map(({ id, geometry }) => (
        <lineSegments key={id} geometry={geometry}>
          <lineBasicMaterial
            color={colourFor(id)}
            transparent
            opacity={selected === id ? 1 : selected ? 0.18 : 0.55}
          />
        </lineSegments>
      ))}
      {nodes.map((node, i) => (
        <group key={`${node.groupId}-${node.skill}`} position={node.position}>
          <mesh>
            <sphereGeometry args={[selected === node.groupId ? 0.09 : 0.055, 12, 8]} />
            <meshBasicMaterial
              color={colourFor(node.groupId)}
              transparent
              opacity={selected && selected !== node.groupId ? 0.35 : 1}
            />
          </mesh>
          <Html center pointerEvents="none" zIndexRange={[10, 0]} position={[0, 0.2, 0]}>
            <span
              ref={(element) => {
                labels.current[i] = element;
              }}
              className="stackmap__label"
              data-hot={selected === node.groupId ? 'true' : undefined}
            >
              {node.skill}
            </span>
          </Html>
        </group>
      ))}
    </group>
  );
}

interface StackMapProps {
  active: boolean;
  groups: SkillGroup[];
  selected: string | null;
  palette: ScenePalette;
  /** Fine pointers can drag to rotate; touch keeps native scrolling. */
  interactive: boolean;
}

export default function StackMap({
  active,
  groups,
  selected,
  palette,
  interactive,
}: StackMapProps) {
  const [spinning, setSpinning] = useState(true);

  return (
    <Canvas
      frameloop={active ? 'always' : 'never'}
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 6.9], fov: 48 }}
      gl={{ antialias: true, alpha: true }}
      style={interactive ? undefined : { pointerEvents: 'none' }}
    >
      <Globe groups={groups} selected={selected} palette={palette} />
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        enableRotate={interactive}
        autoRotate={spinning && !selected}
        autoRotateSpeed={0.7}
        rotateSpeed={0.55}
        onStart={() => setSpinning(false)}
      />
    </Canvas>
  );
}
