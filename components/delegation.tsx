import Image from 'next/image'
import { delegation, images } from '@/lib/content'
import { Reveal } from '@/components/reveal'
import { Star, TravelStamp } from '@/components/graphics'

export function Delegation() {
  return (
    <section id="delegation" aria-labelledby="delegation-title" className="bg-background py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="flex flex-col gap-4">
          <p className="label text-canyon">{delegation.eyebrow} · Boston, Massachusetts</p>
          <h2 id="delegation-title" className="display max-w-5xl text-[clamp(3rem,9vw,8rem)] text-balance">
            {delegation.headline}
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-16 md:mt-20 md:grid-cols-12 md:gap-10">
          <div className="relative md:col-span-5">
            <Reveal variant="image" className="relative md:-rotate-2">
              <figure className="flex flex-col gap-3 bg-basin p-3 pb-5 shadow-[0_22px_44px_-20px_color-mix(in_oklab,var(--wasatch)_60%,transparent)] ring-1 ring-primary/10">
                <div className="vintage-print relative aspect-[986/1208] overflow-hidden">
                  <Image
                    src={images.inLaws.src || '/placeholder.svg'}
                    alt={images.inLaws.alt}
                    fill
                    sizes="(min-width: 768px) 40vw, 100vw"
                    className="film object-cover"
                  />
                </div>
                <figcaption className="label flex items-center justify-between text-primary">
                  <span>Greetings from Boston</span>
                  <span className="text-muted-foreground">Est. a long time ago</span>
                </figcaption>
              </figure>
              <span
                aria-hidden="true"
                className="absolute -top-3 left-1/2 h-7 w-28 -translate-x-1/2 rotate-3 bg-sunbelt/70"
              />
            </Reveal>

            <TravelStamp
              text="Boston · Mass. · The delegation · "
              className="absolute -top-8 -right-2 size-24 rounded-full bg-canyon text-accent-foreground md:-right-8 md:size-28"
            >
              <Star className="size-5 text-sunbelt" />
            </TravelStamp>
          </div>

          <div className="flex flex-col gap-8 md:col-span-6 md:col-start-7">
            <Reveal className="flex flex-col gap-5 text-lg leading-relaxed text-pretty">
              {delegation.opening.map((p) => (
                <p key={p}>{p}</p>
              ))}
              <p className="editorial text-2xl leading-snug md:text-3xl">{delegation.problem}</p>
            </Reveal>

            <Reveal delay={120}>
            <ul className="flex flex-col gap-3" aria-label="Things the Hylands have said about Utah">
              {delegation.questions.map((q, i) => (
                <li
                  key={q}
                  className={`display w-fit bg-primary px-5 py-3 text-2xl text-primary-foreground md:text-3xl ${
                    i === 1 ? 'ml-6 rotate-1 bg-canyon text-accent-foreground' : i === 2 ? 'ml-2 -rotate-1' : '-rotate-1'
                  }`}
                >
                  {'“'}
                  {q}
                  {'”'}
                </li>
              ))}
            </ul>
            </Reveal>

            <Reveal className="flex flex-col gap-5 text-lg leading-relaxed text-pretty">
              {delegation.closing.map((p) => (
                <p key={p}>{p}</p>
              ))}
              <p className="editorial border-t-2 border-foreground pt-5 text-2xl leading-snug text-canyon">
                {delegation.signoff}
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
