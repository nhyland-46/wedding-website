import Image from 'next/image'
import { ArrowDown } from 'lucide-react'
import { images, site } from '@/lib/content'
import { Swoosh, TravelStamp } from '@/components/graphics'

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative overflow-hidden bg-alpine text-basin"
    >
      <div className="relative z-10 mx-auto flex max-w-7xl flex-col gap-6 px-5 pt-28 md:px-8 md:pt-36">
        <p className="label text-sm text-sunbelt md:text-base">{site.dateline}</p>

        <h1
          id="hero-title"
          className="display origin-left -rotate-3 text-[clamp(3.75rem,12.5vw,11.5rem)] leading-[0.85] text-balance [text-shadow:0_6px_0_color-mix(in_oklab,var(--wasatch)_35%,transparent)]"
        >
          A wedding to change your{' '}
          <span className="relative inline-block text-sunbelt">
            altitude.
            <span aria-hidden="true" className="absolute -bottom-2 left-0 h-2 w-full -rotate-2 rounded-full bg-canyon" />
          </span>
        </h1>

        <div className="flex max-w-3xl flex-col gap-2 pt-6 pb-10 md:pl-2 md:pb-24">
          <p className="label text-base md:text-xl">{site.secondary}</p>
          <p className="editorial text-xl text-basin/85 md:text-2xl">{site.supportingPhrase}</p>
        </div>
      </div>

      <div className="relative mt-[6vw] md:-mt-[2vw]">
        <Swoosh className="pointer-events-none absolute inset-x-0 -top-[14vw] z-[5] h-[34vw] w-full" />

        <div className="vintage-print relative h-[62svh] min-h-96 w-full md:h-[74svh]">
          <Image
            src={images.hero.src || '/placeholder.svg'}
            alt={images.hero.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-[center_60%]"
          />
          <div aria-hidden="true" className="absolute inset-x-0 top-0 h-2/5 bg-gradient-to-b from-alpine via-alpine/60 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 z-10 flex flex-col items-center gap-2 bg-gradient-to-t from-wasatch/85 to-transparent px-5 pt-24 pb-8 text-center">
            <p className="max-w-lg text-base leading-relaxed text-pretty text-basin md:text-lg">{site.supporting}</p>
          </div>
        </div>
      </div>

      <a
        href="#delegation"
        className="absolute top-[52svh] right-4 z-20 text-basin transition-transform hover:scale-105 md:top-auto md:right-12 md:bottom-12"
      >
        <TravelStamp text="Boston → SLC · Boston → SLC · " className="size-24 rounded-full bg-wasatch md:size-32">
          <ArrowDown className="size-6 text-sunbelt md:size-7" />
        </TravelStamp>
        <span className="sr-only">Meet the Boston delegation</span>
      </a>
    </section>
  )
}
