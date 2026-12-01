import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://adarshsrivastav.in";

  const routes = [
    "",
    "/social-media-creatives",
    "/logo-design",
    "/youtube-thumbnails",
    "/video-and-motions",
    "/product-creatives",
    "/website-banners",
    "/print-media-design",
    "/work/molly-mascot",
    "/ai-ad-films",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: route === "" ? 1.0 : 0.8,
  }));
}
