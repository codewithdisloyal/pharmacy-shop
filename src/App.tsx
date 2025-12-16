import { Loader } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'
import { Suspense, useState } from 'react'
import { Galaxy } from './components/Galaxy'
import { HandController } from './components/HandController'
import { UIOverlay } from './components/UIOverlay'

function App() {
  const [cameraActive, setCameraActive] = useState(false)

  return (
    <>
      <div className="canvas-container">
        <Canvas camera={{ position: [0, 2, 5], fov: 75 }}>
          <color attach="background" args={['#000000']} />
          <Suspense fallback={null}>
            <Galaxy />
            <HandController active={cameraActive} />
          </Suspense>
          <ambientLight intensity={0.5} />
        </Canvas>
        <Loader />
      </div>
      <UIOverlay onEnableCamera={() => setCameraActive(true)} cameraActive={cameraActive} />
    </>
  )
}

export default App
