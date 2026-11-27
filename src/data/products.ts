import { t } from '../i18n';
import { checkoutForSlug, checkoutPath } from '../config/checkout';
import type { IconName } from '../components/icons/types';
import { SCREENSHOT_RANK, type ScreenshotShot } from './screenshots';

export interface ProductSlide {
  src: string;
  alt: string;
  caption: string;
  captionDesc: string;
}

export interface ProductOverview {
  title: string;
  paragraphs: string[];
}

export interface AcquisitionStep {
  num: string;
  title: string;
  desc: string;
}

export interface ProductAcquisition {
  title: string;
  steps: AcquisitionStep[];
}

export interface SystemRequirement {
  icon: IconName;
  text: string;
}

export interface ProductPage {
  slug: string;
  kind: 'tier' | 'utility';
  badge: string;
  category?: string;
  tier?: string;
  name: string;
  title: string;
  subtitle: string;
  desc: string;
  features: string[];
  more: number;
  variant?: 'essential' | 'popular' | 'limited';
  buyUrl: string;
  images: ProductSlide[];
  overview: ProductOverview;
  acquisition: ProductAcquisition;
  goodToKnow: string;
  limitations: string;
  fullFeatures: string[];
  systemRequirements: SystemRequirement[];
  about?: { type: 'h2' | 'p'; text: string }[];
  body: { type: 'h2' | 'p'; text: string }[];
  relatedBlogSlugs: string[];
}

export const productRelatedBlogSlugs: Record<string, string[]> = {
  'rob-run': ['cheats', 'esp', 'aim', 'flight', 'radar', 'nodes', 'world', 'pc', 'compat', 'plans'],
};

const defaultAcquisitionSteps: AcquisitionStep[] = [
  {
    num: '01',
    title: 'Review current status',
    desc: 'Open the status page after a ROB RUN client update. Early Access patches are frequent enough that last week’s note is not today’s.',
  },
  {
    num: '02',
    title: 'Choose monthly or lifetime',
    desc: 'Monthly is $35 for 30 days. Lifetime is $150 once. Both prices are USD and both use the same feature list.',
  },
  {
    num: '03',
    title: 'Complete checkout',
    desc: 'Access notes arrive through checkout. Keep the order email. This site does not publish a separate download.',
  },
  {
    num: '04',
    title: 'Set up on Windows',
    desc: 'Follow the notes you were sent, on the Steam client. Start with player labels and radar. Soft aim is optional.',
  },
];

function acquisitionFor(productName: string): ProductAcquisition {
  return {
    title: `How to get ${productName}`,
    steps: defaultAcquisitionSteps,
  };
}

const sharedGoodToKnow =
  'ROB RUN on PC is Kefir’s Early Access build on Steam. Read the status page before you pay and again after a patch. What an overlay shows can change with the client.';

const sharedLimitations =
  'ROB RUN uses Easy Anti-Cheat. Kefir’s help center says using cheats can result in a permanent ban. You use third-party software at your own risk. Nothing on this site promises detection avoidance or a refund for an account penalty.';

const systemRequirements: SystemRequirement[] = [
  { icon: 'reqWindows', text: 'Windows 10 or Windows 11 (64-bit).' },
  { icon: 'reqSteam', text: 'ROB RUN Steam Early Access client on Windows with current patches applied.' },
  { icon: 'reqSettings', text: 'Follow the access notes sent after checkout. This website does not host those files.' },
  { icon: 'reqWifi', text: 'Stable internet connection for checkout access and updates.' },
  {
    icon: 'reqCpu',
    text: 'A PC that can already run ROB RUN. This listing does not add a separate hardware requirement beyond Windows 10 or 11 and Steam.',
  },
];

type GalleryKey = ScreenshotShot['key'];

const galleryRaw = Object.fromEntries(
  SCREENSHOT_RANK.map((shot) => [
    shot.key,
    { src: shot.src, alt: shot.alt, caption: shot.caption, captionDesc: shot.captionDesc },
  ]),
) as Record<GalleryKey, Pick<ScreenshotShot, 'src' | 'alt' | 'caption' | 'captionDesc'>>;

function slide(...keys: GalleryKey[]): ProductSlide[] {
  return keys.map((k) => {
    const item = galleryRaw[k];
    return {
      src: item.src,
      alt: item.alt,
      caption: item.caption,
      captionDesc: item.captionDesc,
    };
  });
}

const rankedSlides = slide(...SCREENSHOT_RANK.map((shot) => shot.key));

const productContent: Record<
  string,
  Pick<ProductPage, 'overview' | 'images' | 'fullFeatures' | 'goodToKnow' | 'limitations' | 'systemRequirements'>
> = {
  'rob-run': {
    images: rankedSlides,
    goodToKnow: sharedGoodToKnow,
    limitations: sharedLimitations,
    systemRequirements,
    fullFeatures: [
      'Player ESP',
      'Side and distance labels',
      'On foot or in a vehicle',
      'Chase markers',
      'Loot markers',
      'Store, bank, and hideout markers',
      'Police station markers',
      '2D radar',
      'Optional soft aim',
      'Overlay colors',
      'Menu and panic keys',
      'Saveable configs',
    ],
    overview: {
      title: 'What you are comparing on this page',
      paragraphs: [
        'ROB RUN is a shared city. Other players wear the masks, drive the getaways, and fill the police slots. The software on this page is a Windows listing for reading that city: [player ESP](/esp/), [chase markers](/flight/), [loot markers](/nodes/), [world markers](/world/), [radar](/radar/), and optional [soft aim](/aim/).',
        'It is Early Access on Steam. Recheck the [status page](/status/) after a patch. [Setup](/setup/) is the Windows order of operations, and it is not a download link.',
      ],
    },
  },
};

function buildTierPages(): ProductPage[] {
  return t.cheats.items.map((cheat) => {
    const slug = 'rob-run';
    const content = productContent[slug];
    return {
      slug,
      kind: 'tier',
      badge: cheat.badge,
      tier: cheat.tier,
      name: cheat.name,
      title: cheat.title,
      subtitle: cheat.desc,
      desc: cheat.desc,
      features: cheat.features,
      more: cheat.more,
      variant: cheat.variant,
      buyUrl: checkoutForSlug(slug),
      images: content.images,
      overview: content.overview,
      acquisition: acquisitionFor(cheat.title),
      goodToKnow: content.goodToKnow,
      limitations: content.limitations,
      fullFeatures: content.fullFeatures,
      systemRequirements: content.systemRequirements,
      about: [
        {
          type: 'p',
          text: 'Before a mask goes on, the useful questions in Looty Bay are simple. Who is police, who is already in a car, and where is the exit. The [store](/store/) groups those as player labels, chase markers, loot and world markers, and radar. The longer write-up is on [features](/features/).',
        },
        { type: 'h2', text: 'What is listed' },
        {
          type: 'p',
          text: '[Player ESP](/esp/), [chase markers](/flight/), [loot markers](/nodes/), [world markers](/world/), [radar](/radar/), and optional [soft aim](/aim/). Farming bots are not on the list. If a clip online shows a module that is not named here, it is not part of this purchase. The [FAQ](/faq/) covers that split, including the ban risk.',
        },
      ],
      body: [
        { type: 'h2', text: 'Plans' },
        {
          type: 'p',
          text: 'Monthly is $35 for 30 days. Lifetime is $150, paid once. Both are USD and both include the same feature list. [Monthly vs lifetime](/plans/) is the short version of that choice. Neither plan includes a guarantee about bans or future patches.',
        },
        { type: 'h2', text: 'Requirements' },
        {
          type: 'p',
          text: 'Windows 10 or 11 and the Steam Early Access client. The PC needs to run ROB RUN on its own. Read [setup](/setup/) and [status](/status/) before you pay, especially the day after a game update.',
        },
      ],
      relatedBlogSlugs: productRelatedBlogSlugs[slug] ?? [],
    };
  });
}

export const productPages: ProductPage[] = [...buildTierPages()];

export const cheatPages = productPages.filter((p) => p.kind === 'tier');

export function getProductPage(slug: string) {
  return productPages.find((p) => p.slug === slug) ?? productPages[0];
}

export function getCheatPage(slug: string) {
  return cheatPages.find((p) => p.slug === slug) ?? cheatPages[0];
}

export function getAllProductSlugs() {
  return productPages.map((p) => p.slug);
}

export function getAllCheatSlugs() {
  return cheatPages.map((p) => p.slug);
}

export const heroSlides = rankedSlides;

export const productHub = {
  path: '/store/',
  title: t.products.title,
  subtitle: t.products.subtitle,
  description:
    'Two USD plans for the ROB RUN listing on Windows. Monthly is $35. Lifetime is $150. Same features, and no public download on this site.',
  buyUrl: checkoutPath('robrun'),
};
