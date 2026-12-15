import Image from 'next/image'
import { images, type SiteImage } from '@/lib/content'
import { Reveal } from '@/components/reveal'
import { MountainRidge, Pine, Sunburst } from '@/components/graphics'

const cards: { image: SiteImage; caption: string; tilt: string; position?: string }[] = [
  { image: images.usLogHaven, caption: 'Log Haven · Dinner in a snowstorm', tilt: 'md:-rotate-2' },
  {
    image: images.usSnowshoe,
    caption: 'Shoreline Trail · Snowshoes over the city',
    tilt: 'md:rotate-1 md:-translate-y-6',
    position: 'object-[center_75%]',
  },
  {
    image: images.usArchLaughing,
    caption: 'Delicate Arch · Worth every step',
    tilt: 'md:rotate-2',
    position: 'object-[80%_center]',
  },
]

export function Postcards() {
  return (
    <section id="postcards" aria-labelledby="postcards-title" className="bg-background py-20 md:py-28">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 md:px-8">
        <Reveal className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <h2 id="postcards-title" className="display max-w-2xl text-[clamp(2.75rem,7vw,5.5rem)] text-balance text-primary">
            Wish you were <span className="text-canyon">here.</span>
          </h2>
          <div aria-hidden="true" className="flex items-end gap-4">
            <MountainRidge className="h-10 w-28 text-primary" />
            <Sunburst className="animate-sun size-12 text-canyon" />
            <span className="flex items-end">
              <Pine className="h-12 w-7 text-primary" />
              <Pine className="h-8 w-5 text-primary" />
            </span>
          </div>
        </Reveal>

        <ul className="grid gap-8 sm:grid-cols-3 md:gap-6">
          {cards.map((card, i) => (
            <Reveal as="li" key={card.image.src} delay={i * 140} className={card.tilt}>
              <figure className="flex flex-col gap-3 bg-basin p-3 pb-4 shadow-[0_18px_40px_-18px_color-mix(in_oklab,var(--wasatch)_55%,transparent)] ring-1 ring-primary/10">
                <div className="vintage-print relative aspect-[4/5] overflow-hidden">
                  <Image
                    src={card.image.src || '/placeholder.svg'}
                    alt={card.image.alt}
                    fill
                    sizes="(min-width: 640px) 33vw, 100vw"
                    className={`film object-cover ${card.position ?? ''}`}
                  />
                </div>
                <figcaption className="label text-primary">{card.caption}</figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
