/* Portfolio thumbnail composition — open /showcase at 1600×1000 and screenshot it */

function Frame({ src, w = 1440, h = 900, scale, className = '', style }) {
  return (
    <div className={`overflow-hidden rounded-[18px] border border-white/10 bg-ink-900 shadow-[0_40px_120px_-20px_rgba(0,0,0,.7)] ${className}`} style={{ width: w * scale, height: h * scale, ...style }}>
      <div className="flex h-7 items-center gap-1.5 border-b border-white/10 bg-ink-950 px-3">
        {[0, 1, 2].map((i) => (
          <span key={i} className="size-2 rounded-full bg-paper-200/25" />
        ))}
        <span className="ml-3 h-3.5 flex-1 rounded-full bg-white/5" />
      </div>
      <iframe title={src} src={src} scrolling="no" style={{ width: w, height: h, transform: `scale(${scale})`, transformOrigin: '0 0', border: 0 }} />
    </div>
  )
}

export default function Showcase() {
  return (
    <div className="grain relative h-[1000px] w-[1600px] overflow-hidden bg-ink-950 text-paper-50">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_60%_60%,rgba(217,142,74,.35),transparent_60%)]" />
      <div className="absolute left-16 top-16 z-10 max-w-[520px]">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3">
            <span className="font-display text-6xl">Kiln<span className="text-accent">.</span></span>
          </div>
          <span className="rounded-full bg-accent px-4 py-1.5 text-sm font-semibold text-white">Real photo · React · Motion</span>
        </div>
        <p className="mt-6 max-w-[390px] font-display text-[24px] font-light leading-snug text-paper-100/85">
          Coffee roaster concept. Real photos in 3D, order ahead, table booking.
        </p>
      </div>

      <Frame src="/shop" scale={0.36} className="absolute left-16 top-[300px] rotate-[-2deg]" h={1500} />
      <Frame src="/" scale={0.58} className="absolute left-[470px] top-[190px] z-20" />
      <Frame src="/reserve" scale={0.4} className="absolute right-[-60px] top-[40px] rotate-[2deg] opacity-90" h={1300} />
      <div className="absolute bottom-[-40px] right-[80px] z-30 h-[560px] w-[280px] overflow-hidden rounded-[40px] border-[6px] border-ink-800 bg-ink-900 shadow-[0_40px_100px_-10px_rgba(0,0,0,.8)]">
        <iframe title="mobile" src="/menu" scrolling="no" style={{ width: 390, height: 780, transform: 'scale(.687)', transformOrigin: '0 0', border: 0 }} />
      </div>
    </div>
  )
}
