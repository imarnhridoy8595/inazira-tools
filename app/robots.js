export default function robots() {
  return {
    rules: [{ userAgent: '*', allow: '/' }],
    sitemap: 'https://tools.inazira.com/sitemap.xml'
  };
}
