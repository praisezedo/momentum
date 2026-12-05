import { useRef, useState , useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function SpinningBox() {

 const [wireframe , setWireframe] = useState(false); 
  const [speed , setSpeed] = useState(1.5);
 
  useEffect(() => {
  return () => {
    document.body.style.cursor = 'auto';
  };
}, []);

  const handleClick = () => {
    setSpeed((prev) => prev === 1.5 ? 6 : 1.5);
  }
      const meshRef = useRef<THREE.Mesh>(null);
      const groupRef = useRef<THREE.Group>(null);

      useFrame((_state , delta) => {
         (meshRef.current as THREE.Mesh).rotation.y  +=  delta * speed;
      });

      useFrame((_state , delta) => {
        (groupRef.current as THREE.Group).rotation.y  +=  delta * 0.4;
      })
      return ( 
        <>
        <group ref={groupRef} position={[0 , 1 , 0]} >
        <mesh castShadow position={[-2.5 , 0 , 0]} onClick={(e: React.MouseEvent<HTMLElement>) => {
        e.stopPropagation();
         setWireframe(!wireframe);
      }} onPointerOver={() => document.body.style.cursor = "pointer"} onPointerOut={() => document.body.style.cursor = "auto"} >
        <sphereGeometry args={[1, 32 , 32]} />
        <meshStandardMaterial color="cyan" roughness={0.15} metalness={0.6} wireframe={wireframe} />
      </mesh>

        <mesh castShadow ref={meshRef} onClick={(e: React.MouseEvent<HTMLElement>) => {
           e.stopPropagation();
           handleClick();
        }} onPointerOver={() => document.body.style.cursor = "pointer"} onPointerOut={() => document.body.style.cursor = "auto"} >
            <boxGeometry args={[1.5, 1.5, 1.5]} />
            <meshStandardMaterial color="hotpink" roughness={0.1} />
        </mesh>
        </group>

        <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.5, 0]}>
           <planeGeometry  args={[12 , 12]} />
           <meshStandardMaterial color="#fff" />
        </mesh>
        </>
      )
}