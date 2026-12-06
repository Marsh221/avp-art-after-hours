import phoenix from "@/assets/phoenix.webp.asset.json";
import fantasy from "@/assets/dark-fantasy.webp.asset.json";
import myth from "@/assets/mythical-worlds.webp.asset.json";
import cosmic from "@/assets/cosmic-art.webp.asset.json";
import wallpaper from "@/assets/digital-wallpapers.webp.asset.json";
import cinema from "@/assets/cinematic-creations.webp.asset.json";
import surreal from "@/assets/surreal-art.webp.asset.json";
import sacred from "@/assets/sacred-hands.png.asset.json";
export const heroImage = phoenix.url;
export const sacredImage = sacred.url;
export const collections = [
  {
    slug: "dark-fantasy",
    name: "Dark Fantasy",
    image: fantasy.url,
    title: "The Midnight Citadel",
    description: "Gothic spires, moonlit kingdoms, and the beautiful unknown.",
    category: "Fantasy art collections",
  },
  {
    slug: "mythical-worlds",
    name: "Mythical Worlds",
    image: myth.url,
    title: "Guardian of the Grove",
    description: "Ancient spirits and impossible places, made tangible.",
    category: "Exclusive digital collections",
  },
  {
    slug: "cosmic-art",
    name: "Cosmic Art",
    image: cosmic.url,
    title: "Orbit of the Infinite",
    description: "A celestial study in light, scale, and quiet wonder.",
    category: "High-resolution artwork",
  },
  {
    slug: "digital-wallpapers",
    name: "Digital Wallpapers",
    image: wallpaper.url,
    title: "Liquid Reverie",
    description: "Sculptural currents of silver and emerald for your everyday canvas.",
    category: "Digital wallpaper packs",
  },
  {
    slug: "cinematic-creations",
    name: "Cinematic Creations",
    image: cinema.url,
    title: "Beyond the Last Gate",
    description: "A solitary journey through monumental worlds and golden light.",
    category: "Printable posters",
  },
  {
    slug: "surreal-art",
    name: "Surreal & Experimental Art",
    image: surreal.url,
    title: "A Mind Above the Sea",
    description: "Familiar forms, unfamiliar realities. An invitation to see differently.",
    category: "Phone and desktop bundles",
  },
];
export const services = [
  "AI-assisted visual creation",
  "Graphic design & advertising creatives",
  "Social media content creation",
  "Digital illustrations",
  "Brand visuals",
  "Creative campaign design",
];
export const checkoutAvailable = false;
/** Payhip storefront URL — the only store. Paste the full https:// address here; empty keeps the shop CTA on the shop page. */
export const PAYHIP_STORE_URL: string = "";
export const studioEmail = "art.visionaryy@gmail.com";
export function pageHead(title: string, description: string, image?: string) {
  return {
    meta: [
      { title: `${title} — Art Visionary Pixel` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} — Art Visionary Pixel` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      ...(image?.startsWith("https://")
        ? [
            { property: "og:image", content: image },
            { name: "twitter:image", content: image },
          ]
        : []),
    ],
  };
}
