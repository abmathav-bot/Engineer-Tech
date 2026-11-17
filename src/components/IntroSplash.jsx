import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

const SESSION_KEY = 'et_intro_shown'

export default function IntroSplash({ onDone }) {
  const videoRef = useRef(null)
  const [visible, setVisible] = useState(() => !sessionStorage.getItem(SESSION_KEY))
  const [fading, setFading] = useState(false)

  useEffect(() => {
    if (!visible) { onDone(); return }

    sessionStorage.setItem(SESSION_KEY, '1')

    const video = videoRef.current
    if (!video) return

    // When video ends → start the fade-to-transparent
    const handleEnd = () => setFading(true)
    video.addEventListener('ended', handleEnd)

    // Safety net: if video can't load after 1 s, skip it
    const failTimer = setTimeout(() => {
      if (video.readyState < 2) setFading(true)
    }, 1000)

    video.play().catch(() => setFading(true))

    return () => {
      video.removeEventListener('ended', handleEnd)
      clearTimeout(failTimer)
    }
  }, []) // eslint-disable-line

  if (!visible) return null

  return (
    <motion.div
      // Fade from fully opaque → fully transparent when video ends
      animate={{ opacity: fading ? 0 : 1 }}
      transition={{ duration: 1.2, ease: 'easeInOut' }}
      // Once the fade-out animation finishes, remove from DOM → website is revealed
      onAnimationComplete={() => {
        if (fading) {
          setVisible(false)
          onDone()
        }
      }}
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-white"
      onClick={() => setFading(true)}   // click anywhere to skip
    >
      <video
        ref={videoRef}
        src="/intro.mp4"
        muted
        playsInline
        preload="auto"
        className="h-full w-full object-contain bg-white"
      />

      {/* Skip hint */}
      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: fading ? 0 : 1 }}
        transition={{ delay: 1.2, duration: 0.5 }}
        className="absolute bottom-8 right-8 cursor-pointer select-none font-mono text-[12px] uppercase tracking-[0.14em] text-[#4a5568]/50 hover:text-[#4a5568]"
      >
        Tap to skip →
      </motion.span>
    </motion.div>
  )
}
