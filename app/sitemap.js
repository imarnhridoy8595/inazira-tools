import { hubs, tools } from '../lib/data';

const SITE = 'https://tools.inazira.com';

// Built from lib/data.js, so every hub and tool you add appears automatically.
export default function sitemap() {
  const pages = ['/', '/all-tools', '/about', '/contact', '/privacy-policy', '/terms', '/disclaimer'].map(p => ({ url: SITE + p }));
  const hubPages = hubs.map(h => ({ url: `${SITE}/${h.slug}` }));
  const toolPages = tools.map(t => ({ url: `${SITE}/${t.hub}/${t.slug}` }));
  return [...pages, ...hubPages, ...toolPages];
}
