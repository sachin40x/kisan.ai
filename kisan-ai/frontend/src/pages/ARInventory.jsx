import { Canvas } from '@react-three/fiber'
import { OrbitControls, Html } from '@react-three/drei'

function Box({ position, color }) {
  return (
    <mesh position={position}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color={color} />
    </mesh>
  )
}

export default function ARInventory() {
  return (
    <div className="h-[70vh] bg-white rounded shadow">
      <Canvas camera={{ position: [3, 3, 3] }}>
        <ambientLight intensity={0.8} />
        <directionalLight position={[5,5,5]} />
        <Box position={[0, 0.5, 0]} color="#4ade80" />
        <Box position={[2, 0.5, 0]} color="#22d3ee" />
        <Box position={[-2, 0.5, 0]} color="#f59e0b" />
        <OrbitControls />
        <Html position={[0, -0.8, 0]}>
          <div className="text-xs bg-white/80 px-2 py-1 rounded">3D inventory preview</div>
        </Html>
      </Canvas>
    </div>
  )
}
