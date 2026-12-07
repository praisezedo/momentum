import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function FloatingCubes({ count = 30 }) {
  const instancedRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() =>  new THREE.Object3D(), []);

useFrame((_state, delta) => {
    const mesh = instancedRef.current;
    if (!mesh) return;

    for (let i = 0; i < count; i++) {
      // 1. Read cube i's current matrix into dummy
      mesh.getMatrixAt(i, dummy.matrix);
      // 2. Unpack position, rotation (quaternion), and scale into dummy
      dummy.matrix.decompose(dummy.position, dummy.quaternion, dummy.scale);

      // 3. Apply per-frame rotation (delta is in seconds!)
      dummy.rotation.setFromQuaternion(dummy.quaternion);
      dummy.rotation.x += delta * 0.8;

      // 4. Rebuild matrix and save back into slot i
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }

    // 5. Upload all updated matrices once after the loop
    mesh.instanceMatrix.needsUpdate = true;
  });

  useEffect(() => {
    const mesh = instancedRef.current;
    if (!mesh) return;

    const dummy = new THREE.Object3D();

    for (let i = 0; i < count; i++) {
      // Spread cubes out around the scene
      const angle = (i / count) * Math.PI * 2;
      const radius = 3.8 + (i % 3) * 0.6;
      const x = Math.cos(angle) * radius;
      const z = Math.sin(angle) * radius;
      const y = ((i % 5) - 2) * 0.45;

      dummy.position.set(x, y, z);
      dummy.rotation.set(i * 0.3, i * 0.5, 0);
      dummy.scale.setScalar(0.22);
      dummy.updateMatrix();

      mesh.setMatrixAt(i, dummy.matrix);
    }

    mesh.instanceMatrix.needsUpdate = true;
  }, [count]);

  return (
    <instancedMesh ref={instancedRef} args={[undefined, undefined, count]}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="#38bdf8" roughness={0.3} />
    </instancedMesh>
  );
}