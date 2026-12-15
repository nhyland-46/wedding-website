import Image from 'next/image'
import { ArrowUp } from 'lucide-react'
import { closing, images, navItems, site } from '@/lib/content'
import { Reveal } from '@/components/reveal'

export function Closing() {
  const credits = Object.values(images)
  return (
    <>
      <section aria-labelledby="closing-title" className="relative h-[90svh] min-h-[34rem] overflow-hidden bg-canyon">
        <Image
          src={images.closing.src || '/placeholder.svg'}
          alt={images.closing.alt}
          fill
          sizes="100vw"
          className="object-cover object-bottom"
        />
        <div className="relative mx-auto flex max-w-7xl flex-col gap-5 px-5 pt-16 text-foreground md:px-8 md:pt-20">
          <Reveal className="flex flex-col gap-4">
            <p className="label">{site.dateline}</p>
            <h2 id="closing-title" className="display max-w-5xl text-[clamp(3rem,9vw,8rem)] leading-[0.9] text-balance">
              {site.headline}
            </h2>
          </Reveal>
          <Reveal delay={150} className="flex flex-col gap-2 md:flex-row md:items-baseline md:gap-6">
            <p className="label text-base md:text-lg">{site.secondary}</p>
            <p className="editorial text-xl md:text-2xl">{site.supportingPhrase}</p>
          </Reveal>
          <Reveal delay={250}>
            <p className="editorial max-w-2xl text-2xl leading-snug text-pretty md:text-4xl">{closing.line}</p>
          </Reveal>
          <Reveal delay={350}>
            <p className="display text-4xl md:text-6xl">{site.name}</p>
          </Reveal>
        </div>
      </section>

      <footer className="bg-primary text-primary-foreground">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 px-5 py-14 md:px-8">
          <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
            <div className="flex flex-col gap-2">
              <p className="display text-4xl">{site.name}</p>
              <p className="label text-sunbelt">{site.location}</p>
            </div>
            <nav aria-label="Footer">
              <ul className="flex flex-wrap gap-x-8 gap-y-3">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <a href={item.href} className="label hover:text-sunbelt">
                      {item.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a href="#top" className="label inline-flex items-center gap-2 hover:text-sunbelt">
                    Back to top <ArrowUp className="size-4" />
                  </a>
                </li>
              </ul>
            </nav>
          </div>

          <details className="border-t border-primary-foreground/25 pt-6 text-sm text-primary-foreground/75">
            <summary className="label cursor-pointer text-primary-foreground">Photo credits</summary>
            <ul className="mt-4 grid gap-2 leading-relaxed sm:grid-cols-2">
              {credits.map((img) => (
                <li key={img.src}>
                  <span className="text-primary-foreground">{img.alt.split(' ').slice(0, 6).join(' ')}…</span>
                  {' · '}
                  {img.credit}
                </li>
              ))}
            </ul>
          </details>

          <p className="text-sm text-primary-foreground/70">
            An independent, personal appreciation project. Not affiliated with any brand, team, or tourism board.
          </p>
        </div>
      </footer>
    </>
  )
}
