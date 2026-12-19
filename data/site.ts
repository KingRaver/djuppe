export const site = {
  name: "Djuppe",
  // Single source of truth for every absolute URL the site emits — metadataBase,
  // the sitemap, robots and the canonical tag all derive from this. Open Graph
  // images must be absolute, so a wrong value here silently kills link previews.
  url: "https://djuppe.art",
  title: "DJUPPE",
  description:
    "There’s a moment when the work starts making suggestions of its own. That’s the part I’m after.",
  location: "Lisbon / working internationally",
  email: "studio@djuppe.example",
  instagram: "https://instagram.com/djuppe",
  instagramLabel: "@djuppe",
  availability: "Selected commissions / 2026",
  statement: { lead: "An instinct for", emphasis: "the in-between." },
  intro: "Sometimes I know the shape. Sometimes the shape finds me.",
  biography: [
    "Djuppe works between engineering, industrial design, metal fabrication and contemporary sculpture. Each object starts with a load, a tolerance or a stubborn piece of material.",
    "The workshop is a place for full-scale thinking: cut, tack, test, fail, revise. The finished work keeps evidence of that negotiation—heat at an edge, a seam held under tension, weight made unexpectedly quiet.",
  ],
} as const;

