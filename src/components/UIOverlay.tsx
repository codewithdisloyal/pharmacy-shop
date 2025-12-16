import { motion } from 'framer-motion'

interface UIOverlayProps {
  onEnableCamera: () => void
  cameraActive: boolean
}

export function UIOverlay({ onEnableCamera, cameraActive }: UIOverlayProps) {
  return (
    <div className="ui-overlay">
      <header className="header">
        <div className="brand">NovaRx</div>
        <nav>
          <button className="btn">Shop</button>
        </nav>
      </header>

      <main style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {!cameraActive ? (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="controls-hint"
          >
            <h2>Welcome to the Future of Pharmacy</h2>
            <p>Experience our immersive 3D store. Enable your camera to interact.</p>
            <button className="btn primary-btn" onClick={onEnableCamera} style={{ marginTop: '1rem' }}>
              Enable Camera Controls
            </button>
          </motion.div>
        ) : (
          <div style={{ position: 'absolute', bottom: '2rem', right: '2rem' }}>
             {/* Feedback UI could go here */}
          </div>
        )}
      </main>

      {cameraActive && (
        <motion.div 
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           className="controls-hint"
        >
          <p>👋 Move hand to Rotate • 👌 Pinch to Zoom</p>
        </motion.div>
      )}
    </div>
  )
}
