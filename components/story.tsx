import Image from 'next/image'
import { about, images, type SiteImage } from '@/lib/content'
import { Reveal } from '@/components/reveal'
import { MountainRidge, Sunburst } from '@/components/graphics'

const memories: { image: SiteImage; caption: string; tilt: string; position?: string }[] = [
  { image: images.usSnowshoe, caption: 'Shoreline Trail, over the city', tilt: '-rotate-2', position: 'object-[center_75%]' },
  { image: images.coffee, caption: 'Finals-week fuel', tilt: 'rotate-2' },
  { image: images.kilby, caption: 'A Kilby Court kind of night', tilt: 'rotate-1', position: 'object-[45%_center]' },
  { image: images.usLogHaven, caption: 'Log Haven in a snowstorm', tilt: '-rotate-1' },
  { image: images.usSkiing, caption: 'Ski days', tilt: 'rotate-2', position: 'object-[center_40%]' },
  { image: images.usArchLaughing, caption: 'Delicate Arch, worth it', tilt: '-rotate-2', position: 'object-[80%_center]' },
]

export function Story() {
  return (
    <section id="about" aria-labelledby="about-title" className="bg-basin py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-4">
            <p className="label text-canyon">{about.eyebrow}</p>
            <h2 id="about-title" className="display max-w-5xl text-[clamp(3rem,8.5vw,7.5rem)] text-balance">
              {about.headline}
            </h2>
          </div>
          <div aria-hidden="true" className="hidden items-end gap-3 md:flex">
            <MountainRidge className="h-10 w-28 text-primary" />
            <Sunburst className="animate-sun size-14 text-canyon" />
          </div>
        </Reveal>

        <div className="mt-14 grid gap-14 md:mt-20 md:grid-cols-12 md:gap-10">
          <Reveal className="flex flex-col gap-6 md:col-span-5">
            <p className="editorial text-2xl leading-snug text-pretty md:text-3xl">{about.intro}</p>
            <p className="label text-canyon">I love this city</p>
            <ul className="flex flex-col gap-4">
              {about.loves.map((line) => (
                <li key={line} className="border-l-4 border-sunbelt pl-4 text-lg leading-relaxed text-pretty">
                  {line}
                </li>
              ))}
            </ul>
            {about.outro.map((p, i) => (
              <p
                key={p}
                className={i === about.outro.length - 1 ? 'editorial text-2xl leading-snug text-canyon' : 'text-lg leading-relaxed'}
              >
                {p}
              </p>
            ))}
          </Reveal>

          <ul className="grid grid-cols-2 content-start gap-5 md:col-span-7 md:grid-cols-3 md:gap-4 md:pt-4" aria-label="Memories from Salt Lake City">
            {memories.map((m, i) => (
              <Reveal as="li" key={m.image.src} delay={(i % 3) * 100} className={m.tilt}>
                <figure className="flex flex-col gap-2 bg-background p-2 pb-3 shadow-[0_14px_30px_-16px_color-mix(in_oklab,var(--wasatch)_55%,transparent)] ring-1 ring-primary/10">
                  <div className="vintage-print relative aspect-[4/5] overflow-hidden">
                    <Image
                      src={m.image.src || '/placeholder.svg'}
                      alt={m.image.alt}
                      fill
                      sizes="(min-width: 768px) 20vw, 50vw"
                      className={`film object-cover ${m.position ?? ''}`}
                    />
                  </div>
                  <figcaption className="editorial text-base leading-snug text-primary">{m.caption}</figcaption>
                </figure>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
