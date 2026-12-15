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
        <p className="label max-w-56 text-sm leading-relaxed md:text-base">
          A love letter
          <br />
          to the place
          <br />
          <span className="relative inline-block">
            I&apos;m
            <span aria-hidden="true" className="absolute -bottom-1 left-0 h-1 w-full -rotate-3 rounded-full bg-sunbelt" />
          </span>{' '}
          from.
        </p>

        <h1
          id="hero-title"
          className="display origin-left -rotate-6 pb-6 text-[clamp(5rem,19vw,17rem)] [text-shadow:0_6px_0_color-mix(in_oklab,var(--wasatch)_35%,transparent)] md:pl-10"
        >
          UTAH
          <br />
          <span className="md:pl-[0.4em]">IS COOL.</span>
        </h1>
      </div>

      <div className="relative mt-[4vw] md:-mt-[7vw]">
        <Swoosh className="pointer-events-none absolute inset-x-0 -top-[14vw] z-[5] h-[34vw] w-full" />

        <div className="vintage-print relative h-[62svh] min-h-96 w-full md:h-[78svh]">
          <Image
            src={images.wildflowers.src || '/placeholder.svg'}
            alt={images.wildflowers.alt}
            fill
            priority
            sizes="100vw"
            className="film object-cover object-[center_70%]"
          />
          <div aria-hidden="true" className="absolute inset-x-0 top-0 h-2/5 bg-gradient-to-b from-alpine via-alpine/60 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 z-10 flex flex-col items-center gap-2 bg-gradient-to-t from-wasatch/80 to-transparent px-5 pt-24 pb-8 text-center">
            <p className="label text-sm text-basin md:text-lg">{site.location}</p>
            <p className="max-w-md text-sm leading-relaxed text-basin/85">{site.supporting}</p>
          </div>
        </div>
      </div>

      <a
        href="#postcards"
        className="absolute top-[42svh] right-4 z-20 md:top-auto text-basin transition-transform hover:scale-105 md:right-12 md:bottom-12"
      >
        <TravelStamp text="Scroll on · Scroll on · " className="size-24 rounded-full bg-wasatch md:size-32">
          <ArrowDown className="size-6 text-sunbelt md:size-7" />
        </TravelStamp>
        <span className="sr-only">Scroll to postcards</span>
      </a>
    </section>
  )
}
