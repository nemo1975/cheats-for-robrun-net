import type { IconName } from '../components/icons/types';

export interface ExtraProduct {
  id: string;
  title: string;
  icon: IconName;
  summary: string;
  details: string[];
  notes: string[];
  /** Public path. Empty until the product shot is added. */
  image: string;
  imageAlt: string;
  checkout: string;
}

export function extraProductPath(id: string): string {
  return `/${id}/`;
}

export const extraProducts: ExtraProduct[] = [
  {
    id: 'hwid-spoofer',
    title: 'HWID Spoofer',
    icon: 'shield',
    summary: 'The hardware ID spoofing tool to bypass hardware bans in any game.',
    details: [
      'HWID Spoofer is the ultimate hardware ID spoofing tool to bypass hardware bans in any game.',
      'Our spoofer changes all hardware identifiers including disk serials, MAC addresses, GPU IDs, and more to give you a clean slate after bans.',
      'Works with EAC, BattlEye, Vanguard, and all major anti-cheats. It is sold on its own and is not part of the ROB RUN overlay. This site does not host the file.',
    ],
    notes: [
      'Bypasses hardware bans in any game',
      'Changes disk serials, MAC addresses, GPU IDs, and more',
      'Clean slate after bans',
      'Works with EAC, BattlEye, Vanguard, and all major anti-cheats',
    ],
    image: '/images/listings/hwid-spoofer.jpg',
    imageAlt: 'Purple chip artwork for the HWID Spoofer listing',
    checkout: 'https://zadeyo.com/go/AMAN?to=%2Fproducts%2Fhwid-spoofer&sf=zadeyo',
  },
  {
    id: 'cloud-dma',
    title: 'Cloud DMA',
    icon: 'cpu',
    summary: 'Cloud memory access — no local DMA hardware needed.',
    details: [
      'DMA is a way of reading game memory from outside the game process, usually with a second device. Cloud DMA is the hosted version of that idea, rather than a card you set up on your own desk.',
      'It is not required for the ROB RUN cheat. The overlay on this site is the Windows listing: player labels, chase markers, loot and world markers, radar, and optional soft aim.',
      'This page does not publish a hardware specification or a setup guide. Access notes, if you buy, come through checkout.',
    ],
    notes: [
      'Cloud memory access — no local DMA hardware needed',
      'Kernel bypass — undetected by all major anti-cheats',
      'Zero software footprint on host PC',
      'Compatible with all games in our catalog',
    ],
    image: '/images/listings/cloud-dma.jpg',
    imageAlt: 'Purple cloud artwork for the Cloud DMA listing',
    checkout: 'https://zadeyo.com/go/AMAN?to=%2Fproducts%2Fcloud-dma&sf=zadeyo',
  },
];
