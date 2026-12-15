import Image from 'next/image'
import { images, story } from '@/lib/content'
import { Reveal } from '@/components/reveal'
import { Pine, Sunburst } from '@/components/graphics'

export function Story() {
  const [first, ...rest] = story.paragraphs
  return (
    <section id="story" aria-labelledby="story-title" className="bg-background py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="flex flex-col gap-4">
          <p className="label text-canyon">The Story · Field notes from a Utah girl</p>
          <h2 id="story-title" className="display max-w-5xl text-[clamp(3rem,9vw,8rem)] text-balance">
            {story.headline}
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-12 md:mt-20 md:grid-cols-12 md:gap-10">
          <div className="relative md:col-span-5">
            <Reveal variant="image" className="relative aspect-[4/5] w-full overflow-hidden">
              <Image
                src={images.wildflowers.src || '/placeholder.svg'}
                alt={images.wildflowers.alt}
                fill
                sizes="(min-width: 768px) 40vw, 100vw"
                className="film object-cover"
              />
            </Reveal>
            <Reveal delay={200} className="relative -mt-16 ml-auto w-3/5 border-8 border-background md:-mr-10">
              <div className="relative aspect-[4/3]">
                <Image
                  src={images.ensignPeak.src || '/placeholder.svg'}
                  alt={images.ensignPeak.alt}
                  fill
                  sizes="(min-width: 768px) 25vw, 60vw"
                  className="film object-cover"
                />
              </div>
            </Reveal>
            <p className="label mt-3 text-muted-foreground">Albion Basin, July · Salt Lake from Ensign Peak</p>
          </div>

          <div className="flex flex-col gap-10 md:col-span-6 md:col-start-7 md:pt-8">
            <Reveal className="flex flex-col gap-5 text-lg leading-relaxed text-pretty">
              <p className="editorial text-3xl leading-snug md:text-4xl">{first}</p>
              {rest.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </Reveal>

            <Reveal as="figure" className="relative border-y-2 border-foreground py-8">
              <Sunburst className="animate-sun absolute -top-10 -left-6 size-20 text-sunbelt" />
              <blockquote className="display relative text-4xl text-canyon text-balance md:text-5xl">
                {'“'}
                {story.pullQuote}
                {'”'}
              </blockquote>
            </Reveal>

            <Reveal className="grid gap-6 sm:grid-cols-2">
              <div className="flex flex-col gap-3 bg-primary p-6 text-primary-foreground">
                <p className="label text-sunbelt">Red Butte Garden · June 2028</p>
                <p className="editorial text-xl leading-snug">{story.orangerie}</p>
                <Pine className="mt-auto h-10 w-6 self-end text-sunbelt" />
              </div>
              <div className="flex flex-col gap-3 bg-sunbelt p-6 text-secondary-foreground">
                <p className="label">Boston → Salt Lake City</p>
                <p className="leading-relaxed">{story.boston}</p>
              </div>
            </Reveal>

            <Reveal>
              <p className="editorial text-2xl text-canyon">{story.signoff}</p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
