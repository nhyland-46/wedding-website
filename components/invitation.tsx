import { ArrowUpRight } from 'lucide-react'
import { CONTACT_EMAIL, invitation, mailtoHref } from '@/lib/content'
import { Reveal } from '@/components/reveal'
import { Pine, TravelStamp } from '@/components/graphics'

export function Invitation() {
  return (
    <section
      id="collaborate"
      aria-labelledby="collaborate-title"
      className="relative overflow-hidden bg-primary py-20 text-primary-foreground md:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="flex flex-col gap-4">
          <p className="label text-sunbelt">The Invitation · To the Utah brands I love</p>
          <h2 id="collaborate-title" className="display max-w-5xl text-[clamp(3rem,9vw,8rem)] text-balance">
            {invitation.headline}
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-12 md:mt-20 md:grid-cols-12">
          <Reveal className="relative md:col-span-7">
            <div className="relative bg-basin p-7 text-foreground shadow-[10px_10px_0_var(--sunbelt)] md:-rotate-1 md:p-12">
              <TravelStamp
                text="Utah · Est. forever · SLC · "
                className="absolute -top-10 -right-4 size-24 rounded-full bg-canyon text-accent-foreground md:-top-12 md:-right-8 md:size-28"
              >
                <Pine className="h-8 w-5 text-sunbelt" />
              </TravelStamp>
              <p className="label text-canyon">Dear Utah,</p>
              <div className="mt-6 flex flex-col gap-5 text-lg leading-relaxed text-pretty">
                {invitation.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
                <p className="editorial text-2xl leading-snug text-canyon">{invitation.closer}</p>
              </div>
              <p className="editorial mt-8 text-xl">— a Utah girl, coming home to get married</p>
            </div>
          </Reveal>

          <Reveal delay={150} className="flex flex-col gap-8 md:col-span-5">
            <h3 className="label text-sunbelt">Ways to be part of it</h3>
            <ul className="border-t border-primary-foreground/30">
              {invitation.ways.map((way) => (
                <li
                  key={way.title}
                  className={
                    'featured' in way && way.featured
                      ? 'flex gap-4 border-b border-primary-foreground/30 bg-primary-foreground/10 px-4 py-5'
                      : 'flex gap-4 border-b border-primary-foreground/30 py-5'
                  }
                >
                  <Pine className="mt-1 h-7 w-4 shrink-0 text-sunbelt" />
                  <div className="flex flex-col gap-1">
                    {'featured' in way && way.featured ? (
                      <p className="label text-sunbelt">Starting here</p>
                    ) : null}
                    <p className="display text-2xl md:text-3xl">{way.title}</p>
                    <p className="leading-relaxed text-primary-foreground/80">{way.body}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="flex flex-col gap-3">
              <a
                href={mailtoHref()}
                className="group inline-flex items-center justify-between gap-4 bg-sunbelt px-7 py-5 text-secondary-foreground transition-colors hover:bg-basin focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-sunbelt"
              >
                <span className="display text-2xl md:text-3xl">JOIN THE CELEBRATION</span>
                <ArrowUpRight className="size-7 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </a>
              <p className="text-sm text-primary-foreground/80">
                {'Opens an email to '}
                <a href={`mailto:${CONTACT_EMAIL}`} className="underline underline-offset-4 hover:text-sunbelt">
                  {CONTACT_EMAIL}
                </a>
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
