import { CHECKOUT_URLS } from './checkout-redirects.mjs';

/** External checkout URLs used as the visible Buy now links. */
export const CHECKOUT = CHECKOUT_URLS;

export type CheckoutProduct = keyof typeof CHECKOUT;

/** URL slug for /go/[slug]/ checkout redirect pages. */
export const CHECKOUT_SLUGS: Partial<Record<CheckoutProduct, string>> = {
  robrun: 'go',
};

export const CHECKOUT_SLUG_TO_PRODUCT = Object.fromEntries(
  Object.entries(CHECKOUT_SLUGS).map(([product, slug]) => [slug, product as CheckoutProduct]),
) as Record<string, CheckoutProduct>;

/** Buy now destination for a product. */
export function checkoutPath(product: CheckoutProduct = 'robrun'): string {
  return CHECKOUT[product];
}

/** Default product checkout redirect. */
export const PRIMARY_CHECKOUT_PATH = checkoutPath('robrun');

/** Map internal product slugs to checkout redirect paths. */
export function checkoutForSlug(_slug: string): string {
  return checkoutPath('robrun');
}

/** Resolve blog CTA or legacy href values to internal checkout paths. */
export function resolveCheckoutHref(href: string): string {
  if (!href.startsWith('http')) {
    return href.startsWith('/') ? href : `/${href}`;
  }

  for (const [product, url] of Object.entries(CHECKOUT) as [CheckoutProduct, string][]) {
    if (href === url || href.startsWith(`${url}?`) || href.startsWith(`${url}/`)) {
      return checkoutPath(product);
    }
  }

  if (
    href.includes('%2Fproducts%2Faion-2') ||
    href.includes('/products/aion-2') ||
    href.includes('%2Fproducts%2Fthe-isle') ||
    href.includes('/products/the-isle')
  ) {
    return checkoutPath('robrun');
  }

  return href;
}
