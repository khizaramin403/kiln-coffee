import { useEffect, useRef } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { A11y, EffectCoverflow, Keyboard } from 'swiper/modules'
import { ArrowLeft, ArrowRight, Mountain, Droplets } from 'lucide-react'
import 'swiper/css'
import 'swiper/css/effect-coverflow'
import { img, origins } from '../data/menu'

/** 3D coverflow of the farms we buy from. `active` / `onChange` keep it in step with outside controls. */
export default function OriginCarousel({ active, onChange }) {
  const swiper = useRef(null)
  useEffect(() => {
    const s = swiper.current
    if (s && !s.destroyed && s.realIndex !== active) s.slideToLoop(active)
  }, [active])

  return (
    <div className="relative">
      <Swiper
        modules={[EffectCoverflow, Keyboard, A11y]}
        onSwiper={(s) => (swiper.current = s)}
        onSlideChangeTransitionEnd={(s) => onChange?.(s.realIndex)}
        effect="coverflow"
        grabCursor
        centeredSlides
        loop
        keyboard={{ enabled: true }}
        slidesPerView="auto"
        coverflowEffect={{ rotate: 34, stretch: 0, depth: 220, modifier: 1, slideShadows: true }}
        className="!py-6 [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]"
      >
        {origins.map((o, i) => (
          <SwiperSlide key={o.name} className="!w-[78%] sm:!w-[330px]">
            <article className="group relative aspect-[3/4] overflow-hidden rounded-[28px] bg-ink-800">
              <img src={img(o.img, 800)} alt={`Coffee farm in ${o.region}, ${o.name}`} draggable={false} className="absolute inset-0 size-full object-cover transition duration-[1.2s] group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950/95 via-ink-950/25 to-transparent" />
              <p className="absolute left-5 top-5 rounded-full bg-ink-950/55 px-3 py-1 font-mono text-[11px] tracking-widest text-paper-100 backdrop-blur">0{i + 1} / 0{origins.length}</p>
              <div className="absolute inset-x-5 bottom-5 text-paper-50">
                <p className="text-xs uppercase tracking-[0.2em] text-accent">{o.region}</p>
                <p className="font-display text-5xl leading-none">{o.name}</p>
                <p className="mt-2 text-sm text-paper-100/75">{o.note}</p>
                <div className="mt-4 flex gap-4 border-t border-paper-100/15 pt-3 text-xs text-paper-100/70">
                  <span className="flex items-center gap-1.5"><Mountain size={14} className="text-accent" /> {o.altitude}</span>
                  <span className="flex items-center gap-1.5"><Droplets size={14} className="text-accent" /> {o.process}</span>
                </div>
              </div>
            </article>
          </SwiperSlide>
        ))}
      </Swiper>
      <div className="mt-6 flex justify-center gap-3">
        {[
          [ArrowLeft, 'Previous origin', () => swiper.current?.slidePrev()],
          [ArrowRight, 'Next origin', () => swiper.current?.slideNext()],
        ].map(([Icon, label, fn]) => (
          <button key={label} onClick={fn} aria-label={label} className="grid size-12 place-items-center rounded-full border border-paper-100/20 text-paper-50 transition hover:-translate-y-0.5 hover:border-accent hover:bg-accent hover:text-ink-950 active:translate-y-0">
            <Icon size={18} />
          </button>
        ))}
      </div>
    </div>
  )
}
