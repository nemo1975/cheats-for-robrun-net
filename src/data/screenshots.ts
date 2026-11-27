export interface ScreenshotShot {
  key: 'gpStorefront' | 'gpStreet' | 'gpPolice' | 'gpBar' | 'gpShop';
  file: string;
  src: string;
  alt: string;
  caption: string;
  captionDesc: string;
  palette: 'storefront' | 'street' | 'police' | 'bar' | 'shop';
}

const gameplay = '/images/gameplay';

export const SCREENSHOT_RANK: ScreenshotShot[] = [
  {
    key: 'gpStorefront',
    file: 'rob-run-storefront.png',
    src: `${gameplay}/rob-run-storefront.png`,
    palette: 'storefront',
    alt: 'ROB RUN player labels on people inside a storefront, with distance and weapon names',
    caption: 'Storefront',
    captionDesc: 'Player labels through a doorway: name, distance, and the weapon that player is holding.',
  },
  {
    key: 'gpStreet',
    file: 'rob-run-street.png',
    src: `${gameplay}/rob-run-street.png`,
    palette: 'street',
    alt: 'ROB RUN player and vehicle boxes on a street, with distance labels',
    caption: 'Street',
    captionDesc: 'Boxes on nearby people and cars, with distance, outside a city building.',
  },
  {
    key: 'gpPolice',
    file: 'rob-run-police.png',
    src: `${gameplay}/rob-run-police.png`,
    palette: 'police',
    alt: 'ROB RUN box around a police vehicle and a nearby player label',
    caption: 'Police vehicle',
    captionDesc: 'A box on a police car and a label on the person standing next to it.',
  },
  {
    key: 'gpBar',
    file: 'rob-run-bar.png',
    src: `${gameplay}/rob-run-bar.png`,
    palette: 'bar',
    alt: 'ROB RUN player label inside a bar, showing distance and a weapon name',
    caption: 'Bar',
    captionDesc: 'An interior label on another player, with distance, across the room from the counter.',
  },
  {
    key: 'gpShop',
    file: 'rob-run-shop.png',
    src: `${gameplay}/rob-run-shop.png`,
    palette: 'shop',
    alt: 'ROB RUN player labels visible through a shop front, with distance and weapon names',
    caption: 'Shop front',
    captionDesc: 'Labels on people inside a shop, readable from the street, including distance.',
  },
];

const ALT_BY_FILE = Object.fromEntries(SCREENSHOT_RANK.map((shot) => [shot.file, shot.alt]));
const ALT_BY_SRC = Object.fromEntries(SCREENSHOT_RANK.map((shot) => [shot.src, shot.alt]));
const PALETTE_BY_SRC = Object.fromEntries(SCREENSHOT_RANK.map((shot) => [shot.src, shot.palette]));

ALT_BY_FILE['cloud-dma.jpg'] = 'Purple cloud artwork for the Cloud DMA listing';
ALT_BY_SRC['/images/listings/cloud-dma.jpg'] = ALT_BY_FILE['cloud-dma.jpg'];
PALETTE_BY_SRC['/images/listings/cloud-dma.jpg'] = 'cloud-dma';
ALT_BY_FILE['hwid-spoofer.jpg'] = 'Purple chip artwork for the HWID Spoofer listing';
ALT_BY_SRC['/images/listings/hwid-spoofer.jpg'] = ALT_BY_FILE['hwid-spoofer.jpg'];
PALETTE_BY_SRC['/images/listings/hwid-spoofer.jpg'] = 'hwid-spoofer';

export function screenshotAlt(src: string, fallback = 'ROB RUN overlay screenshot from ROB RUN Cheats'): string {
  if (!src) return fallback;
  const file = src.split('/').pop()?.replace(/-\d+\.webp$/i, '') ?? '';
  const withExt = /\.(png|jpe?g|webp)$/i.test(file) ? file : `${file}.png`;
  return ALT_BY_SRC[src] ?? ALT_BY_FILE[withExt] ?? ALT_BY_FILE[file] ?? fallback;
}

export function screenshotPalette(src: string): string {
  return PALETTE_BY_SRC[src] ?? src;
}

export function screenshotByRank(index = 0): ScreenshotShot {
  return SCREENSHOT_RANK[index] ?? SCREENSHOT_RANK[0]!;
}

export function screenshotForIndex(index: number): ScreenshotShot {
  return SCREENSHOT_RANK[index % SCREENSHOT_RANK.length]!;
}
