import { cn } from '@/lib/utils'

type SvgProps = { className?: string }

export function Sunburst({ className, rays = 24 }: SvgProps & { rays?: number }) {
  const wedges = Array.from({ length: rays }, (_, i) => {
    const a0 = (i / rays) * Math.PI * 2
    const a1 = a0 + Math.PI / rays
    const r = 100
    return `M100 100 L${100 + r * Math.cos(a0)} ${100 + r * Math.sin(a0)} L${100 + r * Math.cos(a1)} ${100 + r * Math.sin(a1)} Z`
  })
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true" className={className}>
      <path d={wedges.join(' ')} fill="currentColor" />
    </svg>
  )
}

export function MountainRidge({ className }: SvgProps) {
  return (
    <svg viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true" className={className}>
      <path
        fill="currentColor"
        d="M0 120 L0 78 L70 52 L120 66 L190 22 L250 58 L300 40 L360 70 L430 30 L470 46 L540 8 L610 54 L660 38 L730 66 L800 26 L850 44 L920 14 L990 60 L1040 42 L1110 70 L1170 34 L1230 52 L1290 20 L1350 56 L1400 44 L1440 60 L1440 120 Z"
      />
    </svg>
  )
}

export function Pine({ className }: SvgProps) {
  return (
    <svg viewBox="0 0 40 64" aria-hidden="true" className={className}>
      <path
        fill="currentColor"
        d="M20 0 L30 16 L25 16 L34 30 L28 30 L38 46 L23 46 L23 64 L17 64 L17 46 L2 46 L12 30 L6 30 L15 16 L10 16 Z"
      />
    </svg>
  )
}

export function WavyStripes({ className }: SvgProps) {
  const wave = (y: number) =>
    `M0 ${y} C 120 ${y - 14}, 240 ${y - 14}, 360 ${y} S 600 ${y + 14}, 720 ${y} S 960 ${y - 14}, 1080 ${y} S 1320 ${y + 14}, 1440 ${y} L1440 ${y + 18} C 1320 ${y + 32}, 1200 ${y + 32}, 1080 ${y + 18} S 840 ${y + 4}, 720 ${y + 18} S 480 ${y + 32}, 360 ${y + 18} S 120 ${y + 4}, 0 ${y + 18} Z`
  return (
    <svg viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true" className={className}>
      <path d={wave(10)} className="fill-canyon" />
      <path d={wave(32)} className="fill-sunbelt" />
      <path d={wave(54)} className="fill-basin" />
    </svg>
  )
}

/** Rising 70s racing stripes: canyon, sunbelt, basin. */
export function Swoosh({ className }: SvgProps) {
  const band = (offset: number) =>
    `M0 ${300 + offset} C 360 ${290 + offset}, 760 ${200 + offset}, 1440 ${40 + offset} L1440 ${88 + offset} C 760 ${248 + offset}, 360 ${338 + offset}, 0 ${348 + offset} Z`
  return (
    <svg viewBox="0 0 1440 460" preserveAspectRatio="none" aria-hidden="true" className={className}>
      <path d={band(0)} className="fill-canyon" />
      <path d={band(48)} className="fill-sunbelt" />
      <path d={band(96)} className="fill-basin" />
    </svg>
  )
}

export function TravelStamp({
  text,
  className,
  children,
  spin = true,
}: SvgProps & { text: string; children?: React.ReactNode; spin?: boolean }) {
  const id = `stamp-${text.replace(/[^a-z]/gi, '').slice(0, 12)}`
  return (
    <div className={cn('relative grid place-items-center', className)} aria-hidden="true">
      <svg viewBox="0 0 200 200" className={cn('absolute inset-0 size-full', spin && 'animate-spin-slow')}>
        <defs>
          <path id={id} d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0" />
        </defs>
        <circle cx="100" cy="100" r="96" fill="none" stroke="currentColor" strokeWidth="3" />
        <circle cx="100" cy="100" r="54" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="4 5" />
        <text
          fill="currentColor"
          style={{ fontSize: 17, letterSpacing: 4, fontWeight: 700 }}
          className="font-sans uppercase"
        >
          <textPath href={`#${id}`}>{text}</textPath>
        </text>
      </svg>
      <div className="relative">{children}</div>
    </div>
  )
}

export function Star({ className }: SvgProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path fill="currentColor" d="M12 0 L14.6 9.4 L24 12 L14.6 14.6 L12 24 L9.4 14.6 L0 12 L9.4 9.4 Z" />
    </svg>
  )
}
