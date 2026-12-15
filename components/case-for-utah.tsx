import Image from 'next/image'
import { caseForUtah } from '@/lib/content'
import { Reveal } from '@/components/reveal'
import { Star } from '@/components/graphics'

const layout = [
  'md:col-span-7 md:-rotate-1',
  'md:col-span-5 md:rotate-2 md:mt-10',
  'md:col-span-4 md:rotate-1',
  'md:col-span-4 md:-rotate-2 md:mt-8',
  'md:col-span-4 md:rotate-1',
]

export function CaseForUtah() {
  return (
    <section id="case" aria-labelledby="case-title" className="bg-background py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-4">
            <p className="label text-canyon">{caseForUtah.eyebrow}</p>
            <h2 id="case-title" className="display text-[clamp(3rem,9vw,8rem)] text-balance">
              {caseForUtah.headline}
            </h2>
          </div>
          <p className="editorial max-w-sm text-2xl leading-snug text-pretty">{caseForUtah.intro}</p>
        </Reveal>

        <ul className="mt-14 grid gap-10 md:mt-20 md:grid-cols-12 md:gap-8">
          {caseForUtah.cards.map((card, i) => (
            <Reveal as="li" key={card.title} delay={(i % 3) * 120} className={layout[i]}>
              <article className="flex flex-col gap-4 bg-basin p-3 pb-5 shadow-[0_18px_40px_-18px_color-mix(in_oklab,var(--wasatch)_55%,transparent)] ring-1 ring-primary/10">
                <div className={`vintage-print relative overflow-hidden ${i === 0 ? 'aspect-[16/10]' : 'aspect-[4/3]'}`}>
                  <Image
                    src={card.image.src || '/placeholder.svg'}
                    alt={card.image.alt}
                    fill
                    sizes="(min-width: 768px) 40vw, 100vw"
                    className="film object-cover"
                  />
                  <span className="label absolute top-3 left-3 bg-canyon px-3 py-1 text-accent-foreground">
                    Exhibit {String.fromCharCode(66 + i)}
                  </span>
                </div>
                {card.extras && (
                  <div className="flex gap-2">
                    {card.extras.map((extra) => (
                      <div key={extra.src} className="vintage-print relative aspect-square flex-1 overflow-hidden">
                        <Image
                          src={extra.src || '/placeholder.svg'}
                          alt={extra.alt}
                          fill
                          sizes="(min-width: 768px) 12vw, 25vw"
                          className="film object-cover"
                        />
                      </div>
                    ))}
                  </div>
                )}
                <div className="flex flex-col gap-2 px-2">
                  <h3 className="display text-3xl md:text-4xl">{card.title}</h3>
                  <p className="leading-relaxed text-pretty text-muted-foreground">{card.body}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>

        <Reveal className="mt-16 flex items-center justify-center gap-4 md:mt-24">
          <Star className="size-5 text-sunbelt" />
          <p className="editorial text-center text-3xl text-canyon md:text-4xl">{caseForUtah.closer}</p>
          <Star className="size-5 text-sunbelt" />
        </Reveal>
      </div>
    </section>
  )
}
