import { Link } from 'react-router-dom'
import { Photo } from './Photo'
import { money } from '../context/AppContext'

/** Coffee bean product card: real photo with a small roast label */
export default function BeanCard({ b, compact = false }) {
  return (
    <Link to={`/shop/${b.id}`} className="group flex h-full flex-col rounded-[28px] bg-white p-3 ring-1 ring-ink-900/5 transition hover:ring-ink-900/15">
      <div className="relative aspect-square overflow-hidden rounded-[22px]">
        <Photo id={b.img} alt={`${b.name} coffee beans`} className="absolute inset-0" imgClassName="transition duration-[1.2s] ease-out group-hover:scale-[1.08]" sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" w={800} />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/45 to-transparent" />
        <span className="absolute left-3 top-3 rounded-full bg-white/85 px-2.5 py-1 text-[11px] font-semibold backdrop-blur">{b.score} pts</span>
        <span className="absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-full bg-white/90 py-1 pl-1 pr-3 text-[11px] font-semibold backdrop-blur">
          <span className="size-4 rounded-full" style={{ background: b.color }} /> {b.roast} roast
        </span>
      </div>
      <div className={`flex flex-1 flex-col px-2 ${compact ? 'pb-1 pt-3' : 'pb-2 pt-4'}`}>
        <div className="flex items-start justify-between gap-2">
          <p className={`font-display ${compact ? 'text-xl' : 'text-2xl'}`}>{b.name}</p>
          <p className="font-semibold">{money(b.price)}</p>
        </div>
        <p className="text-sm text-ink-600">{b.origin}</p>
        {!compact && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {b.notes.map((n) => (
              <span key={n} className="rounded-full bg-paper-100 px-2.5 py-1 text-xs">
                {n}
              </span>
            ))}
          </div>
        )}
      </div>
    </Link>
  )
}
