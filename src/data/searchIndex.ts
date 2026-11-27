import { blogPosts } from './blog';
import { forumPosts } from './forum';
import { getAllFaqs } from './faq';
import { blogPostPath, forumPostPath, ROUTES } from '../utils/path';

export interface SearchEntry {
  title: string;
  desc: string;
  href: string;
  type: 'Article' | 'Discussion' | 'FAQ' | 'Page';
}

const pages: SearchEntry[] = [
  { title: 'Home', desc: 'ROB RUN cheats overview, ESP, chase markers, radar, and plans.', href: ROUTES.home, type: 'Page' },
  { title: 'Features', desc: 'Player ESP, soft aim, chase markers, loot markers, radar, and world information.', href: ROUTES.features, type: 'Page' },
  { title: 'Store', desc: 'Monthly $35 and lifetime $150 plans for ROB RUN on Windows PC.', href: ROUTES.store, type: 'Page' },
  { title: 'HWID Spoofer', desc: 'Hardware ID spoofing for a clean slate after a hardware ban. Works with EAC, BattlEye, Vanguard, and other major anti-cheats.', href: ROUTES.hwidSpoofer, type: 'Page' },
  { title: 'Cloud DMA', desc: 'Cloud memory access with no local DMA hardware and no software on the host PC.', href: ROUTES.cloudDma, type: 'Page' },
  { title: 'Status', desc: 'Compatibility notes after ROB RUN patches.', href: ROUTES.status, type: 'Page' },
  { title: 'Preview', desc: 'Overlay screenshots for ESP, radar, and chase information.', href: ROUTES.preview, type: 'Page' },
  { title: 'Setup', desc: 'Windows PC setup order for ROB RUN on Steam.', href: ROUTES.setup, type: 'Page' },
  { title: 'Blog', desc: 'ROB RUN guides: roles, Early Access notes, ESP, and patch reminders.', href: ROUTES.blog, type: 'Page' },
  { title: 'Forum', desc: 'ROB RUN community forum: ESP, soft aim, setup, and plan Q&A.', href: ROUTES.forum, type: 'Page' },
  { title: 'FAQ', desc: 'Answers about plans, ESP, compatibility, and checkout.', href: ROUTES.faq, type: 'Page' },
  { title: 'Reviews', desc: 'Evaluation checkpoints before choosing a plan.', href: ROUTES.reviews, type: 'Page' },
  { title: 'Support', desc: 'Purchase, setup, and compatibility help.', href: ROUTES.support, type: 'Page' },
  { title: 'About', desc: 'What ROB RUN Cheats publishes at cheatsforrobrun.net.', href: ROUTES.about, type: 'Page' },
];

export function getSearchIndex(): SearchEntry[] {
  const articles = blogPosts.map((post) => ({
    title: post.title,
    desc: post.desc,
    href: blogPostPath(post.slug),
    type: 'Article' as const,
  }));

  const discussions = forumPosts.map((post) => ({
    title: post.title,
    desc: post.excerpt,
    href: forumPostPath(post.slug),
    type: 'Discussion' as const,
  }));

  const faqs = getAllFaqs().map((item) => ({
    title: item.q,
    desc: item.a.replace(/<[^>]+>/g, ''),
    href: `${ROUTES.faq}#${item.id}`,
    type: 'FAQ' as const,
  }));

  return [...pages, ...articles, ...discussions, ...faqs];
}
