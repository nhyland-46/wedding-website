import Image from 'next/image'
import { images, wedding, weddingDate } from '@/lib/content'
import { Reveal } from '@/components/reveal'
import { MountainRidge } from '@/components/graphics'

export function Wedding() {
  return (
    <section id="wedding" aria-labelledby="wedding-title" className="bg-alpine text-basin">
      <MountainRidge className="block h-12 w-full -translate-y-px rotate-180 text-basin md:h-20" />
      <div className="mx-auto max-w-7xl px-5 pt-14 pb-20 md:px-8 md:pt-20 md:pb-32">
        <Reveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-4">
            <p className="label text-sunbelt">{wedding.eyebrow}</p>
            <h2 id="wedding-title" className="display max-w-4xl text-[clamp(2.75rem,7vw,6rem)] text-balance">
              {wedding.headline}
            </h2>
            {!weddingDate.isExact && (
              <p className="label w-fit border border-sunbelt/70 px-3 py-1.5 text-sunbelt">{wedding.dateNote}</p>
            )}
          </div>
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
              <figure className="flex w-full max-w-xs -rotate-1 flex-col gap-2 bg-basin p-2 pb-3 shadow-[8px_8px_0_var(--canyon)] sm:w-3/5 sm:max-w-none">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={images.pergola.src || '/placeholder.svg'}
                    alt={images.pergola.alt}
                    fill
                    sizes="(min-width: 768px) 360px, 80vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="editorial text-base leading-snug text-primary">
                  Red Butte Garden, on a summer visit
                </figcaption>
              </figure>
              <figure className="flex w-full max-w-[14rem] rotate-1 flex-col gap-2 bg-basin p-2 pb-3 shadow-[8px_8px_0_var(--canyon)] sm:mt-10 sm:w-2/5 sm:max-w-none">
                <div className="relative aspect-[4/5] overflow-hidden">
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
            <figure className="flex flex-col gap-4 border-l-4 border-sunbelt pl-6 md:pl-8">
              <p className="label text-sunbelt">A running joke with my mom</p>
              <blockquote className="editorial text-3xl leading-tight text-balance md:text-4xl">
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
