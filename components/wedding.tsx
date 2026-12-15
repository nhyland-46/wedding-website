import Image from 'next/image'
import { images, wedding } from '@/lib/content'
import { Reveal } from '@/components/reveal'
import { MountainRidge, Pine, Sunburst, TravelStamp } from '@/components/graphics'

export function Wedding() {
  return (
    <section id="wedding" aria-labelledby="wedding-title" className="bg-alpine text-foreground">
      <MountainRidge className="block h-12 w-full -translate-y-px rotate-180 text-background md:h-20" />
      <div className="mx-auto max-w-7xl px-5 pt-14 pb-20 md:px-8 md:pt-20 md:pb-32">
        <Reveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-4">
            <p className="label text-basin">The Wedding · {wedding.date}</p>
            <h2 id="wedding-title" className="display max-w-5xl text-[clamp(3rem,9vw,8rem)] text-balance">
              {wedding.headline}
            </h2>
          </div>
          <Sunburst className="animate-sun hidden size-28 shrink-0 text-sunbelt md:block" />
        </Reveal>

        <div className="relative mt-12 md:mt-16">
          <Reveal
            variant="image"
            className="vintage-print relative aspect-[4/3] w-full overflow-hidden border-8 border-basin shadow-[12px_12px_0_var(--canyon)] md:aspect-[16/8]"
          >
            <Image
              src={images.orangerie.src || '/placeholder.svg'}
              alt={images.orangerie.alt}
              fill
              sizes="(min-width: 1280px) 1216px, 100vw"
              className="object-cover"
            />
          </Reveal>
          <TravelStamp
            text="Red Butte Garden · June 2028 · "
            className="absolute -bottom-10 left-4 size-24 rounded-full bg-primary text-sunbelt md:-bottom-14 md:left-10 md:size-32"
          >
            <Pine className="h-8 w-5 text-sunbelt md:h-10 md:w-6" />
          </TravelStamp>
        </div>

        <div className="mt-20 grid gap-12 md:mt-24 md:grid-cols-12 md:gap-10">
          <Reveal className="flex flex-col gap-6 md:col-span-6">
            <p className="editorial text-3xl leading-snug text-pretty md:text-4xl">{wedding.intro}</p>
            {wedding.paragraphs.map((p) => (
              <p key={p} className="text-lg leading-relaxed text-pretty">
                {p}
              </p>
            ))}
          </Reveal>

          <Reveal delay={150} className="flex flex-col gap-6 md:col-span-5 md:col-start-8">
            <figure className="flex flex-col gap-4 bg-canyon p-7 text-accent-foreground md:rotate-1 md:p-10">
              <p className="label text-sunbelt">A promise to myself, age eight</p>
              <blockquote className="display text-4xl text-balance md:text-5xl">
                {'“'}
                {wedding.quote}
                {'”'}
              </blockquote>
            </figure>
            <div className="relative aspect-[4/3] w-full overflow-hidden">
              <Image
                src={images.wildflowers.src || '/placeholder.svg'}
                alt={images.wildflowers.alt}
                fill
                sizes="(min-width: 768px) 40vw, 100vw"
                className="film object-cover"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
