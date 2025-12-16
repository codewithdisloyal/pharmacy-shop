import { FilesetResolver, HandLandmarker } from '@mediapipe/tasks-vision'
import { useFrame, useThree } from '@react-three/fiber'
import { useEffect, useRef } from 'react'
import * as THREE from 'three'

interface HandControllerProps {
  active: boolean
}

export function HandController({ active }: HandControllerProps) {
  const { camera } = useThree()
  const videoRef = useRef<HTMLVideoElement>(document.createElement('video'))
  const lastVideoTimeRef = useRef(-1)
  const handLandmarkerRef = useRef<HandLandmarker | null>(null)
  
  // Smooth usage variables
  const targetRotation = useRef(new THREE.Vector2(0, 0))
  const targetZoom = useRef(5) // Default z position

  useEffect(() => {
    if (!active) return

    const initMediaPipe = async () => {
      const vision = await FilesetResolver.forVisionTasks(
        'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.0/wasm'
      )
      
      handLandmarkerRef.current = await HandLandmarker.createFromOptions(vision, {
        baseOptions: {
          modelAssetPath: `https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task`,
          delegate: "GPU"
        },
        runningMode: "VIDEO",
        numHands: 2
      })

      startWebcam()
    }

    const startWebcam = () => {
      const constraints = { video: { width: 1280, height: 720 } }
      navigator.mediaDevices.getUserMedia(constraints).then((stream) => {
        videoRef.current.srcObject = stream
        videoRef.current.addEventListener('loadeddata', predictWebcam)
        videoRef.current.play()
      })
    }

    initMediaPipe()

    return () => {
      // Cleanup
      if (videoRef.current && videoRef.current.srcObject) {
         const stream = videoRef.current.srcObject as MediaStream;
         stream.getTracks().forEach(track => track.stop());
      }
    }
  }, [active])

  const predictWebcam = () => {
    // Prediction is handled in useFrame loop for synchronization with render, 
    // or we can run it in a recursive requestAnimationFrame loop.
    // Using simple rAF loop for detection independent of 3D fps.
    // But actually, we want to update the camera in the render loop.
  }

  useFrame((_state, delta) => {
    if (!active || !handLandmarkerRef.current || !videoRef.current || videoRef.current.readyState !== 4) return

    // Limit detection rate to avoid freezing main thread too much if CPU bound? 
    // HandLandmarker on GPU is fast.
    let startTimeMs = performance.now()
    if (videoRef.current.currentTime !== lastVideoTimeRef.current) {
      lastVideoTimeRef.current = videoRef.current.currentTime
      const detections = handLandmarkerRef.current.detectForVideo(videoRef.current, startTimeMs)

      if (detections.landmarks && detections.landmarks.length > 0) {
        // Simple Interaction Logic:
        // Use Index Finger Tip of the first hand for Rotation
        const hand = detections.landmarks[0]
        const indexTip = hand[8] // Index finger tip
        const thumbTip = hand[4]
        
        // Map x (0 to 1) to rotation (-1 to 1) 
        // Note: Webcam is mirrored usually? We might need to flip X.
        const x = (1 - indexTip.x) * 2 - 1 // -1 to 1
        const y = -(indexTip.y * 2 - 1)    // -1 to 1 (invert Y for natural feel)

        // Set target rotation (accumulate or absolute?)
        // Let's do Absolute mapping for "Look At" feel
        targetRotation.current.set(x * 2, y * 2)

        // Zoom Logic: Pinch (Distance between Thumb and Index of same hand)
        // Or if two hands, distance between them.
        // Let's use simple Pinch for single hand.
        const dx = indexTip.x - thumbTip.x
        const dy = indexTip.y - thumbTip.y
        const dist = Math.sqrt(dx*dx + dy*dy)
        
        // Dist is roughly 0.02 (closed) to 0.2 (open).
        // If dist < 0.05, trigger zoom in? 
        // Better: Map y position of 2nd hand to Zoom? Or just use Pinch distance as relative zoom factor.
        
        // Let's go with: Hand Y position controls Pitch, Hand X controls Yaw.
        // And Pinch distance controls Zoom.
        // Base Zoom = 5. 
        // If Pinch < 0.05 -> Zoom In (decrease Z)
        // If Pinch > 0.1 -> Zoom Out (increase Z)
        
        if (dist < 0.05) {
            targetZoom.current = Math.max(2, targetZoom.current - 0.1)
        } else if (dist > 0.15) {
            targetZoom.current = Math.min(10, targetZoom.current + 0.1)
        }
      }
    }

    // Apply Smooth Interpolation (Damping)
    
    // Rotate the camera group or LookAt?
    // Let's rotate the camera around 0,0,0
    // Actually easier to just move camera X/Y to simulate parallax.
    
    // Current camera position
    const currentPos = camera.position
    
    // Smoothly interpolate towards target
    // We keep Z separate
    
    // Damp rotation/position
    // We want camera to move on a sphere or just plane? Plane is simpler for 'Parallax'.
    const damp = 5 * delta
    
    // Move camera x/y
    currentPos.x = THREE.MathUtils.lerp(currentPos.x, targetRotation.current.x, damp)
    currentPos.y = THREE.MathUtils.lerp(currentPos.y, targetRotation.current.y, damp)
    
    // Smooth zoom
    currentPos.z = THREE.MathUtils.lerp(currentPos.z, targetZoom.current, damp)
    
    camera.lookAt(0,0,0)
  })

  return null
}
