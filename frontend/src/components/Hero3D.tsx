'use client';

import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useRef, useMemo, Suspense } from 'react';
import { Float, Text, MeshTransmissionMaterial, Environment } from '@react-three/drei';
import * as THREE from 'three';

// Floating card in 3D space
function FloatingCard({ position, rotation, delay = 0 }: {
    position: [number, number, number];
    rotation: [number, number, number];
    delay?: number;
}) {
    const meshRef = useRef<THREE.Mesh>(null);

    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.5 + delay) * 0.1 + rotation[0];
            meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3 + delay) * 0.1 + rotation[1];
            meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime + delay) * 0.15;
        }
    });

    return (
        <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
            <mesh ref={meshRef} position={position} rotation={rotation}>
                <boxGeometry args={[1.6, 1, 0.05]} />
                <MeshTransmissionMaterial
                    backside
                    samples={16}
                    thickness={0.2}
                    chromaticAberration={0.5}
                    anisotropy={0.3}
                    distortion={0.1}
                    distortionScale={0.3}
                    temporalDistortion={0.1}
                    transmission={0.9}
                    roughness={0.1}
                    color="#6366f1"
                />
            </mesh>
        </Float>
    );
}

// Animated particles
function Particles({ count = 100 }) {
    const mesh = useRef<THREE.Points>(null);

    const particles = useMemo(() => {
        const temp = [];
        for (let i = 0; i < count; i++) {
            const x = (Math.random() - 0.5) * 20;
            const y = (Math.random() - 0.5) * 20;
            const z = (Math.random() - 0.5) * 20;
            temp.push(x, y, z);
        }
        return new Float32Array(temp);
    }, [count]);

    useFrame((state) => {
        if (mesh.current) {
            mesh.current.rotation.x = state.clock.elapsedTime * 0.02;
            mesh.current.rotation.y = state.clock.elapsedTime * 0.03;
        }
    });

    return (
        <points ref={mesh}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    count={particles.length / 3}
                    array={particles}
                    itemSize={3}
                />
            </bufferGeometry>
            <pointsMaterial
                size={0.03}
                color="#6366f1"
                transparent
                opacity={0.6}
                sizeAttenuation
            />
        </points>
    );
}

// Mouse tracking for parallax
function MouseTracker({ children }: { children: React.ReactNode }) {
    const group = useRef<THREE.Group>(null);
    const { viewport } = useThree();

    useFrame((state) => {
        if (group.current) {
            const x = (state.pointer.x * viewport.width) / 20;
            const y = (state.pointer.y * viewport.height) / 20;
            group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, y * 0.1, 0.05);
            group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, x * 0.1, 0.05);
        }
    });

    return <group ref={group}>{children}</group>;
}

// Main 3D Hero component
function Scene() {
    return (
        <>
            <ambientLight intensity={0.5} />
            <directionalLight position={[10, 10, 5]} intensity={1} />
            <pointLight position={[-10, -10, -5]} color="#8b5cf6" intensity={0.5} />

            <MouseTracker>
                {/* Floating Cards */}
                <FloatingCard position={[-2, 0.5, 0]} rotation={[0.1, 0.3, 0]} delay={0} />
                <FloatingCard position={[2, -0.3, -1]} rotation={[-0.1, -0.2, 0.1]} delay={1} />
                <FloatingCard position={[0, 0, 1]} rotation={[0, 0.1, -0.1]} delay={2} />
                <FloatingCard position={[-1.5, -0.8, -0.5]} rotation={[0.2, -0.1, 0.05]} delay={3} />
                <FloatingCard position={[1.8, 0.8, -0.8]} rotation={[-0.15, 0.2, -0.1]} delay={4} />
            </MouseTracker>

            <Particles count={200} />
            <Environment preset="night" />
        </>
    );
}

export default function Hero3D() {
    return (
        <div className="absolute inset-0 pointer-events-none">
            <Canvas
                camera={{ position: [0, 0, 5], fov: 45 }}
                dpr={[1, 2]}
                gl={{ antialias: true, alpha: true }}
            >
                <Suspense fallback={null}>
                    <Scene />
                </Suspense>
            </Canvas>
        </div>
    );
}
