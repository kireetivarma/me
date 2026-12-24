declare global {
  interface Window {
    gtag?: (...args: any[]) => void;
  }
}

function track(event: string, params?: Record<string, unknown>) {
  if (typeof window.gtag === 'function') {
    window.gtag('event', event, params);
  }
}

export function initAnalytics() {
  document.addEventListener(
    'click',
    (e) => {
      // composedPath reaches links inside the Story layer's shadow root as well.
      const a = (e.composedPath()[0] as Element).closest?.('a');
      if (!a) return;
      const href = a.getAttribute('href') ?? '';

      // explicit override via data attribute (checked first)
      if ((a as HTMLElement).dataset.gaEvent) {
        track((a as HTMLElement).dataset.gaEvent!, { page_path: location.pathname });
        return;
      }

      const press = (a as HTMLElement).dataset.pressArticle;
      if (press) {
        track('press_article_click', { outlet: press, page_path: location.pathname });
        return;
      }

      const account = /productf/i.test(href) ? 'productf' : 'kireeti';
      // key events
      if (href.includes('calendly.com')) {
        // utm_content says which button it was, such as "labh" or "home-chat"
        track('book_call', { page_path: location.pathname, source: new URL(href).searchParams.get('utm_content') ?? 'page' });
      } else if (href.startsWith('mailto:')) {
        track('email_click', { page_path: location.pathname });
      } else if (/resume.*\.pdf/i.test(href)) {
        track('resume_download', { file_name: 'resume' });
      } else if (href.includes('linkedin.com')) {
        track('social_click', { platform: 'linkedin', account });
      } else if (href.includes('x.com') || href.includes('twitter.com')) {
        track('social_click', { platform: 'x', account });
      } else if (href.includes('producthunt.com')) {
        track('social_click', { platform: 'producthunt', account });
      } else if (href.includes('community.oneplus.com/user/')) {
        track('social_click', { platform: 'oneplus_community', account });
      } else if (a.closest('.project-card, .lead, .index')) {
        const m = href.match(/\/work\/([^/]+)\//);
        track('select_work', { item_id: m ? m[1] : href });
      } else if (a.classList.contains('filter-pill')) {
        track('filter_work', { category: (a as HTMLElement).dataset.filter ?? '' });
      } else if (a.classList.contains('brand-cell')) {
        track('select_brand', { brand: a.getAttribute('title') ?? '' });
      }
    },
    true
  );
}
