import { SiteNav } from '@/components/site-nav'
import { Hero } from '@/components/hero'
import { Postcards } from '@/components/postcards'
import { Story } from '@/components/story'
import { Marquee } from '@/components/marquee'
import { Destination } from '@/components/destination'
import { Culture } from '@/components/culture'
import { Invitation } from '@/components/invitation'
import { Closing } from '@/components/closing'

export default function Page() {
  return (
    <>
      <a
        href="#story"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:bg-sunbelt focus:px-4 focus:py-2 focus:text-secondary-foreground"
      >
        Skip to content
      </a>
      <SiteNav />
      <main>
        <Hero />
        <Postcards />
        <Story />
        <Marquee />
        <Destination />
        <Culture />
        <Invitation />
      </main>
      <Closing />
    </>
  )
}
