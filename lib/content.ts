/**
 * All editable copy and imagery for the site lives here.
 * To swap a photo: drop a new file in /public/images and update `src` (and `credit`).
 */

export const CONTACT_EMAIL = 'hello@utahiscool.com'

export const site = {
  name: 'UTAH IS COOL.',
  tagline: 'COMING HOME TO GET MARRIED.',
  location: 'THE ORANGERIE AT RED BUTTE GARDEN · JUNE 2028',
  supporting: 'A Utah girl, a Boston family, and one very big hometown weekend.',
}

export const navItems = [
  { label: 'The Story', href: '#story' },
  { label: 'The Wedding', href: '#wedding' },
  { label: 'The Weekend', href: '#weekend' },
  { label: 'Collaborate', href: '#collaborate' },
]

export type SiteImage = {
  src: string
  alt: string
  credit: string
}

export const images = {
  hero: {
    src: '/images/hero-wasatch-poster.jpg',
    alt: 'Vintage poster illustration of snow-capped Wasatch peaks under a golden sunburst, with a chairlift and pine trees',
    credit: 'Illustration created for this site',
  },
  closing: {
    src: '/images/closing-sunset-poster.jpg',
    alt: 'Illustrated sunset in orange and gold bands over layered mountains and the glowing lights of a valley city',
    credit: 'Illustration created for this site',
  },
  orangerie: {
    src: '/images/orangerie-poster.png',
    alt: 'Vintage poster illustration of a glass garden orangerie glowing at golden hour, surrounded by flower beds with the Wasatch foothills behind',
    credit: 'Illustration created for this site',
  },
  usLogHaven: {
    src: '/images/us/log-haven.webp',
    alt: 'The two of us smiling in fresh snow under the pines outside Log Haven at night',
    credit: 'Our photo',
  },
  usSnowshoe: {
    src: '/images/us/shoreline-snowshoe.webp',
    alt: 'The two of us in snowshoes on the Bonneville Shoreline Trail with snowy Salt Lake City spread out below',
    credit: 'Our photo',
  },
  usSkiing: {
    src: '/images/us/xc-ski.webp',
    alt: 'The two of us cheering with our poles in the air on a groomed cross-country ski trail under a blue sky',
    credit: 'Our photo',
  },
  usArch: {
    src: '/images/us/delicate-arch.webp',
    alt: 'The two of us standing on red slickrock in front of Delicate Arch',
    credit: 'Our photo',
  },
  usArchLaughing: {
    src: '/images/us/delicate-arch-laughing.webp',
    alt: 'The two of us laughing with Delicate Arch and the canyon behind us',
    credit: 'Our photo',
  },
  skyline: {
    src: '/images/slc-skyline.jpg',
    alt: 'Downtown Salt Lake City skyline in front of the snow-covered Wasatch Range',
    credit: 'Invictus323 / Wikimedia Commons, CC BY 4.0',
  },
  snowbirdTram: {
    src: '/images/snowbird-tram.jpg',
    alt: 'The Snowbird aerial tram arriving at Hidden Peak',
    credit: 'VeggieGarden / Wikimedia Commons, CC BY-SA 4.0',
  },
  lakeBlanche: {
    src: '/images/lake-blanche.jpg',
    alt: 'Lake Blanche reflecting Sundial Peak in the Twin Peaks Wilderness',
    credit: 'Z3lvs / Wikimedia Commons, CC0',
  },
  wildflowers: {
    src: '/images/albion-wildflowers.jpg',
    alt: 'Summer wildflowers blooming in Albion Basin at the top of Little Cottonwood Canyon',
    credit: 'U.S. Forest Service, Intermountain Region / Wikimedia Commons, public domain',
  },
  deltaCenter: {
    src: '/images/delta-center.jpg',
    alt: 'The Delta Center arena in downtown Salt Lake City',
    credit: 'Lomrjyo / Wikimedia Commons, CC BY-SA 4.0',
  },
  ballpark: {
    src: '/images/ballpark-sunset.jpg',
    alt: 'Sunset over a Salt Lake Bees game at the ballpark, mountains on the horizon',
    credit: 'Scott Catron / Wikimedia Commons, CC BY-SA 2.0',
  },
  coffee: {
    src: '/images/coffee-pour.jpg',
    alt: 'A barista making pour-over coffee in a neighborhood cafe',
    credit: 'Temporary image, replace with your own',
  },
  patio: {
    src: '/images/summer-patio.jpg',
    alt: 'Friends sharing beers on a brewery patio on a summer evening',
    credit: 'Temporary image, replace with your own',
  },
} satisfies Record<string, SiteImage>

export const story = {
  headline: 'I MOVED AWAY. I NEVER STOPPED BEING FROM HERE.',
  paragraphs: [
    'I grew up in Salt Lake City.',
    'I’ve lived on the East Coast and now in San Francisco, but I have never once stopped being a Utah girl. I still brag about the snow. I still defend the coffee. I still say “oh my heck” when nobody’s listening.',
    'Now I’m coming home to get married, at a place I’ve dreamed about since I was a little kid.',
  ],
  boston:
    'My fiancé’s family is from Boston. Most of them have never been to Utah. They’re about to get the best weekend of their lives, whether they’re ready or not.',
  pullQuote: 'Some people have never given Utah a chance. I’m here to change that.',
  denver: 'And no, it is not “basically Denver.”',
}

export const wedding = {
  headline: 'THE ORANGERIE AT RED BUTTE GARDEN.',
  date: 'June 2028 · Salt Lake City',
  intro:
    'When I was little, Red Butte Garden was where summer happened. Concerts on the lawn, picnics in the grass, the foothills turning gold behind the stage.',
  paragraphs: [
    'Somewhere in there, I decided the Orangerie was where I’d get married. Glass walls, flowers everywhere, the mountains right outside. I never really changed my mind.',
    'Now it’s actually happening. The people I love most will be standing in the place I pictured all those years ago, in the city that made me who I am.',
  ],
  quote: 'I’ve been planning this since I was eight. I just didn’t know who I was marrying yet.',
}

export type WeekendStop = {
  title: string
  note: string
  image: SiteImage
}

export const weekend = {
  headline: 'THE WEEKEND PLAN.',
  intro:
    'Ten Bostonians. One wedding. As many of my favorite things as we can fit into a few days. Here’s the plan so far.',
  stops: [
    { title: 'Morning hikes', note: 'Lake Blanche, if the legs hold up', image: images.lakeBlanche },
    { title: 'Coffee runs', note: 'My standing order, and theirs', image: images.coffee },
    { title: 'Brewery patios', note: 'Yes, Utah has great beer', image: images.patio },
    { title: 'Snowbird', note: 'Tram to Hidden Peak, lunch with a view', image: images.snowbirdTram },
    { title: 'Utah sports', note: 'A ballgame at sunset', image: images.ballpark },
    { title: 'Exploring SLC', note: 'My old neighborhoods, the long way', image: images.skyline },
  ] satisfies WeekendStop[],
  blimp: {
    label: 'Field report · Admit one',
    body: 'Before they were the Mammoth, I took my fiancé to a Utah Hockey Club game. A blimp floated over the crowd and started dropping money. I have never seen a Bostonian so excited.',
    score: 'Utah: 1. Boston: 0.',
  },
}

export const marqueeWords = [
  'Married in Utah',
  'Red Butte Garden',
  'June 2028',
  'Boston Meets the Wasatch',
  'Coffee Runs',
  'Brewery Patios',
  'Snowbird',
  'Go Mammoth',
  'Better Than Denver',
]

export const invitation = {
  headline: 'WANT TO COME TO THE WEDDING?',
  paragraphs: [
    'Okay, not exactly. But kind of.',
    'There are a handful of Utah brands I’ve loved for as long as I can remember: the things I pack in every suitcase, the gear I won’t replace, the places I take everyone who visits.',
    'I’d love for some of them to be part of our celebration.',
    'We’re starting with gifts for our 10-person wedding party, a very Utah thank-you for the people standing next to us. We’d also love to hear about products or experiences for our guests over the weekend.',
  ],
  closer:
    'If you make something that feels like home to me, there’s a good chance I’ve already bragged about you to someone from Boston.',
  ways: [
    { title: 'Wedding party gifts', body: 'Ten people, one very Utah thank-you. This is where we’re starting.', featured: true },
    { title: 'Guest welcome bags', body: 'Something made here that our guests can take home.' },
    { title: 'Weekend experiences', body: 'A tour, a tasting, a class, a morning on the mountain.' },
    { title: 'Your idea', body: 'Got something creative in mind? I would love to hear it.' },
  ],
  emailSubject: 'UTAH IS COOL. — We’d love to be part of it',
  emailBody:
    'Hi!\n\nWe saw UTAH IS COOL. and would love to be part of your wedding weekend.\n\nBusiness name:\nWhat we’re thinking:\n\n',
}

export function mailtoHref() {
  const params = new URLSearchParams({
    subject: invitation.emailSubject,
    body: invitation.emailBody,
  })
  return `mailto:${CONTACT_EMAIL}?${params.toString().replace(/\+/g, '%20')}`
}
