/**
 * All editable copy and imagery for the site lives here.
 * To swap a photo: drop a new file in /public/images and update `src` (and `credit`).
 */

export const CONTACT_EMAIL = 'hello@utahiscool.com'

export const site = {
  name: 'UTAH IS COOL.',
  tagline: 'A LOVE LETTER TO THE PLACE I’M FROM.',
  location: 'SALT LAKE CITY, UTAH · JUNE 2028',
  supporting: 'An appreciation project for a place that deserves a little more credit.',
}

export const navItems = [
  { label: 'The Story', href: '#story' },
  { label: 'The Destination', href: '#destination' },
  { label: 'The Culture', href: '#culture' },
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
  skyline: {
    src: '/images/slc-skyline.jpg',
    alt: 'Downtown Salt Lake City skyline in front of the snow-covered Wasatch Range',
    credit: 'Invictus323 / Wikimedia Commons, CC BY 4.0',
  },
  ensignPeak: {
    src: '/images/slc-ensign-peak.jpg',
    alt: 'Salt Lake City and the Utah State Capitol seen from Ensign Peak on a summer evening',
    credit: 'Iansmh98 / Wikimedia Commons, CC BY-SA 4.0',
  },
  downtown: {
    src: '/images/slc-downtown.jpg',
    alt: 'Downtown Salt Lake City in August',
    credit: 'Garrett from Salt Lake City / Wikimedia Commons, CC BY 2.0',
  },
  littleCottonwood: {
    src: '/images/little-cottonwood.jpg',
    alt: 'The granite walls of Little Cottonwood Canyon under a blue sky',
    credit: 'GyozaDumpling / Wikimedia Commons, CC BY-SA 4.0',
  },
  snowbirdSkiing: {
    src: '/images/snowbird-skiing.jpg',
    alt: 'Skiers on the slopes at Snowbird',
    credit: 'Kasiarunachalam / Wikimedia Commons, CC BY-SA 3.0',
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
  delicateArch: {
    src: '/images/delicate-arch.jpg',
    alt: 'Delicate Arch glowing red at sunset in Arches National Park',
    credit: 'Ymaup / Wikimedia Commons, CC BY-SA 3.0',
  },
  mesaArch: {
    src: '/images/mesa-arch.jpg',
    alt: 'Sunrise lighting the underside of Mesa Arch in Canyonlands National Park',
    credit: 'Thomas Wolf, www.foto-tw.de / Wikimedia Commons, CC BY-SA 3.0',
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
  hikers: {
    src: '/images/hikers-trail.jpg',
    alt: 'Two friends hiking a trail through an alpine wildflower meadow',
    credit: 'Temporary image, replace with your own',
  },
  chairlift: {
    src: '/images/chairlift-vintage.jpg',
    alt: 'Two skiers in matching orange jackets riding a chairlift above snowy Wasatch peaks',
    credit: 'Temporary image, replace with your own',
  },
  patio: {
    src: '/images/summer-patio.jpg',
    alt: 'Friends sharing beers on a brewery patio on a summer evening',
    credit: 'Temporary image, replace with your own',
  },
} satisfies Record<string, SiteImage>

export const story = {
  headline: 'SOME PLACES JUST STAY WITH YOU.',
  paragraphs: [
    'I was born and raised in Salt Lake City, Utah.',
    'I spent years living on the East Coast and eventually made my way to San Francisco, but no matter where I’ve gone, I’ve never stopped being a Utah girl.',
    'I’m unapologetically proud of where I’m from. The mountains, the people, the outdoor culture, the skiing, the coffee shops, the neighborhoods, and all the little things that make Salt Lake City feel like home.',
    'In June 2028, I’m bringing the people I love back to the place where my story started.',
  ],
  orangerie:
    'I’m getting married at the Orangerie at Red Butte Garden, a place I’ve dreamed of getting married at since I was little.',
  boston:
    'My fiancé’s family is from Boston, and I’ve made it my personal mission to show them why Utah is one of the most beautiful, interesting, and underrated places in the country.',
  signoff: 'Consider this my love letter to the place I’m from.',
  pullQuote: 'Some people have never given Utah a chance. I’m here to change that.',
}

export const marqueeWords = [
  'Ski the Wasatch',
  'Alpine Lakes',
  'Third-Wave Coffee',
  'Red Rock Country',
  'Go Jazz',
  'Mammoth Hockey',
  'Bees Baseball',
  'Go Utes',
  'Canyon Mornings',
  'Patio Season',
  'Better Than Denver',
]

export const culture = {
  headline: 'IT’S MORE THAN THE MOUNTAINS.',
  coffee: {
    title: 'Coffee Culture',
    quote: 'Good coffee. Great mountains. Even better mornings.',
    body: 'Salt Lake takes its coffee seriously. Small-batch roasters, neighborhood cafes in old brick storefronts, and a pour-over you drink on the way up the canyon.',
  },
  mountain: {
    title: 'Mountain Culture',
    quote: 'Some of us grew up with the mountains in our backyard.',
    body: 'Dawn patrol before work. Sunset laps after. Here, the trailhead is closer than the grocery store, and everyone has an opinion about wax.',
  },
  sports: {
    title: 'Utah Sports',
    quote: 'Yes, we have professional sports. And yes, they’re fun.',
    teams: [
      { name: 'Utah Mammoth', sport: 'Hockey' },
      { name: 'Utah Jazz', sport: 'Basketball' },
      { name: 'Salt Lake Bees', sport: 'Baseball' },
      { name: 'Utah Utes', sport: 'University athletics' },
    ],
    anecdote:
      'Before they were the Mammoth, I took my fiancé to a Utah Hockey Club game. A blimp floated over the crowd and started dropping money. I have never seen a Bostonian so excited. Utah: 1. Boston: 0.',
  },
  legends: {
    title: 'Local Legends',
    quote: 'The businesses that make this place what it is.',
    kinds: ['Roasters', 'Gear makers', 'Bakers', 'Brewers', 'Ski builders', 'Shop owners', 'Makers'],
    body: 'Utah punches way above its weight when it comes to homegrown brands. Some started in a garage at the mouth of a canyon and went national. Others are the corner spot everyone in the neighborhood knows by name.',
  },
  summer: {
    title: 'Summer in Utah',
    quote: 'Long days. Mountain air. Nowhere else we’d rather be.',
    body: 'Hike in the morning, patio in the afternoon, ballgame at night. The sun doesn’t set until nine, and nobody is in a hurry to go inside.',
  },
}

export const invitation = {
  headline: 'MADE IN UTAH. PROUDLY SHARED.',
  paragraphs: [
    'Utah is home to some pretty incredible businesses, brands, and people.',
    'As I bring friends and family from across the country back to Salt Lake City, I’d love to introduce them to some of the local brands that make this place so special.',
    'I’m looking for a few Utah-based businesses who would like to be part of the celebration.',
    'Whether it’s a product, a gift, an experience, or simply a shared appreciation for this state, I’d love to explore ways to collaborate.',
  ],
  closer:
    'Because the best way to show someone how cool Utah is? Let the people who make it special help tell the story.',
  ways: [
    { title: 'Product contributions', body: 'Something made here that our guests can take home.' },
    { title: 'Wedding party gifts', body: 'Ten people, one very Utah thank-you.' },
    { title: 'Local experiences', body: 'A tour, a pass, a class, a morning on the mountain.' },
    { title: 'Merchandise', body: 'Hats, mugs, stickers, the good stuff.' },
    { title: 'Something else entirely', body: 'Got a creative idea? I would love to hear it.' },
  ],
  emailSubject: 'UTAH IS COOL. — Let’s celebrate together',
  emailBody:
    'Hi!\n\nWe saw UTAH IS COOL. and would love to be part of the celebration.\n\nBusiness name:\nWhat we’re thinking:\n\n',
}

export function mailtoHref() {
  const params = new URLSearchParams({
    subject: invitation.emailSubject,
    body: invitation.emailBody,
  })
  return `mailto:${CONTACT_EMAIL}?${params.toString().replace(/\+/g, '%20')}`
}
