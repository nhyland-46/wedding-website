import Image from 'next/image'
import { images, type SiteImage } from '@/lib/content'
import { Reveal } from '@/components/reveal'
import { MountainRidge } from '@/components/graphics'

function Photo({ image, sizes, className }: { image: SiteImage; sizes: string; className?: string }) {
  return (
    <Reveal variant="image" className={`relative overflow-hidden ${className ?? ''}`}>
      <Image src={image.src || '/placeholder.svg'} alt={image.alt} fill sizes={sizes} className="film object-cover" />
    </Reveal>
  )
}

export function Destination() {
  return (
    <section id="destination" aria-labelledby="destination-title" className="bg-background">
      <div className="mx-auto max-w-7xl px-5 pt-20 pb-14 md:px-8 md:pt-32 md:pb-20">
        <Reveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-4">
            <p className="label text-canyon">The Destination · A guided tour</p>
            <h2 id="destination-title" className="display text-[clamp(3rem,9vw,8rem)] text-balance">
              THIS IS
              <br />
              SALT LAKE CITY.
            </h2>
          </div>
          <p className="editorial max-w-sm text-2xl leading-snug text-pretty">
            Forty minutes from downtown to the top of the mountain. Some things you have to see to believe.
          </p>
        </Reveal>
      </div>

      {/* The Wasatch */}
      <article aria-labelledby="wasatch-title">
        <div className="relative h-[80svh] min-h-[32rem] w-full overflow-hidden">
          <Image
            src={images.lakeBlanche.src || '/placeholder.svg'}
            alt={images.lakeBlanche.alt}
            fill
            sizes="100vw"
            className="film object-cover"
          />
          <div className="absolute inset-x-0 bottom-0 bg-primary/85 text-primary-foreground backdrop-blur-sm">
            <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-8 md:flex-row md:items-end md:justify-between md:px-8 md:py-10">
              <h3 id="wasatch-title" className="display text-6xl md:text-8xl">
                The Wasatch
              </h3>
              <p className="max-w-md leading-relaxed text-primary-foreground/90">
                The greatest snow on earth in winter. Alpine lakes, granite peaks, and wildflower meadows in summer.
                The skyline of every Salt Lake morning.
              </p>
            </div>
          </div>
        </div>
        <ul className="mx-auto grid max-w-7xl gap-6 px-5 py-12 sm:grid-cols-3 md:px-8">
          {[
            { image: images.snowbirdSkiing, title: 'Skiing', note: '500+ inches a season' },
            { image: images.lakeBlanche, title: 'Alpine lakes', note: 'Lake Blanche, Twin Peaks Wilderness' },
            { image: images.wildflowers, title: 'Wildflowers', note: 'Albion Basin, late July' },
          ].map((item, i) => (
            <Reveal as="li" key={item.title} delay={i * 120} className="flex flex-col gap-3">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={item.image.src || '/placeholder.svg'}
                  alt={item.image.alt}
                  fill
                  sizes="(min-width: 640px) 33vw, 100vw"
                  className="film object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
              <div className="flex items-baseline justify-between gap-4 border-t-2 border-foreground pt-3">
                <h4 className="display text-3xl">{item.title}</h4>
                <p className="label text-right text-muted-foreground">{item.note}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </article>

      {/* The City */}
      <article aria-labelledby="city-title" className="bg-alpine text-foreground">
        <MountainRidge className="block h-12 w-full -translate-y-px text-background md:h-20" />
        <div className="mx-auto grid max-w-7xl gap-10 px-5 pt-10 pb-20 md:grid-cols-12 md:px-8 md:pb-28">
          <div className="md:col-span-7">
            <Photo image={images.skyline} sizes="(min-width: 768px) 58vw, 100vw" className="aspect-[16/9] w-full" />
          </div>
          <Reveal className="flex flex-col gap-5 md:col-span-5 md:justify-end">
            <p className="label">Downtown · 4,226 ft</p>
            <h3 id="city-title" className="display text-6xl md:text-8xl">
              The City
            </h3>
            <p className="text-lg leading-relaxed">
              Wide streets, brick neighborhoods, a growing skyline, and the mountains at the end of every road. A city
              that feels like a big town, in the best way.
            </p>
            <div className="relative mt-2 aspect-[3/2] w-2/3 overflow-hidden border-8 border-basin">
              <Image
                src={images.downtown.src || '/placeholder.svg'}
                alt={images.downtown.alt}
                fill
                sizes="30vw"
                className="film object-cover"
              />
            </div>
          </Reveal>
        </div>
      </article>

      {/* The Canyons */}
      <article aria-labelledby="canyons-title" className="bg-primary text-primary-foreground">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 md:grid-cols-12 md:px-8 md:py-28">
          <Reveal className="flex flex-col gap-5 md:col-span-5 md:pt-16">
            <p className="label text-sunbelt">Little & Big Cottonwood</p>
            <h3 id="canyons-title" className="display text-6xl md:text-8xl">
              The Canyons
            </h3>
            <p className="text-lg leading-relaxed text-primary-foreground/90">
              Granite walls, pine forests, and some of the best mountain views in the country, all a short drive from
              the city. Ride the tram to Hidden Peak and see the whole range at once.
            </p>
            <div className="relative mt-4 aspect-[4/3] w-full overflow-hidden">
              <Image
                src={images.littleCottonwood.src || '/placeholder.svg'}
                alt={images.littleCottonwood.alt}
                fill
                sizes="(min-width: 768px) 40vw, 100vw"
                className="film object-cover"
              />
            </div>
          </Reveal>
          <div className="md:col-span-6 md:col-start-7">
            <Photo
              image={images.snowbirdTram}
              sizes="(min-width: 768px) 50vw, 100vw"
              className="aspect-[3/4] w-full"
            />
          </div>
        </div>
      </article>

      {/* The Red Rocks */}
      <article aria-labelledby="redrock-title" className="bg-canyon text-accent-foreground">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
          <Reveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="flex flex-col gap-4">
              <p className="label text-sunbelt">Southern Utah · A road trip away</p>
              <h3 id="redrock-title" className="display text-[clamp(3.5rem,11vw,9rem)]">
                The Red Rocks
              </h3>
            </div>
            <p className="editorial max-w-sm text-2xl leading-snug text-pretty">
              Utah has five national parks. They look like another planet, and you should see at least one.
            </p>
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-12">
            <Photo
              image={images.delicateArch}
              sizes="(min-width: 768px) 42vw, 100vw"
              className="aspect-[4/5] md:col-span-5"
            />
            <div className="flex flex-col gap-4 md:col-span-7 md:pt-24">
              <Photo image={images.mesaArch} sizes="(min-width: 768px) 58vw, 100vw" className="aspect-[16/10] w-full" />
              <p className="label">Delicate Arch, Arches NP · Mesa Arch, Canyonlands NP</p>
            </div>
          </div>
        </div>
      </article>
    </section>
  )
}
