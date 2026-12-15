/**
 * All editable copy and imagery for the site lives here.
 * To swap a photo: drop a new file in /public/images and update `src` (and `credit`).
 */

export const CONTACT_EMAIL = 'hello@utahiscool.com'

export const site = {
  name: 'UTAH IS COOL.',
  headline: 'A WEDDING TO CHANGE YOUR ALTITUDE.',
  secondary: 'FROM BOSTON TO THE BEEHIVE STATE.',
  dateline: 'June 2028 · Salt Lake City, Utah',
  location: 'JUNE 2028 · SALT LAKE CITY, UTAH',
  supporting:
    'A Salt Lake girl, a very Boston family, and one wedding weekend to show them what they’ve been missing.',
}

export const navItems = [
  { label: 'The Delegation', href: '#delegation' },
  { label: 'About Me', href: '#about' },
  { label: 'The Wedding', href: '#wedding' },
  { label: 'The Case', href: '#case' },
  { label: 'Love Club', href: '#love-club' },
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
  eyebrow: 'Exhibit A',
  headline: 'MEET MY FUTURE IN-LAWS.',
  caption: 'The Boston delegation.',
  opening: [
    'The Hylands have lived in Boston since the Irish Potato Famine. Okay, maybe not literally, but every generation seems to have fallen a little more in love with the place.',
    'And honestly, I get it. Boston has history, charm, great sports teams, and some pretty strong opinions about itself.',
  ],
  problem: 'But there’s just one problem. They occasionally have things to say about MY city.',
  questions: [
    'Did you go to church all day every day?',
    'I heard beer is illegal there!',
    'What did you even do in Utah?',
  ],
  closing: [
    'I love them dearly. But I think it’s time we set the record straight.',
    'So, in June 2028, I’m bringing everyone to Salt Lake City for our wedding. And I have one goal: to show them just how incredible Utah really is.',
  ],
  signoff: 'Consider this my official attempt to change a few minds.',
}

export const about = {
  headline: 'A LITTLE ABOUT ME. A LOT ABOUT UTAH.',
  eyebrow: 'Born and raised. Still repping.',
  intro:
    'I was born and raised in Salt Lake City, with family roots dating back to one of the city’s founding pioneers. I didn’t just move here. I’ve got a little history with this place.',
  loves: [
    'For the mountains that constantly hug me and remind me there are things so much bigger than my own little life.',
    'For the countless cups of coffee that got me through late-night study sessions and college exams.',
    'For the nights spent grooving to my favorite bands at Kilby Court.',
    'For the ski days, canyon drives, neighborhood spots, summer evenings, and all the little things that make this place feel like home.',
  ],
  outro: [
    'I’ve lived on the East Coast and now call San Francisco home, but I’ll always rep Salt Lake City.',
    'It’s the place that made me, and I can’t wait to show the people I love why it means so much to me.',
  ],
}

export const wedding = {
  eyebrow: 'The Main Event · June 2028 · Salt Lake City, Utah',
  headline: 'A WEDDING TO CHANGE YOUR ALTITUDE.',
  venue: 'The Orangerie at Red Butte Garden',
  intro: 'We’re getting married at the Orangerie at Red Butte Garden.',
  paragraphs: [
    'It’s always been one of those magical places to me. My mom and I used to joke about how wonderful it would be if I got married there someday. And now, somehow, that’s actually happening.',
    'Getting to celebrate somewhere that has always felt so special to me, surrounded by our favorite people, is pretty wonderful.',
  ],
  quote: 'My mom and I used to joke about it. Now, somehow, it’s actually happening.',
  beyond: [
    'But I’m also excited about everything surrounding the wedding.',
    'The mountains. The coffee. The local businesses. The food. The music. The sports. The little corners of the city that I can’t wait to show everyone.',
    'Especially my future in-laws.',
  ],
  closer:
    'This is more than a wedding weekend. It’s my chance to bring everyone to the place I grew up and share the Utah I know and love.',
}

export type CaseCard = {
  title: string
  body: string
  image: SiteImage
  extras?: SiteImage[]
}

export const caseForUtah = {
  eyebrow: 'In case you need a little convincing',
  headline: 'THE CASE FOR UTAH.',
  intro: 'I’m not saying everyone has to move here. I’m just saying you should probably give it a chance.',
  cards: [
    {
      title: 'The Mountains',
      body: 'The Wasatch are practically in our backyard. A morning hike, a canyon drive, a powder day at Snowbird.',
      image: images.inversionPeaks,
      extras: [images.zionHike, images.summerCanyon, images.skiChute, images.skiRidge],
    },
    {
      title: 'The Coffee',
      body: 'Yes, we have good coffee. Really good coffee. I have a few places in mind.',
      image: images.coffee,
    },
    {
      title: 'The Music & Culture',
      body: 'Kilby Court, neighborhood restaurants, breweries, patios, and local shops. So much more than people give it credit for.',
      image: images.kilbyCourtyard,
    },
    {
      title: 'The Sports',
      body: 'The Utah Mammoth, the Utah Jazz, and the Salt Lake Bees. Plenty of reasons to cheer on the home team.',
      image: images.hockeyArena,
      extras: [images.hockeySelfie, images.jazzGame],
    },
    {
      title: 'The Little Things',
      body: 'Mountain air, the sunsets, the people, and being in the middle of the city and surrounded by mountains in no time.',
      image: images.skyline,
    },
  ] satisfies CaseCard[],
  closer: 'I could go on. And I probably will.',
}

export const marqueeWords = [
  'A Wedding to Change Your Altitude',
  'Red Butte Garden',
  'June 2028',
  'From Boston to the Beehive State',
  'Yes, We Have Coffee',
  'Kilby Court',
  'Go Mammoth',
  'Go Jazz',
  'Go Bees',
]

export const loveClub = {
  eyebrow: 'Help me show them what they’re missing',
  headline: 'THE UTAH LOVE CLUB.',
  paragraphs: [
    'One of the things I’m most excited about is introducing our friends and family to the Utah businesses and brands that I genuinely love.',
    'As I put together gifts for our ten-person wedding party and plan little touches throughout the wedding weekend, I’d love to include products and experiences from some of my favorite local brands.',
    'I want our guests to leave knowing more than just where we got married. I want them to remember the places, products, and experiences that made them fall a little in love with Utah, too.',
  ],
  closer:
    'So, if you’re a Utah brand that I’m already excited to rep, I’d love to have you be part of the celebration.',
  ways: [
    { title: 'Wedding party gifts', body: 'Something for the ten people standing next to us.', featured: true },
    { title: 'Something fun for the weekend', body: 'A little Utah tucked into the celebration.' },
    { title: 'A local experience', body: 'A place or a moment to share with our guests.' },
  ],
  note: 'This is a personal project, a wedding, and a pretty enthusiastic attempt to show people what makes Utah special.',
  ctaPrompt: 'Want to help me make my case?',
  cta: 'LET’S TALK UTAH.',
  emailSubject: 'UTAH IS COOL. — Let’s talk Utah',
  emailBody:
    'Hi!\n\nWe saw UTAH IS COOL. and would love to be part of the celebration.\n\nBusiness name:\nWhat we’re thinking:\n\n',
}

export const closing = {
  line: 'Come for the wedding. Leave with a little more Utah in your heart.',
}

export function mailtoHref() {
  const params = new URLSearchParams({
    subject: loveClub.emailSubject,
    body: loveClub.emailBody,
  })
  return `mailto:${CONTACT_EMAIL}?${params.toString().replace(/\+/g, '%20')}`
}
