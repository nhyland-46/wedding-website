import Image from 'next/image'
import { caseForUtah } from '@/lib/content'
import { Reveal } from '@/components/reveal'
import { Star } from '@/components/graphics'

const layout = ['md:col-span-7', 'md:col-span-5', 'md:col-span-4', 'md:col-span-4', 'md:col-span-4']

export function CaseForUtah() {
  return (
    <section id="case" aria-labelledby="case-title" className="bg-background py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-4">
            <p className="label text-canyon">{caseForUtah.eyebrow}</p>
            <h2 id="case-title" className="display text-[clamp(2.75rem,7.5vw,6.5rem)] text-balance">
              {caseForUtah.headline}
            </h2>
          </div>
          <p className="editorial max-w-sm text-2xl leading-snug text-pretty">{caseForUtah.intro}</p>
        </Reveal>

        <ul className="mt-14 grid gap-12 md:mt-20 md:grid-cols-12 md:gap-x-8 md:gap-y-16">
          {caseForUtah.cards.map((card, i) => (
            <Reveal as="li" key={card.title} delay={(i % 3) * 120} className={layout[i]}>
              <article className="flex h-full flex-col gap-4 border-t-2 border-primary pt-4">
                <div className={`relative overflow-hidden ${i === 0 ? 'aspect-[16/10]' : 'aspect-[4/3]'}`}>
                  <Image
                    src={card.image.src || '/placeholder.svg'}
                    alt={card.image.alt}
                    fill
                    sizes="(min-width: 768px) 40vw, 100vw"
                    className="film object-cover"
                  />
                </div>
                {card.extras && (
                  <div className="flex gap-2">
                    {card.extras.map((extra) => (
                      <div key={extra.src} className="relative aspect-square flex-1 overflow-hidden">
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
                <div className="flex flex-col gap-2">
                  <p className="label text-canyon">No. {i + 1} of {caseForUtah.cards.length}</p>
                  <h3 className="display text-3xl md:text-4xl">{card.title}</h3>
                  <p className="max-w-prose text-lg leading-relaxed text-pretty">{card.body}</p>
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
