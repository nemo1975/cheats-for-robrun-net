/**
 * Central titles/descriptions for high-traffic routes.
 * After Search Console shows impressions, edit the matching path here and redeploy.
 */

export interface PageSeoEntry {
  title: string;
  description: string;
}

export const PAGE_SEO: Record<string, PageSeoEntry> = {
  '/': {
    title: 'ROB RUN Cheats & Hacks for PC | cheatsforrobrun.net',
    description:
      'Explore ROB RUN gaming software, feature information, and PC gameplay resources. Discover the latest information for ROB RUN players.',
  },
  '/features/': {
    title: 'ROB RUN Cheat Features | ESP and Aimbot',
    description:
      'Review listed ROB RUN cheat features for PC, including player ESP, soft aim, chase markers, loot markers, and radar, before you compare plans.',
  },
  '/store/': {
    title: 'ROB RUN Software Pricing | Monthly and Lifetime',
    description:
      'Compare ROB RUN cheat software pricing for Windows PC. Monthly and lifetime plans use the same listed features. Check status before you pay.',
  },
  '/status/': {
    title: 'ROB RUN Compatibility Status | PC Updates',
    description:
      'Check whether the current ROB RUN PC build is marked available before launch. Compatibility can change after an Early Access patch.',
  },
  '/preview/': {
    title: 'ROB RUN Overlay Preview | ESP and Radar',
    description:
      'Preview listed ROB RUN overlay screenshots for player information, ESP visuals, and radar before you choose a plan.',
  },
  '/setup/': {
    title: 'ROB RUN PC Setup | Windows Requirements',
    description:
      'Windows PC setup notes for ROB RUN Cheats on Steam, including a conservative first profile and what to send if setup fails.',
  },
  '/support/': {
    title: 'ROB RUN Support | Purchase and Setup Help',
    description:
      'Contact ROB RUN Cheats support for purchase, access, and Windows PC setup questions. Include your order email and the exact error text.',
  },
  '/faq/': {
    title: 'ROB RUN Cheats FAQ | PC, Plans and Safety',
    description:
      'Answers about ROB RUN cheats for PC, ESP, the listed aim option, software pricing, downloads, ban risk, and where to get support.',
  },
  '/reviews/': {
    title: 'ROB RUN Buyer Checklist | Before You Pay',
    description:
      'Use this ROB RUN checklist to judge readability, listed features, PC compatibility, and setup before choosing monthly or lifetime access.',
  },
  '/blog/': {
    title: 'ROB RUN Guides and Updates | PC Gameplay',
    description:
      'ROB RUN guides and updates for Windows PC, covering roles, Early Access, weekly wipes, ESP, and what to review before buying tools.',
  },
  '/intel/': {
    title: 'ROB RUN Feature Guides | ESP, Aim and Radar',
    description:
      'Feature articles on listed ROB RUN player ESP, soft aim, chase markers, loot markers, and radar for the Steam PC client.',
  },
  '/guides/': {
    title: 'ROB RUN Gameplay Guides | Roles and Wipes',
    description:
      'Gameplay guides for ROB RUN on PC: civilian, criminal, and police roles, Early Access, weekly wipes, and how the city loop works.',
  },
  '/howto/': {
    title: 'ROB RUN Setup Guides | Windows PC',
    description:
      'Setup articles for ROB RUN Cheats on Windows PC, including Steam requirements, a first-run order, and compatibility checks.',
  },
  '/updates/': {
    title: 'ROB RUN Update Notes | Patch Compatibility',
    description:
      'Update notes for ROB RUN on Steam PC. Re-check compatibility after each Early Access patch instead of assuming an old build still applies.',
  },
  '/forum/': {
    title: 'ROB RUN Forum | ESP, Setup and Plan Q&A',
    description:
      'Guide-based answers on ROB RUN ESP, soft aim, chase markers, Windows PC setup, and plan length. Each thread links to a source article.',
  },
  '/search/': {
    title: 'Search ROB RUN Cheats',
    description:
      'Search ROB RUN guides, forum threads, FAQ answers, and pages for the Windows PC listing.',
  },
  '/terms/': {
    title: 'Terms and Conditions | ROB RUN Cheats',
    description:
      'Purchase terms, license use, and refund rules for ROB RUN Cheats plans sold through cheatsforrobrun.net.',
  },
  '/privacy/': {
    title: 'Privacy Policy | ROB RUN Cheats',
    description:
      'How cheatsforrobrun.net handles analytics, cookies, and the contact details you send with a support request.',
  },
  '/hwid-spoofer/': {
    title: 'HWID Spoofer | ROB RUN Cheats',
    description:
      'HWID Spoofer changes disk serials, MAC addresses, GPU IDs, and more for a clean slate after a hardware ban. Works with EAC, BattlEye, Vanguard, and other major anti-cheats.',
  },
  '/cloud-dma/': {
    title: 'Cloud DMA | ROB RUN Cheats',
    description:
      'Cloud DMA listing with cloud memory access, no local DMA hardware, no software on the host PC, and compatibility with the games in this catalog.',
  },
  '/about/': {
    title: 'About ROB RUN Cheats | PC Listing',
    description:
      'What this site publishes about ROB RUN on Windows PC: feature notes, software pricing, setup, and compatibility status.',
  },
};

export function normalizeSeoPath(pathname: string): string {
  let path = pathname || '/';
  if (!path.startsWith('/')) path = `/${path}`;
  if (path !== '/' && !path.endsWith('/')) path = `${path}/`;
  return path;
}

export function getPageSeoEntry(pathname: string): PageSeoEntry | undefined {
  return PAGE_SEO[normalizeSeoPath(pathname)];
}
