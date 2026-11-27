/** Checkout destinations keyed by internal product id. */
export const CHECKOUT_URLS = {
  robrun: 'https://zadeyo.com/go/AMAN?to=%2Fproducts%2Frobrun&sf=zadeyo',
  cloudDma: 'https://zadeyo.com/go/AMAN?to=%2Fproducts%2Fcloud-dma&sf=zadeyo',
  hwid: 'https://zadeyo.com/go/AMAN?to=%2Fproducts%2Fhwid-spoofer&sf=zadeyo',
};

/** Checkout paths → external product URLs (used by Node serve + Astro middleware). */
export const CHECKOUT_PATH_REDIRECTS = new Map([
  ['/go', CHECKOUT_URLS.robrun],
  ['/go/', CHECKOUT_URLS.robrun],
  ['/monthly', CHECKOUT_URLS.robrun],
  ['/monthly/', CHECKOUT_URLS.robrun],
  ['/lifetime', CHECKOUT_URLS.robrun],
  ['/lifetime/', CHECKOUT_URLS.robrun],
  ['/go/aion-2', CHECKOUT_URLS.robrun],
  ['/go/aion-2/', CHECKOUT_URLS.robrun],
  ['/go/aion-2/monthly', CHECKOUT_URLS.robrun],
  ['/go/aion-2/monthly/', CHECKOUT_URLS.robrun],
  ['/go/aion-2/lifetime', CHECKOUT_URLS.robrun],
  ['/go/aion-2/lifetime/', CHECKOUT_URLS.robrun],
  ['/go/monthly', CHECKOUT_URLS.robrun],
  ['/go/monthly/', CHECKOUT_URLS.robrun],
  ['/go/lifetime', CHECKOUT_URLS.robrun],
  ['/go/lifetime/', CHECKOUT_URLS.robrun],
  ['/go/cloud-dma', CHECKOUT_URLS.cloudDma],
  ['/go/cloud-dma/', CHECKOUT_URLS.cloudDma],
  ['/go/hwid-spoofer', CHECKOUT_URLS.hwid],
  ['/go/hwid-spoofer/', CHECKOUT_URLS.hwid],
]);

export function resolveCheckoutPathRedirect(pathname) {
  const direct = CHECKOUT_PATH_REDIRECTS.get(pathname);
  if (direct) return direct;

  if (pathname !== '/' && !pathname.endsWith('/')) {
    return CHECKOUT_PATH_REDIRECTS.get(`${pathname}/`) ?? null;
  }

  return null;
}
