/**
 * All editable copy and imagery for the site lives here.
 * To swap a photo: drop a new file in /public/images and update `src` (and `credit`).
 */

export const CONTACT_EMAIL = 'hello@utahiscool.com'

/** Rounded on purpose: published figures for SLC range from 4,226 to 4,330 ft. */
export const elevation = {
  boston: { label: 'Boston', feet: 'sea level', short: '0 ft' },
  slc: { label: 'Salt Lake City', feet: '4,300 ft', short: '4,300 ft' },
  hiddenPeak: { label: 'Hidden Peak, Snowbird', feet: '11,000 ft', short: '11,000 ft' },
}

export const couple = { bride: 'Ella', groom: 'Nick', names: 'Ella & Nick' }

/**
 * TODO(Ella & Nick): once the date is set, change `date` to e.g. 'June 17, 2028'
 * and set `isExact` to true. Every date on the site reads from here, and the
 * "exact date coming soon" note in the wedding section disappears.
 */
export const weddingDate = { date: 'June 2028', isExact: false }

export const site = {
  name: 'UTAH IS COOL.',
  headline: 'A WEDDING TO CHANGE YOUR ALTITUDE.',
  secondary: 'FROM BOSTON TO THE BEEHIVE STATE.',
  dateline: `${couple.names} · ${weddingDate.date} · Salt Lake City, Utah`,
  location: `${weddingDate.date} · Salt Lake City, Utah`,
  supporting:
    'A Salt Lake girl, a very Boston family, and one wedding weekend to show them what they’ve been missing.',
}

export const navItems = [
  { label: 'The in-laws', href: '#delegation', tag: 'BOS' },
  { label: 'About me', href: '#about', tag: 'SLC' },
  { label: 'The wedding', href: '#wedding', tag: weddingDate.date },
  { label: 'The case', href: '#case', tag: 'Five reasons' },
  { label: 'Love Club', href: '#love-club', tag: 'Say hi' },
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
    src: '/images/orangerie-modern-poster.png',
    alt: 'Vintage poster illustration of the Orangerie interior: a tall modern glass hall with green steel mullions, a central skylight, indoor olive trees, and a sunset view over the Salt Lake Valley',
    credit: 'Illustration created for this site',
  },
  inLaws: {
    src: '/images/real/hyland-family-2026.png',
    alt: 'The Hyland family, eight of them, smiling in a row in a Boston backyard in front of a wooden fence',
    credit: 'Family photo',
  },
  kilby: {
    src: '/images/real/kilby-doorway.png',
    alt: 'The open door of Kilby Court at night, sticker-covered walls outside and a crowd with hands up under pink stage lights inside',
    credit: 'Our photo',
  },
  kilbyCourtyard: {
    src: '/images/real/kilby-snow-sign.png',
    alt: 'The Welcome to Kilby Court sign on a snow-covered shed at night, next to the heart-marked load-in door',
    credit: 'Our photo',
  },
  pergola: {
    src: '/images/real/red-butte-pergola.png',
    alt: 'A smiling couple taking a selfie in front of the wisteria-covered stone pergola at Red Butte Garden on a sunny day',
    credit: 'Our photo',
  },
  concert: {
    src: '/images/real/concert-disco.png',
    alt: 'A giant disco ball throwing white beams over a band on a blue-lit stage at an outdoor concert',
    credit: 'Our photo',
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
  inversionPeaks: {
    src: '/images/real/inversion-peaks.png',
    alt: 'Snowy Wasatch peaks rising above a sea of clouds filling the canyon below on a bluebird day',
    credit: 'Our photo',
  },
  zionHike: {
    src: '/images/real/zion-hike.png',
    alt: 'Standing on a red rock ledge in Zion with a snow-dusted sandstone cliff and blue sky behind',
    credit: 'Our photo',
  },
  summerCanyon: {
    src: '/images/real/summer-canyon.png',
    alt: 'A green alpine canyon in early summer with the last snow clinging to jagged gray peaks',
    credit: 'Our photo',
  },
  skiChute: {
    src: '/images/real/ski-chute.png',
    alt: 'Ski tips at the top of a steep powder run, with skiers making turns far below',
    credit: 'Our photo',
  },
  skiRidge: {
    src: '/images/real/ski-ridge.png',
    alt: 'A skier in a maroon jacket and green goggles pausing on a snowy ridge under a blue sky',
    credit: 'Our photo',
  },
  hockeyArena: {
    src: '/images/real/hockey-arena.png',
    alt: 'A packed arena watching a Utah hockey game from the upper deck, the jumbotron glowing above the ice',
    credit: 'Our photo',
  },
  hockeySelfie: {
    src: '/images/real/hockey-selfie.png',
    alt: 'Two friends taking a selfie in the stands at a hockey game, one in a Utah Hockey Club hat',
    credit: 'Our photo',
  },
  jazzGame: {
    src: '/images/real/jazz-game.png',
    alt: 'Courtside view of a Utah Jazz game, a shot going up toward the hoop in front of a full crowd',
    credit: 'Our photo',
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
  coffee: {
    src: '/images/real/coffee-toast.webp',
    alt: 'A latte with leaf art beside heirloom tomato toast and greens on a sunlit cafe table',
    credit: 'Our photo',
  },
} satisfies Record<string, SiteImage>

export const delegation = {
  eyebrow: 'Boston, Massachusetts · roughly sea level',
  headline: 'Meet my future in-laws.',
  caption: 'The Boston delegation.',
  opening: [
    'The Hylands have been in Boston since roughly the Irish Potato Famine. Maybe not literally, but every generation seems to love the place a little harder than the last.',
    'I get it. Boston has the history, the teams, and a lot of opinions about itself.',
  ],
  problem: 'It also has a few opinions about my city.',
  questions: [
    'Did you go to church all day every day?',
    'I heard beer is illegal there!',
    'What did you even do in Utah?',
  ],
  closing: [
    'I love every one of them. I also have answers. (No. No, it isn’t. Where do I start?)',
    'In June 2028 the whole family is coming 2,000 miles west and about 4,300 feet up for our wedding. I get one weekend to make my case.',
  ],
  signoff: 'This website is my opening argument.',
}

export const about = {
  headline: 'A little about me, a lot about Utah.',
  eyebrow: 'Salt Lake City · about 4,300 ft',
  intro:
    'I was born and raised in Salt Lake City, and my family goes back to one of the pioneers who founded it. I didn’t move here. I’m from here, a few generations deep.',
  loves: [
    'For the mountains that constantly hug me and remind me there are things so much bigger than my own little life.',
    'For the countless cups of coffee that got me through late-night study sessions and college exams.',
    'For the nights spent grooving to my favorite bands at Kilby Court.',
    'For snowshoeing the Shoreline Trail with the whole valley underneath, dinner at Log Haven in a snowstorm, and the long drive south to stand under Delicate Arch.',
  ],
  outro: [
    'I’ve lived on the East Coast, and these days I live in San Francisco. Salt Lake is still the answer when someone asks where I’m from.',
    'Next June, the people I love finally get the tour.',
  ],
}

export const wedding = {
  eyebrow: `The wedding · ${weddingDate.date} · up in the foothills`,
  dateNote: 'Exact date coming soon. Hold the month.',
  headline: 'The Orangerie at Red Butte Garden.',
  venue: 'The Orangerie at Red Butte Garden',
  intro: 'We’re getting married in the foothills above the University of Utah, at the Orangerie at Red Butte Garden.',
  paragraphs: [
    'It has always been one of my places. My mom and I used to joke about how great it would be if I got married there someday, the kind of joke you make knowing it won’t happen.',
  ],
  quote: 'We used to joke about it. Now it’s on the invitation.',
  beyond: [
    'Then there’s the rest of the weekend.',
    'Coffee at a few places I’ve been saving. A show at Kilby Court. A Salt Lake Bees game, since the Jazz and the Mammoth will be on summer break. At least one canyon drive with the windows down.',
    'All of it planned with one particular family in mind.',
  ],
  closer:
    'So yes, it’s a wedding. It’s also the Salt Lake tour I’ve been planning since the first time someone asked me if beer was illegal here.',
}

export type CaseCard = {
  title: string
  body: string
  image: SiteImage
  extras?: SiteImage[]
}

export const caseForUtah = {
  eyebrow: 'Five reasons, with evidence',
  headline: 'The case for Utah.',
  intro: 'Nobody has to move here. I’d just like a fair hearing.',
  cards: [
    {
      title: 'The Mountains',
      body: 'The Wasatch start where the city stops. You can be on a trail before your coffee cools, and on the right winter morning you drive up out of the fog into a day like this one.',
      image: images.inversionPeaks,
      extras: [images.zionHike, images.summerCanyon, images.skiChute, images.skiRidge],
    },
    {
      title: 'The Coffee',
      // TODO(Ella): name the actual spots once picked. Naming two or three makes this card land.
      body: 'Yes, we have coffee. It got me through every finals week I ever had, and I have a short list of places I’m making everyone try.',
      image: images.coffee,
    },
    {
      title: 'The Music & Culture',
      body: 'Kilby Court is a sticker-covered shed off an alley where I’ve seen some of my favorite bands up close. Also: breweries. Real ones. Legal ones.',
      image: images.kilbyCourtyard,
    },
    {
      title: 'The Sports',
      body: 'We have the Jazz, we have the Mammoth now, and in June we have the Bees. Bring your Red Sox cap. I’ll allow it for one night.',
      image: images.hockeyArena,
      extras: [images.hockeySelfie, images.jazzGame],
    },
    {
      title: 'The Little Things',
      body: 'Streets numbered on a grid, so even a Bostonian can’t get lost. Sunsets out over the lake. Downtown and the mountains in the same afternoon.',
      image: images.skyline,
    },
  ] satisfies CaseCard[],
  closer: 'That’s the short list. Ask me for the long one at the reception.',
}


export const loveClub = {
  eyebrow: 'Help me show them what they’re missing',
  headline: 'The Utah Love Club.',
  paragraphs: [
    'Half the fun of this weekend is introducing our people to the Utah businesses I already can’t shut up about.',
    'I’m putting together gifts for a ten-person wedding party and planning small touches all weekend, and I’d like as much of it as possible to come from here.',
    'When our guests fly home, I want them to remember where we got married, and also the coffee they keep thinking about and the thing in their bag they have to explain to their friends.',
  ],
  closer:
    'If you’re one of the Utah brands I already rave about, I’d love to have you at the party.',
  ways: [
    { title: 'Wedding party gifts', body: 'Something for the ten people standing next to us.', featured: true },
    { title: 'Something fun for the weekend', body: 'A little Utah tucked into the celebration.' },
    { title: 'A local experience', body: 'A place or a moment to share with our guests.' },
  ],
  note: 'This is a personal project, a wedding, and a pretty enthusiastic attempt to show people what makes Utah special.',
  ctaPrompt: 'Want to help me make my case?',
  cta: 'Let’s talk Utah.',
  emailSubject: 'UTAH IS COOL. — Let’s talk Utah',
  emailBody:
    'Hi!\n\nWe saw UTAH IS COOL. and would love to be part of the celebration.\n\nBusiness name:\nWhat we’re thinking:\n\n',
}

export const closing = {
  headline: 'See you at 4,300 feet.',
  line: 'Pack a jacket for the canyon and an open mind for everything else.',
}

export function mailtoHref() {
  const params = new URLSearchParams({
    subject: loveClub.emailSubject,
    body: loveClub.emailBody,
  })
  return `mailto:${CONTACT_EMAIL}?${params.toString().replace(/\+/g, '%20')}`
}
