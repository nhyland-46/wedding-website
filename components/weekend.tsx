import Image from 'next/image'
import { images, weekend } from '@/lib/content'
import { Reveal } from '@/components/reveal'
import { Star } from '@/components/graphics'

export function Weekend() {
  return (
    <section id="weekend" aria-labelledby="weekend-title" className="bg-background pt-20 md:pt-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-4">
            <p className="label text-canyon">The Weekend · Boston meets the Wasatch</p>
            <h2 id="weekend-title" className="display text-[clamp(3rem,9vw,8rem)] text-balance">
              {weekend.headline}
            </h2>
          </div>
          <p className="editorial max-w-sm text-2xl leading-snug text-pretty">{weekend.intro}</p>
        </Reveal>

        <ul className="mt-14 grid gap-x-6 gap-y-10 sm:grid-cols-2 md:mt-20 lg:grid-cols-3">
          {weekend.stops.map((stop, i) => (
            <Reveal as="li" key={stop.title} delay={(i % 3) * 120} className="flex flex-col gap-3">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={stop.image.src || '/placeholder.svg'}
                  alt={stop.image.alt}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="film object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
              <div className="flex items-baseline justify-between gap-4 border-t-2 border-foreground pt-3">
                <h3 className="display text-3xl">{stop.title}</h3>
                <p className="label text-right text-muted-foreground">{stop.note}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>

      <article aria-labelledby="blimp-title" className="mt-20 bg-sunbelt text-secondary-foreground md:mt-32">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-12 md:items-center md:px-8 md:py-24">
          <Reveal className="flex flex-col gap-5 md:col-span-5">
            <p className="label">Utah sports · A true story</p>
            <h3 id="blimp-title" className="display text-5xl text-balance md:text-7xl">
              The blimp that converted a Bostonian.
            </h3>
          </Reveal>
          <Reveal delay={150} className="flex bg-primary text-primary-foreground md:col-span-7">
            <div className="relative w-2/5 shrink-0">
              <Image
                src={images.deltaCenter.src || '/placeholder.svg'}
                alt={images.deltaCenter.alt}
                fill
                sizes="(min-width: 768px) 25vw, 40vw"
                className="film object-cover"
              />
            </div>
            <div className="flex flex-col gap-4 border-l-4 border-dashed border-sunbelt p-6 md:p-8">
              <p className="label text-sunbelt">{weekend.blimp.label}</p>
              <p className="leading-relaxed">{weekend.blimp.body}</p>
              <p className="display flex items-center gap-3 text-3xl text-sunbelt">
                <Star className="size-4" />
                {weekend.blimp.score}
              </p>
            </div>
          </Reveal>
        </div>
      </article>
    </section>
  )
}
