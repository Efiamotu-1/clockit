const ROUTES = ["", "lineup", "tickets", "vip-tickets", "about", "flashback", "fly-village", "travel", "faqs", "rules", "contact", "blog", "careers"];
export default function sitemap() {
  return ROUTES.map((r) => ({ url: `https://flytimefest.com/${r}` }));
}
