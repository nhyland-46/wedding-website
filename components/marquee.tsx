import { marqueeWords } from '@/lib/content'
import { Star } from '@/components/graphics'

export function Marquee() {
  const row = [...marqueeWords, ...marqueeWords]
  return (
    <div className="overflow-hidden border-y-4 border-primary bg-canyon py-4 text-accent-foreground">
      <p className="sr-only">{marqueeWords.join(', ')}</p>
      <div aria-hidden="true" className="animate-marquee flex w-max items-center gap-8">
        {row.map((word, i) => (
          <span key={i} className="flex items-center gap-8">
            <span className="display text-3xl whitespace-nowrap md:text-5xl">{word}</span>
            <Star className="size-5 text-sunbelt md:size-7" />
          </span>
        ))}
      </div>
    </div>
  )
}
