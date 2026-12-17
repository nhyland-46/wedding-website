import { elevation } from '@/lib/content'

/**
 * The trip, drawn as a trail elevation profile: Boston at sea level, a long flat
 * flight west, then the climb into Salt Lake and up the canyon to Hidden Peak.
 */
export function ElevationProfile() {
  // viewBox is 1000 x 220. y = 200 is sea level; 11,000 ft sits at y = 30.
  const y = (ft: number) => 200 - (ft / 11000) * 170
  const ground = `M0 ${y(0)} L180 ${y(0)} C 420 ${y(0)}, 520 ${y(1400)}, 600 ${y(4300)} L 700 ${y(4300)} C 760 ${y(4300)}, 790 ${y(6200)}, 830 ${y(8100)} C 870 ${y(9800)}, 900 ${y(11000)}, 930 ${y(11000)} L1000 ${y(10200)}`
  const stops = [
    { x: 90, ft: 0, ...elevation.boston, align: 'start' as const },
    { x: 650, ft: 4300, ...elevation.slc, align: 'middle' as const },
    { x: 930, ft: 11000, ...elevation.hiddenPeak, align: 'end' as const },
  ]

  return (
    <section aria-labelledby="profile-title" className="border-y-4 border-primary bg-canyon text-accent-foreground">
      <div className="mx-auto max-w-7xl px-5 py-10 md:px-8 md:py-14">
        <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <h2 id="profile-title" className="label text-sunbelt">
            Elevation profile · Boston to the wedding
          </h2>
          <p className="editorial text-xl md:text-2xl">About 2,000 miles west and 4,300 feet up.</p>
        </div>

        <svg
          viewBox="0 0 1000 220"
          role="img"
          aria-label="A line climbing from Boston at sea level, across the country, to Salt Lake City at about 4,300 feet, then up to Hidden Peak at 11,000 feet"
          className="mt-10 h-auto w-full overflow-visible md:mt-14 max-md:[&_text]:hidden"
        >
          {[0, 4000, 8000].map((ft) => (
            <g key={ft}>
              <line x1="0" x2="1000" y1={y(ft)} y2={y(ft)} stroke="currentColor" strokeOpacity="0.25" strokeDasharray="2 6" />
              <text x="1000" y={y(ft) - 6} textAnchor="end" className="fill-current font-sans text-[11px] tracking-widest opacity-70">
                {ft === 0 ? 'SEA LEVEL' : `${ft.toLocaleString()} FT`}
              </text>
            </g>
          ))}
          <path d={`${ground} L1000 220 L0 220 Z`} className="fill-primary/25" />
          <path d={ground} fill="none" className="stroke-basin" strokeWidth="3" strokeLinejoin="round" />
          {stops.map((s) => (
            <g key={s.label}>
              <circle cx={s.x} cy={y(s.ft)} r="7" className="fill-sunbelt stroke-primary" strokeWidth="3" />
              <text
                x={s.x}
                y={y(s.ft) - 18}
               
                textAnchor={s.align}
                className="display fill-current text-[26px]"
                style={{ lineHeight: 1 }}
              >
                {s.label.split(',')[0]}
              </text>
              <text
                x={s.align === 'end' ? s.x - 18 : s.x}
                y={s.align === 'end' ? y(s.ft) + 5 : y(s.ft) + 28}
                textAnchor={s.align}
                className="fill-sunbelt font-sans text-[12px] font-semibold tracking-[0.2em] uppercase"
              >
                {s.feet}
              </text>
            </g>
          ))}
        </svg>

        <ol className="mt-6 grid grid-cols-3 gap-3 md:hidden">
          {stops.map((s) => (
            <li key={s.label} className="flex flex-col gap-1 border-t-2 border-basin/60 pt-2">
              <span className="display text-xl">{s.label.split(',')[0]}</span>
              <span className="label text-[0.65rem] text-sunbelt">{s.feet}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
