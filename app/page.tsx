import { SiteNav } from '@/components/site-nav'
import { Hero } from '@/components/hero'
import { Delegation } from '@/components/delegation'
import { Story } from '@/components/story'
import { Wedding } from '@/components/wedding'
import { ElevationProfile } from '@/components/elevation-profile'
import { CaseForUtah } from '@/components/case-for-utah'
import { Invitation } from '@/components/invitation'
import { Closing } from '@/components/closing'

export default function Page() {
  return (
    <>
      <a
        href="#delegation"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:bg-sunbelt focus:px-4 focus:py-2 focus:text-secondary-foreground"
      >
        Skip to content
      </a>
      <SiteNav />
      <main>
        <Hero />
        <ElevationProfile />
        <Delegation />
        <Story />
        <Wedding />
        <CaseForUtah />
        <Invitation />
      </main>
      <Closing />
    </>
  )
}
