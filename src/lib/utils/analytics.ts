type Metric =
  | 'page_view'
  | 'cv_download'
  | 'linkedin_click'
  | 'email_click'
  | 'case_study_open'
  | 'gallery_open'
  | 'whatsapp_click'
  | 'service_open';
export function channel(referrer: string) {
  if (!referrer) return 'direct';
  const host = new URL(referrer).hostname;
  if (host === location.hostname || host.endsWith('.ryanprayoga.dev') || host === 'ryanprayoga.dev') return 'internal';
  return (
    ['google', 'linkedin', 'instagram', 'github', 'facebook', 'bing', 'whatsapp'].find((name) =>
      host.split('.').includes(name),
    ) ?? 'referral'
  );
}
export function record(event: Metric, section = 'main', destination = '') {
  if (navigator.doNotTrack === '1' || ('globalPrivacyControl' in navigator && navigator.globalPrivacyControl)) return;
  const source =
    location.pathname === '/' && location.hostname.startsWith('freelance.') ? '/freelance' : location.pathname;
  const data = { event, source, section, destination };
  const analytics = window as Window & { dataLayer?: Record<string, string>[] };
  (analytics.dataLayer ??= []).push(data);
  if (import.meta.env.VITE_PORTFOLIO_STATS !== '1') return;
  void fetch('/_stats', {
    method: 'POST',
    credentials: 'omit',
    referrerPolicy: 'origin',
    keepalive: true,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  }).catch(() => {});
}
export function recordClick(event: MouseEvent) {
  if (!(event.target instanceof Element)) return;
  const link = event.target.closest('a');
  if (!link) return;
  const section = link.closest('section')?.id || link.closest('header,nav,footer')?.tagName.toLowerCase() || 'main';
  const path = link.pathname;
  if (link.hostname === 'wa.me')
    record(
      'whatsapp_click',
      section,
      link.dataset.service || link.closest<HTMLElement>('[data-project]')?.dataset.project,
    );
  else if (link.protocol === 'mailto:') record('email_click', section);
  else if (link.hostname === 'www.linkedin.com') record('linkedin_click', section);
  else if (path.startsWith('/cv/')) record('cv_download', section, path);
  else if (path.startsWith('/work/') || path === '/leadership') record('case_study_open', section, path);
  else if (path.startsWith('/freelance/')) record('service_open', section, path);
}
