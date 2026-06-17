import React, { useRef, useState, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Text, TrackballControls } from '@react-three/drei';
import * as THREE from 'three';

const skills = [
  'HTML', 'CSS', 'JavaScript', 'React.js', 
  'Tailwind CSS', 'Generative AI', 'ChatGPT', 
  'Claude', 'Prompt Engineering', 'Python',
  'MS Excel', 'Google Sheets', 'Virtual Assistant'
];

function Word({ children, position }: { children: string; position: THREE.Vector3 }) {
  const color = new THREE.Color(0xffffff);
  const fontProps = { font: 'https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hiA.woff2', fontSize: 2.5, letterSpacing: -0.05, lineHeight: 1, 'material-toneMapped': false }
  const ref = useRef<any>(null);
  const [hovered, setHovered] = useState(false);
  
  const over = (e: any) => { e.stopPropagation(); setHovered(true); document.body.style.cursor = 'pointer'; }
  const out = () => { setHovered(false); document.body.style.cursor = 'auto'; }

  useFrame(() => {
    if (ref.current) {
      ref.current.material.color.lerp(color.set(hovered ? '#9df028' : '#a3a3a3'), 0.1);
    }
  });

  return (
    <Text ref={ref} onPointerOver={over} onPointerOut={out} position={position} {...fontProps}>
      {children}
    </Text>
  );
}

function Cloud({ radius = 20 }) {
  const words = useMemo(() => {
    const selected = [];
    for(let i=0; i<skills.length; i++) {
        const phi = Math.acos(-1 + (2 * i) / skills.length);
        const theta = Math.sqrt(skills.length * Math.PI) * phi;
        selected.push([
            new THREE.Vector3().setFromSphericalCoords(radius, phi, theta),
            skills[i]
        ]);
    }
    return selected;
  }, [radius]);

  return (
    <>
      {words.map(([pos, word], index) => (
        // @ts-ignore
        <Word key={index} position={pos}>{word}</Word>
      ))}
    </>
  );
}

export const SkillCloud: React.FC = () => {
  return (
    <div style={{ width: '100%', height: '500px', cursor: 'grab' }}>
      <Canvas camera={{ position: [0, 0, 35], fov: 90 }}>
        <fog attach="fog" args={['#030712', 0, 80]} />
        <ambientLight intensity={0.5} />
        <Cloud radius={15} />
        <TrackballControls noPan noZoom />
      </Canvas>
    </div>
  );
};
