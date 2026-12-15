import Image from 'next/image'
import { culture, images } from '@/lib/content'
import { Reveal } from '@/components/reveal'
import { Star } from '@/components/graphics'

export function Culture() {
  const { coffee, mountain, sports, legends, summer } = culture
  return (
    <section id="culture" aria-labelledby="culture-title" className="bg-background py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="flex flex-col gap-4">
          <p className="label text-canyon">The Culture · Life in the Beehive State</p>
          <h2 id="culture-title" className="display max-w-5xl text-[clamp(3rem,9vw,8rem)] text-balance">
            {culture.headline}
          </h2>
        </Reveal>

        {/* Coffee + Mountain */}
        <div className="mt-16 grid gap-10 md:mt-24 md:grid-cols-12">
          <Reveal as="figure" className="flex flex-col gap-5 md:col-span-7">
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image
                src={images.coffee.src || '/placeholder.svg'}
                alt={images.coffee.alt}
                fill
                sizes="(min-width: 768px) 58vw, 100vw"
                className="film object-cover"
              />
            </div>
            <figcaption className="flex flex-col gap-3">
              <p className="label text-canyon">{coffee.title}</p>
              <p className="display text-4xl text-balance md:text-5xl">{coffee.quote}</p>
              <p className="max-w-xl leading-relaxed text-muted-foreground">{coffee.body}</p>
            </figcaption>
          </Reveal>

          <Reveal as="figure" delay={150} className="flex flex-col gap-5 md:col-span-5 md:pt-32">
            <div className="relative aspect-[3/4] overflow-hidden">
              <Image
                src={images.hikers.src || '/placeholder.svg'}
                alt={images.hikers.alt}
                fill
                sizes="(min-width: 768px) 40vw, 100vw"
                className="film object-cover"
              />
            </div>
            <figcaption className="flex flex-col gap-3">
              <p className="label text-canyon">{mountain.title}</p>
              <p className="editorial text-3xl leading-snug text-balance">{mountain.quote}</p>
              <p className="leading-relaxed text-muted-foreground">{mountain.body}</p>
            </figcaption>
          </Reveal>
        </div>
      </div>

      {/* Sports */}
      <article aria-labelledby="sports-title" className="mt-20 bg-sunbelt text-secondary-foreground md:mt-32">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-12 md:px-8 md:py-24">
          <Reveal className="flex flex-col gap-6 md:col-span-6">
            <p className="label">{sports.title}</p>
            <h3 id="sports-title" className="display text-5xl text-balance md:text-7xl">
              {sports.quote}
            </h3>
            <ul className="mt-2 border-t-4 border-foreground">
              {sports.teams.map((team) => (
                <li
                  key={team.name}
                  className="flex items-baseline justify-between gap-4 border-b-2 border-foreground py-4"
                >
                  <span className="display text-3xl md:text-4xl">{team.name}</span>
                  <span className="label">{team.sport}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <div className="flex flex-col gap-6 md:col-span-6">
            <Reveal variant="image" className="relative aspect-[16/10] overflow-hidden">
              <Image
                src={images.ballpark.src || '/placeholder.svg'}
                alt={images.ballpark.alt}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="film object-cover"
              />
            </Reveal>
            <Reveal delay={150} className="flex gap-0 bg-primary text-primary-foreground">
              <div className="relative w-2/5 shrink-0">
                <Image
                  src={images.deltaCenter.src || '/placeholder.svg'}
                  alt={images.deltaCenter.alt}
                  fill
                  sizes="20vw"
                  className="film object-cover"
                />
              </div>
              <div className="flex flex-col gap-3 border-l-4 border-dashed border-sunbelt p-6">
                <p className="label text-sunbelt">Field report · Admit one</p>
                <p className="leading-relaxed">{sports.anecdote}</p>
              </div>
            </Reveal>
          </div>
        </div>
      </article>

      {/* Local legends + Summer */}
      <div className="mx-auto grid max-w-7xl gap-12 px-5 pt-20 md:grid-cols-12 md:px-8 md:pt-32">
        <Reveal className="flex flex-col gap-6 md:col-span-5">
          <p className="label text-canyon">{legends.title}</p>
          <h3 className="display text-5xl text-balance md:text-6xl">{legends.quote}</h3>
          <p className="leading-relaxed text-muted-foreground">{legends.body}</p>
          <ul className="flex flex-wrap gap-x-4 gap-y-2" aria-label="Kinds of local businesses">
            {legends.kinds.map((kind) => (
              <li key={kind} className="editorial flex items-center gap-4 text-2xl text-canyon">
                {kind}
                <Star className="size-3 text-sunbelt" />
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal as="figure" delay={150} className="flex flex-col gap-5 md:col-span-7">
          <div className="relative aspect-[16/10] overflow-hidden">
            <Image
              src={images.patio.src || '/placeholder.svg'}
              alt={images.patio.alt}
              fill
              sizes="(min-width: 768px) 58vw, 100vw"
              className="film object-cover"
            />
          </div>
          <figcaption className="flex flex-col gap-3">
            <p className="label text-canyon">{summer.title}</p>
            <p className="display text-4xl text-balance md:text-5xl">{summer.quote}</p>
            <p className="max-w-xl leading-relaxed text-muted-foreground">{summer.body}</p>
          </figcaption>
        </Reveal>
      </div>
    </section>
  )
}
