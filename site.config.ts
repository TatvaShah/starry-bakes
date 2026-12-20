import type { SiteConfig } from "@/lib/types";

export const site: SiteConfig = {
  name: "Starry Bakes",
  shortName: "Starry Bakes",
  tagline: "Licensed home bakery in Markham for cookies, cookie pies, krispie treats and focaccia.",
  category: "Home bakery",
  schemaType: "Bakery",
  area: "Markham, ON",
  siteUrl: "https://starry-bakes-ca.vercel.app",

  theme: {
    preset: "bakery-pastel",
    colors: { accent: "#8fb01f" },
    wordmark: "display",
  },
  logo: "/images/logo.jpg",
  showNameWithLogo: true,

  hero: {
    eyebrow: "Licensed home bakery in Markham",
    headline: "Cookies, cookie pies and sweet treats",
    subhead: "Starry Bakes is a licensed home bakery in Markham making cookies, cookie pies, krispie treats, focaccia and more. Pre orders open Monday, with delivery on Friday and Saturday. DM to order.",
    primaryCta: { label: "DM to order", href: "https://ig.me/m/starrybakes.gta" },
    images: [
      { src: "/images/post-6.jpg", alt: "Stamped cookie pie and cookies on a plate with more treats behind", width: 3024, height: 3024 },
      { src: "/images/post-5.jpg", alt: "Plate of sprinkle and swirl cookies", width: 1242, height: 1242 },
      { src: "/images/post-9.jpg", alt: "Cookie pie topped with white chocolate drizzle and sprinkles", width: 640, height: 1136 },
    ],
    secondaryCta: { label: "See the bakes", href: "#gallery" },
  },

  highlights: [
    "Licensed home bakery",
    "Pre orders open Monday",
    "Delivery Friday and Saturday",
    "Market pop ups",
    "DM to order",
  ],

  about: {
    title: "Baked with a little starry magic",
    body: [
      "Starry Bakes is a licensed home bakery in Markham, baking cookies, cookie pies, krispie treats, focaccia and more.",
      "Every week, pre orders open on Monday and delivery runs on Friday and Saturday. You can also find us at market pop ups, and cookie boxes make a sweet gift to share.",
    ],
    image: { src: "/images/post-5.jpg", alt: "Plate of sprinkle and swirl cookies", width: 1242, height: 1242 },
  },

  menu: {
    label: "Bakes",
    title: "What we bake",
    variant: "list",
    showPrices: false,
    priceNote: "Send us a DM to order and ask about this week's menu and prices.",
    groups: [
      {
        title: "Cookies and treats",
        items: [
          { name: "Cookies", description: "Including lemon crinkle cookies, one of our best sellers." },
          { name: "Cookie pies", description: "Thick, filled cookie pies." },
          { name: "Krispie treats", description: "Sweet krispie treats." },
          { name: "Focaccia", description: "Freshly baked focaccia." },
        ],
      },
      {
        title: "Gifts and sharing",
        items: [
          { name: "Cookie boxes", description: "Build your dream box with your favourite cookies." },
          { name: "Cookie flights", description: "Smaller flights, a little treat to bring a friend or coworker." },
        ],
      },
    ],
    footnote: "Pre orders open Monday, with delivery on Friday and Saturday. DM to order.",
  },

  gallery: {
    title: "Fresh from the oven",
    items: [
      { src: "/images/post-6.jpg", width: 3024, height: 3024, alt: "Stamped cookie pie with cookies", caption: "Cookie pie and cookies", href: "https://www.instagram.com/p/DhBq4XJle52/" },
      { src: "/images/post-9.jpg", width: 640, height: 1136, alt: "Cookie pie with white chocolate drizzle", caption: "Cookie pie", href: "https://www.instagram.com/p/DgbfW8JB3m1/" },
      { src: "/images/post-5.jpg", width: 1242, height: 1242, alt: "Plate of sprinkle and swirl cookies", caption: "Sprinkle cookies", href: "https://www.instagram.com/p/DhBq4XJle52/" },
      { src: "/images/post-8.jpg", width: 1920, height: 1920, alt: "Cookie flavour menu with chocolate chip, chocolate monster, red velvet crinkle and more", caption: "Cookie flavours", href: "https://www.instagram.com/p/DgsZRIrtYrx/" },
      { src: "/images/post-7.jpg", width: 640, height: 1136, alt: "Small boxes of cookies ready for gifting", caption: "Cookie boxes", href: "https://www.instagram.com/p/Dgvvg4hBBv3/" },
    ],
  },

  reels: { items: [] },

  instagram: {
    handle: "starrybakes.gta",
    embeds: ["https://www.instagram.com/p/DgbfW8JB3m1/", "https://www.instagram.com/p/DgsZRIrtYrx/", "https://www.instagram.com/p/Dgvvg4hBBv3/"],
  },

  order: {
    label: "Order",
    title: "Pre order your treats",
    intro: "Pre orders open Monday, with delivery on Friday and Saturday. Send a DM to order.",
    headerCtaLabel: "Order",
    dmMessage: "Hi Starry Bakes! I would like to place an order.\nItems:\nDelivery or market pickup:\nDate:",
    links: [
      { label: "DM to order", href: "https://ig.me/m/starrybakes.gta" },
    ],
    note: "Markham, ON. Licensed home bakery.",
  },

  reviews: { items: [] },

  faq: [
    { q: "How do I order?", a: "Send us a DM to order. Pre orders open Monday, with delivery on Friday and Saturday." },
    { q: "What do you bake?", a: "Cookies, cookie pies, krispie treats, focaccia and more, plus cookie boxes and smaller cookie flights." },
    { q: "Where are you located?", a: "Markham, ON. We also take part in market pop ups." },
  ],

  contact: {
    title: "Contact",
    area: "Markham, ON",
    socials: [
      { label: "TikTok", href: "https://www.tiktok.com/@starrybakes.gta" },
    ],
  },

  seo: {
    title: "Starry Bakes | Cookies and cookie pies in Markham",
    description: "Licensed home bakery in Markham for cookies, cookie pies, krispie treats and focaccia. Pre orders open Monday, delivery Friday and Saturday. DM to order.",
    keywords: ["Markham home bakery", "cookies Markham", "cookie pies Markham", "Starry Bakes"],
    ogPhoto: "/images/og-photo.jpg",
  },
};
