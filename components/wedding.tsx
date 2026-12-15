import Image from 'next/image'
import { images, wedding } from '@/lib/content'
import { Reveal } from '@/components/reveal'
import { MountainRidge, Pine, Sunburst, TravelStamp } from '@/components/graphics'

export function Wedding() {
  return (
    <section id="wedding" aria-labelledby="wedding-title" className="bg-alpine text-basin">
      <MountainRidge className="block h-12 w-full -translate-y-px rotate-180 text-basin md:h-20" />
      <div className="mx-auto max-w-7xl px-5 pt-14 pb-20 md:px-8 md:pt-20 md:pb-32">
        <Reveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-4">
            <p className="label text-sunbelt">{wedding.eyebrow}</p>
            <h2 id="wedding-title" className="display max-w-5xl text-[clamp(3rem,8.5vw,7.5rem)] text-balance">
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
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-wasatch/85 to-transparent px-6 pt-20 pb-6 md:px-10 md:pb-8">
              <p className="display text-3xl text-basin md:text-5xl">{wedding.venue}</p>
            </div>
          </Reveal>
          <TravelStamp
            text="Red Butte Garden · June 2028 · "
            className="absolute -top-10 right-4 size-24 rounded-full bg-primary text-sunbelt md:-top-14 md:right-10 md:size-32"
          >
            <Pine className="h-8 w-5 text-sunbelt md:h-10 md:w-6" />
          </TravelStamp>
        </div>

        <div className="mt-16 grid gap-12 md:mt-20 md:grid-cols-12 md:gap-10">
          <Reveal className="flex flex-col gap-6 md:col-span-6">
            <p className="editorial text-3xl leading-snug text-pretty md:text-4xl">{wedding.intro}</p>
            {wedding.paragraphs.map((p) => (
              <p key={p} className="text-lg leading-relaxed text-pretty">
                {p}
              </p>
            ))}
            <div className="mt-4 flex flex-col gap-8 sm:flex-row sm:items-start sm:gap-6">
              <figure className="flex w-full max-w-xs -rotate-2 flex-col gap-2 bg-basin p-2 pb-3 shadow-[10px_10px_0_var(--canyon)] sm:w-3/5 sm:max-w-none">
                <div className="vintage-print relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={images.pergola.src || '/placeholder.svg'}
                    alt={images.pergola.alt}
                    fill
                    sizes="(min-width: 768px) 360px, 80vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="editorial text-base leading-snug text-primary">
                  Right where we&apos;ll say &ldquo;I do&rdquo;
                </figcaption>
              </figure>
              <figure className="flex w-full max-w-[14rem] rotate-2 flex-col gap-2 bg-basin p-2 pb-3 shadow-[10px_10px_0_var(--canyon)] sm:mt-10 sm:w-2/5 sm:max-w-none">
                <div className="vintage-print relative aspect-[4/5] overflow-hidden">
                  <Image
                    src={images.concert.src || '/placeholder.svg'}
                    alt={images.concert.alt}
                    fill
                    sizes="(min-width: 768px) 240px, 60vw"
                    className="object-cover object-[center_35%]"
                  />
                </div>
                <figcaption className="editorial text-base leading-snug text-primary">Summer show nights</figcaption>
              </figure>
            </div>
          </Reveal>

          <Reveal delay={150} className="flex flex-col gap-8 md:col-span-5 md:col-start-8">
            <figure className="flex flex-col gap-4 bg-canyon p-7 text-accent-foreground md:rotate-1 md:p-10">
              <p className="label text-sunbelt">Me and my mom, a while back</p>
              <blockquote className="display text-3xl text-balance md:text-4xl">
                {'“'}
                {wedding.quote}
                {'”'}
              </blockquote>
            </figure>
            <div className="flex flex-col gap-4 text-lg leading-relaxed text-pretty">
              {wedding.beyond.map((p, i) => (
                <p key={p} className={i === wedding.beyond.length - 1 ? 'editorial text-2xl text-sunbelt' : ''}>
                  {p}
                </p>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-16 border-t-2 border-basin/40 pt-10 md:mt-20">
          <p className="editorial max-w-4xl text-2xl leading-snug text-pretty md:text-4xl">{wedding.closer}</p>
        </Reveal>
      </div>
    </section>
  )
}
