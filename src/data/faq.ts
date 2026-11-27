import type { IconName } from '../components/icons/types';
import { normalizeInternalPath, ROUTES } from '../utils/path';

export type FaqTopic =
  | 'all'
  | 'plans'
  | 'esp'
  | 'aim'
  | 'safety'
  | 'setup'
  | 'blog';

export interface SiteFaqItem {
  id: string;
  topic: FaqTopic;
  icon: IconName;
  q: string;
  a: string;
  aHtml?: string;
  scopes?: string[];
}

function a(text: string): string {
  return text;
}

function link(text: string, href: string): string {
  return `<a href="${normalizeInternalPath(href)}">${text}</a>`;
}

const store = link('ROB RUN store', ROUTES.store);
const features = link('features page', ROUTES.features);
const status = link('status page', ROUTES.status);
const setup = link('setup page', ROUTES.setup);
const faqPage = link('full FAQ', ROUTES.faq);
const blog = link('ROB RUN guides', ROUTES.blog);
const forum = link('community forum', ROUTES.forum);
const preview = link('preview gallery', ROUTES.preview);
const reviews = link('reviews checklist', ROUTES.reviews);
const support = link('checkout', ROUTES.checkout);
const help = link('support page', '/support/');
const playerEsp = link('player ESP guide', '/esp/');
const flightGuide = link('chase markers', '/flight/');
const worldGuide = link('world markers', '/world/');
const radarGuide = link('radar features', '/radar/');
const aimGuide = link('soft aim notes', '/aim/');
const setupGuide = link('Windows PC setup guide', '/pc/');
const compatGuide = link('compatibility notes', '/compat/');
const plansGuide = link('monthly vs lifetime', '/plans/');
const cheatsGuide = link('ROB RUN cheats overview', '/cheats/');
const nodesGuide = link('loot markers', '/nodes/');

export const siteFaqs: SiteFaqItem[] = [
  {
    id: 'status',
    topic: 'setup',
    icon: 'faqStatus',
    q: 'Where do I check if ROB RUN cheats are currently compatible?',
    a: `Open the ${status} before you pay and again after a ROB RUN update. Early Access patches are normal. The ${compatGuide} explain why an old note is not a promise.`,
  },
  {
    id: 'after-buy',
    topic: 'setup',
    icon: 'faqAfterBuy',
    q: 'What happens after I buy?',
    a: `Checkout sends the access notes. This site does not host a public file. Use the ${setup} for the Windows order, and keep the email you paid with. The ${setupGuide} is the longer version.`,
  },
  {
    id: 'official-codes',
    topic: 'safety',
    icon: 'faqBanRisk',
    q: 'Does ROB RUN have official cheat codes?',
    a: `No. There is no official cheat menu. ROB RUN is an online game on Kefir’s servers, protected by Easy Anti-Cheat. The studio’s help center says using cheats can result in a permanent ban. The ${compatGuide} and ${status} are the notes on this site, not a way around that rule.`,
  },
  {
    id: 'hack-download',
    topic: 'setup',
    icon: 'faqExternalLoader',
    q: 'Is there an official ROB RUN hack download?',
    a: `No. Kefir does not publish one, and cheatsforrobrun.net does not host files either. Anything offered in a comment, a direct message, or a random archive is not from this site. After a purchase, instructions come from checkout. Questions go to the ${help} or the ${setup}.`,
  },
  {
    id: 'pc-only',
    topic: 'setup',
    icon: 'faqPlatforms',
    q: 'Are ROB RUN cheats for PC only?',
    a: `The current listing is ROB RUN on Windows 10 and 11 through Steam. macOS, Linux, and consoles are not listed. Confirm that on the ${setup} before checkout.`,
  },
  {
    id: 'ban-risk',
    topic: 'safety',
    icon: 'faqBanRisk',
    q: 'Can I get banned using third-party ROB RUN software?',
    a: `Yes. Kefir’s Easy Anti-Cheat article says using cheats can result in a permanent ban. The wider ban policy also lists cheats, bots, and anti-cheat bypasses as violations. This site does not offer ban protection. Read the ${compatGuide} before you decide.`,
  },
  {
    id: 'platforms',
    topic: 'setup',
    icon: 'faqPlatforms',
    q: 'Which platforms are supported?',
    a: `ROB RUN on Windows 10/11 PC through the Steam Early Access client. macOS, Linux, and consoles are not listed. Confirm the client in the ${setupGuide} and ${setup}.`,
  },
  {
    id: 'plans',
    topic: 'plans',
    icon: 'faqComparePlans',
    q: 'What plans are available?',
    a: `The ${store} lists two USD prices. Monthly is $35 for 30 days. Lifetime is $150, paid once. ${plansGuide} compares the duration. The feature list does not change.`,
  },
  {
    id: 'products-page',
    topic: 'plans',
    icon: 'faqProductsPage',
    q: 'Where can I review features and pricing?',
    a: `${store} lists monthly and lifetime plans, available features, and the checkout path. The ${features} collects the same modules in more detail, the ${preview} shows overlay screenshots, and the ${forum} keeps guide discussions.`,
  },
  {
    id: 'what-is-esp',
    topic: 'esp',
    icon: 'faqWhatIsEsp',
    q: 'What is ROB RUN ESP?',
    a: `On this site, ESP means labels for other players and points of interest. It does not aim or move your character. The ${features} splits that into player labels, chase markers, world markers, and loot markers. ${cheatsGuide} is the short map of those groups.`,
    scopes: ['rob-run'],
  },
  {
    id: 'player-esp',
    topic: 'esp',
    icon: 'faqEspVsScripts',
    q: 'What does player ESP show?',
    a: `It is meant to label nearby players: which side they are on, how far they are, and whether they are in a vehicle, when the current build includes those labels. Do not assume every option from an old screenshot is still there. The ${playerEsp} and ${preview} are the references on this site.`,
  },
  {
    id: 'flight-esp',
    topic: 'esp',
    icon: 'faqWhichTierEsp',
    q: 'What do chase markers show?',
    a: `They mark vehicles, which matters because getaways and police chases are a normal part of ROB RUN. They are separate from player labels. The ${flightGuide} covers that split.`,
  },
  {
    id: 'world-esp',
    topic: 'esp',
    icon: 'faqZoomHack',
    q: 'What are world and loot markers?',
    a: `World markers point at the buildings a heist uses: stores, banks, hideouts, and the police station. ${nodesGuide} is about cash, safes, and contraband. ${worldGuide} is the city layer.`,
  },
  {
    id: 'radar',
    topic: 'esp',
    icon: 'faqStreamProof',
    q: 'Does ROB RUN Cheats include radar?',
    a: `Yes. A 2D radar is part of the listing, for nearby players, vehicles, and loot. ${radarGuide} explains when it is more useful than a full overlay.`,
  },
  {
    id: 'aim-assist',
    topic: 'aim',
    icon: 'faqWhichTierScripts',
    q: 'Is a ROB RUN aimbot included?',
    a: `People use that word for the combat option. The option named on this listing is soft aim, and it is optional. Silent aim and unattended automation are not listed. Kefir says cheats can mean a permanent ban, and the ${status} does not cancel that. The ${aimGuide} stays at that level on purpose.`,
  },
  {
    id: 'undetected',
    topic: 'safety',
    icon: 'faqUndetected',
    q: 'Are ROB RUN cheats guaranteed undetected?',
    a: `No. There is no undetected guarantee, and no promise that a working week survives the next patch. Check the ${status}. If a build is marked unavailable, do not launch it.`,
  },
  {
    id: 'anticheat',
    topic: 'safety',
    icon: 'faqVacUpdate',
    q: 'What anti-cheat does ROB RUN use?',
    a: `Easy Anti-Cheat. Kefir’s help center says it protects the game from cheats and that using them can result in a permanent ban. This site does not describe a bypass. After a patch, re-check the ${status}.`,
  },
  {
    id: 'dma',
    topic: 'setup',
    icon: 'faqExternalLoader',
    q: 'Do I need special hardware?',
    a: `The main ROB RUN cheat does not need a DMA card. Cloud DMA and the HWID spoofer are separate listings on the store. The overlay itself still asks for Windows 10 or 11 and the Steam client. Read the ${setup} before you pay.`,
  },
  {
    id: 'steam-purple',
    topic: 'setup',
    icon: 'faqPlatforms',
    q: 'Does this work on Steam?',
    a: `The current listing is the Windows PC client on Steam Early Access. Confirm the client in the ${setupGuide}.`,
  },
  {
    id: 'monthly-vs-lifetime',
    topic: 'plans',
    icon: 'faqRankTiers',
    q: 'How do I choose monthly vs lifetime?',
    a: `Monthly is the 30-day look, at $35. Lifetime is $150 once, for people who already know they want the longer access. The feature list is the same. See the ${store} and ${plansGuide}. The ${reviews} page is a checklist, not a set of invented quotes.`,
  },
  {
    id: 'blog-vs-product',
    topic: 'blog',
    icon: 'faqBlogVsCheats',
    q: 'Are blog articles the same as the product listing?',
    a: `No. ${blog} explains terminology and setup. The ${store} feature list is the source for what you are buying. Use ${features} if you want the same modules without checkout copy.`,
  },
  {
    id: 'blog-setup',
    topic: 'blog',
    icon: 'faqBlogSetup',
    q: 'Where do setup guides point for purchase?',
    a: `Guides link to the ${store}, ${setup}, and ${status} pages. Files are not posted in articles. If an instruction is unclear after you have paid, use the ${help}.`,
  },
  {
    id: 'support-help',
    topic: 'setup',
    icon: 'faqDiscordHelp',
    q: 'How do I get install help?',
    a: `Email from the support page with the order email, Windows 10 or 11 version, and the exact error text. A screenshot of the message is more useful than a summary.`,
  },
  {
    id: 'invented-features',
    topic: 'aim',
    icon: 'faqAutoFarm',
    q: 'Do you include farming bots or quest automation?',
    a: `Those modules are not on the current product listing, so ROB RUN Cheats does not advertise them. Compare the ${features} and ${store} lists instead of third-party screenshots.`,
  },
  {
    id: 'faq-more',
    topic: 'all',
    icon: 'faqMore',
    q: 'Where is the full FAQ?',
    a: `This site includes landing FAQs and per-page sections. See the ${faqPage} for plans, ESP, setup, and safety answers—or read ${blog} for longer guides.`,
  },
];

export function getLandingFaqs(): SiteFaqItem[] {
  return siteFaqs.filter((f) =>
    ['status', 'after-buy', 'ban-risk', 'platforms', 'plans', 'products-page'].includes(f.id),
  );
}

export function getAllFaqs(): SiteFaqItem[] {
  return siteFaqs.filter((f) => f.topic !== 'all');
}

export const SITE_FAQ_SECTION_COPY = {
  eyebrow: 'All topics',
  title: 'Browse by category',
    subtitle: 'Plans, the city, bans, Windows, and the articles.',
} as const;

export const SITE_FAQ_FILTER_TOPICS: FaqTopic[] = [
  'all',
  'plans',
  'esp',
  'aim',
  'safety',
  'setup',
  'blog',
];

export const CONTEXTUAL_FAQ_SECTION_COPY = {
  eyebrow: 'FAQ',
  title: 'Questions about this page',
  subtitle: 'Short answers for this page. The full set is on the FAQ.',
} as const;

export function faqFilterTopicsForItems(items: SiteFaqItem[]): FaqTopic[] {
  const present = new Set(items.map((item) => item.topic));
  const topics: FaqTopic[] = ['all'];
  for (const topic of SITE_FAQ_FILTER_TOPICS) {
    if (topic !== 'all' && present.has(topic)) topics.push(topic);
  }
  return topics;
}

export function getProductFaqs(slug: string, _kind: 'tier' | 'utility'): SiteFaqItem[] {
  const general = siteFaqs.filter((f) => !f.scopes && ['setup', 'safety', 'plans', 'esp', 'aim'].includes(f.topic));
  const scoped = siteFaqs.filter((f) => f.scopes?.includes(slug));

  const combined = [...scoped, ...general];
  const seen = new Set<string>();
  return combined.filter((item) => {
    if (seen.has(item.id)) return false;
    seen.add(item.id);
    return true;
  });
}

const blogTopicFaqs: Record<string, SiteFaqItem[]> = {
  Guides: [
    {
      id: 'blog-guide-start',
      topic: 'blog',
      icon: 'faqBlogGuideStart',
      q: 'Does this guide replace the store listing?',
      a: `No. Use ${store} for current plans and the listed feature set. Guides explain terminology and workflow. ${features} is the public module summary.`,
    },
    {
      id: 'blog-guide-status',
      topic: 'blog',
      icon: 'faqBlogGuideStatus',
      q: 'Is this guide still valid after a patch?',
      a: `Check the article date and the ${status}. ROB RUN updates can change what a build can do. The ${compatGuide} cover that patch-day habit.`,
    },
  ],
  Setup: [
    {
      id: 'blog-setup-loader',
      topic: 'blog',
      icon: 'faqBlogSetupLoader',
      q: 'Where do I download access files?',
      a: a('Only from the checkout or vendor instructions after purchase—not from third-party links in comments or messages.'),
    },
    {
      id: 'blog-setup-lobby',
      topic: 'blog',
      icon: 'faqBlogSetupLobby',
      q: 'Should I test settings before a live session?',
      a: a('Yes. Enable a conservative ESP and radar profile first. Add combat options only after you confirm status.'),
    },
  ],
  Features: [
    {
      id: 'blog-feature-list',
      topic: 'blog',
      icon: 'faqBlogGuideTier',
      q: 'Which features are actually listed?',
      a: `Player ESP, soft aim, chase markers, loot markers, world markers, radar, and configuration options. See the ${features} for the full listed set, or the ${preview} for screenshots.`,
    },
  ],
  Updates: [
    {
      id: 'blog-sec-compat',
      topic: 'blog',
      icon: 'faqBlogSecVac',
      q: 'Does this article guarantee anti-cheat compatibility?',
      a: a('No article replaces the status page. Compatibility is a point-in-time note—stop if status shows the build is unavailable.'),
    },
  ],
};

const defaultBlogFaqs: SiteFaqItem[] = [
  {
    id: 'blog-default-1',
    topic: 'blog',
    icon: 'faqBlogDefault1',
    q: 'Are blog guides official product documentation?',
    a: `Articles explain workflows and link to ${store}. Feature lists on the store page are authoritative for checkout. ${features} and the ${faqPage} stay in sync with that list.`,
  },
  {
    id: 'blog-default-2',
    topic: 'blog',
    icon: 'faqBlogDefault2',
    q: 'Need help applying this guide?',
    a: a(`Use the ${help} and include the order email, Windows version, and the article you were reading.`),
  },
  {
    id: 'blog-default-3',
    topic: 'blog',
    icon: 'faqBlogDefault3',
    q: 'Will settings in this article work next patch?',
    a: a('Re-check status after every ROB RUN update. Reload configs instead of assuming old sliders still apply.'),
  },
];

export function getBlogFaqs(tag: string, slug: string): SiteFaqItem[] {
  const topicFaqs = blogTopicFaqs[tag] ?? [];
  const slugHints: SiteFaqItem[] = [];

  if (['esp', 'radar', 'flight', 'nodes', 'world', 'cheats'].includes(slug)) {
    slugHints.push({
      id: 'blog-slug-esp',
      topic: 'esp',
      icon: 'faqBlogSlugEsp',
      q: 'Where is the current ESP feature list?',
      a: `${features} and ${store} list player ESP, chase markers, loot markers, world markers, and radar from the current product listing.`,
    });
  }
  if (slug === 'aim') {
    slugHints.push({
      id: 'blog-slug-aim',
      topic: 'aim',
      icon: 'faqBlogSlugScripts',
      q: 'Is soft aim required?',
      a: a('No. Soft aim is optional. You can review ESP and radar without enabling combat modules.'),
    });
  }
  if (slug === 'compat' || slug === 'pc') {
    slugHints.push({
      id: 'blog-slug-status',
      topic: 'setup',
      icon: 'faqBlogSlugHwid',
      q: 'Does this article replace the status page?',
      a: `No. Use the ${status} page for current compatibility notes after a ROB RUN update.`,
    });
  }

  return [...slugHints, ...topicFaqs, ...defaultBlogFaqs].slice(0, 8);
}

export const compareRows = [
  { feature: 'Player ESP', icon: 'comparePlayerEsp' as const, monthly: true, lifetime: true },
  { feature: 'Chase markers', icon: 'compareWardLocator' as const, monthly: true, lifetime: true },
  { feature: 'Loot markers', icon: 'compareRuneTimer' as const, monthly: true, lifetime: true },
  { feature: 'Radar', icon: 'compareMinimapHack' as const, monthly: true, lifetime: true },
  { feature: 'Soft aim', icon: 'compareAutoCombo' as const, monthly: true, lifetime: true },
  { feature: 'World markers', icon: 'compareAbilityRadius' as const, monthly: true, lifetime: true },
  { feature: 'Saveable configs', icon: 'compareCloudBackup' as const, monthly: true, lifetime: true },
];
