import { useEffect, useRef, useSyncExternalStore } from 'react'
import desktopVideo from './assets/coming-soon-desktop.mp4'
import mobileVideo from './assets/coming-soon-mobile.mp4'
import desktopPoster from './assets/poster-desktop.jpg'
import mobilePoster from './assets/poster-mobile.jpg'

// Upright screens get the 9:16 video, wide screens get the 16:9 one.
const portrait = window.matchMedia('(orientation: portrait)')

function subscribe(onChange) {
  portrait.addEventListener('change', onChange)
  return () => portrait.removeEventListener('change', onChange)
}

export default function ComingSoon() {
  const isPortrait = useSyncExternalStore(subscribe, () => portrait.matches)
  const videoRef = useRef(null)

  useEffect(() => {
    const play = () => videoRef.current?.play().catch(() => {})
    const onVisible = () => {
      if (!document.hidden) play()
    }

    play()
    // Some phones block autoplay in low power mode: start on the first tap,
    // and resume when the visitor comes back to the tab.
    window.addEventListener('pointerup', play)
    document.addEventListener('visibilitychange', onVisible)
    return () => {
      window.removeEventListener('pointerup', play)
      document.removeEventListener('visibilitychange', onVisible)
    }
  }, [isPortrait])

  return (
    <main className="coming-soon">
      <h1 className="visually-hidden">Janata Masala: our online store is coming soon</h1>
      {/* key swaps the whole element, so only the video in use is downloaded */}
      <video
        key={isPortrait ? 'mobile' : 'desktop'}
        ref={videoRef}
        className="coming-soon__video"
        src={isPortrait ? mobileVideo : desktopVideo}
        poster={isPortrait ? mobilePoster : desktopPoster}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        disablePictureInPicture
        aria-hidden="true"
        tabIndex={-1}
      />
    </main>
  )
}
