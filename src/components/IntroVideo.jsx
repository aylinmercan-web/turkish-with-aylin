export default function IntroVideo({ autoPlay = false, className = '' }) {
  return (
    <video
      controls
      playsInline
      autoPlay={autoPlay}
      preload={autoPlay ? 'auto' : 'none'}
      poster="/video/aylin-tanitim-v3-poster.jpg"
      className={`w-full rounded-2xl bg-black aspect-video ${className}`}
    >
      <source src="/video/aylin-tanitim-v3.mp4" type="video/mp4" />
    </video>
  )
}
