export interface CatalogVideoItem {
  id: string;
  title: string;
  client: string;
  category: string;
  description: string;
  videoUrl: string;
  aspectRatio: "9:16" | "16:9";
  turnaround?: string;
  hasDarkThumb?: boolean;
}

export const AI_AD_FILMS: CatalogVideoItem[] = [
  {
    id: "monsoon-dhamaka",
    title: "Monsoon Dhamaka",
    client: "Gyandhara Industries",
    category: "Mascot Campaign · Countdown Series",
    description:
      "A 2–3 month countdown campaign for an FMCG brand, hosted by an AI mascot. Drove strong growth.",
    videoUrl: "https://drive.google.com/file/d/15bNNkRVvkZ3UjsGPu3ZWUdU6a7jbFwOx/view",
    aspectRatio: "9:16",
  },
  {
    id: "apollo",
    title: "Apollo",
    client: "Apollo Hospitals",
    category: "Healthcare Commercial · Vertical Film",
    description:
      "AI-generated family story ad for Apollo Hospitals, made for vertical social video.",
    videoUrl: "https://drive.google.com/file/d/14tItHToVRoiWGw5kb7H5hLmlpr6J-RyM/view",
    aspectRatio: "9:16",
  },
  {
    id: "better-nutrition",
    title: "Better Nutrition",
    client: "Better Nutrition",
    category: "FMCG Biofortified Atta · 16:9 Ad Film",
    description:
      "AI ad film for a biofortified atta brand, made in 2 days. The client loved it.",
    videoUrl: "https://drive.google.com/file/d/1-GuirnsNSwpgiIPOxGMWVgW-yDHkQNSL/view",
    aspectRatio: "16:9",
    turnaround: "2-day turnaround",
    hasDarkThumb: true,
  },
  {
    id: "molly-the-brand-mascot",
    title: "Molly, the Brand Mascot",
    client: "Gyandhara Industries",
    category: "Brand Mascot Rollout · AI Character",
    description: "An AI mascot character created for an FMCG brand.",
    videoUrl: "https://drive.google.com/file/d/1liMa65pGEhUp9ErJwsF_G5R09YygBZAb/view",
    aspectRatio: "9:16",
  },
  {
    id: "ai-instant-advertising",
    title: "AI Instant Advertising",
    client: "Cattle Feed Brand",
    category: "Regional Hindi Brand Film",
    description:
      "AI-made Hindi brand film for a cattle feed brand about delivering trust on time.",
    videoUrl: "https://drive.google.com/file/d/1lgJNpNmJaS5r-4IfWLNFrJ8LbR1VNcP9/view",
    aspectRatio: "9:16",
  },
  {
    id: "ai-ads",
    title: "AI Ads",
    client: "Cattle Feed Brand",
    category: "Narrative Hindi Story Ad",
    description:
      "AI-generated Hindi story ad following a dairy farmer's journey, for a cattle feed brand.",
    videoUrl: "https://drive.google.com/file/d/1iYTPhMrfhdSJktOF5JoB2WuHCU-p7VEA/view",
    aspectRatio: "9:16",
  },
  {
    id: "ai-dealer-greeting-ad",
    title: "AI Dealer Greeting Ad",
    client: "Trade Partner Campaign",
    category: "B2B Anniversary Commercial",
    description:
      "AI-generated personalised anniversary greeting from a brand to its dealer partner.",
    videoUrl: "https://drive.google.com/file/d/1jDsUowlVrQUfOn57hDPAKtnPq1qDqcgO/view",
    aspectRatio: "9:16",
  },
  {
    id: "ugc-video",
    title: "UGC Video",
    client: "Cattle Feed Brand",
    category: "AI Creator Format",
    description: "UGC-style creator ad for a cattle feed brand, set in a dairy shed.",
    videoUrl: "https://drive.google.com/file/d/1Bm1XjySnVyOauxVgkRdcLGB5DPhPrjlf/view",
    aspectRatio: "9:16",
  },
  {
    id: "jewellery-ugc",
    title: "Jewellery UGC",
    client: "Retail Jewellery Store",
    category: "Festive Dhanteras Promo",
    description: "AI UGC-style festive Dhanteras promo for a local jewellery store.",
    videoUrl: "https://drive.google.com/file/d/1IXd5t0ct_iJ8eXU_yopHaUxd0LqrYpy0/view",
    aspectRatio: "9:16",
  },
];

export const EDITED_FILMS: CatalogVideoItem[] = [
  {
    id: "nda-air-3-success-story",
    title: "NDA AIR 3 Success Story",
    client: "Centurion Defence Academy",
    category: "Achievement Reel",
    description:
      "NDA AIR 3 student success-story reel for Centurion Defence Academy.",
    videoUrl: "https://drive.google.com/file/d/17caxKIo9c3bbc515SkeEwcY4Npt6482u/view",
    aspectRatio: "9:16",
  },
  {
    id: "should-everyone-prepare-for-nda",
    title: "Should Everyone Prepare for NDA?",
    client: "Centurion Defence Academy",
    category: "Mentor Explainer · 16:9",
    description:
      "Mentor-led explainer on who should prepare for NDA, for a defence academy.",
    videoUrl: "https://drive.google.com/file/d/1kq-RYwZnmex964HLIG09-BqJMX3R26iQ/view",
    aspectRatio: "16:9",
  },
  {
    id: "ferrari-sf-25-reel",
    title: "Ferrari SF-25 Reel",
    client: "Collector Scale Model",
    category: "Macro Reel & Kinetic Type",
    description:
      "Cinematic macro reel of a Ferrari SF-25 F1 scale model, with motion text.",
    videoUrl: "https://drive.google.com/file/d/1yCOCvOgBz1P9-4qmkF_SnlHwDZVLCpyK/view",
    aspectRatio: "9:16",
  },
  {
    id: "international-client-ad",
    title: "International Client Ad",
    client: "Global Diecast Client",
    category: "Product Promo Reel",
    description:
      "Product promo for an international client's Ferrari F1 diecast scale model.",
    videoUrl: "https://drive.google.com/file/d/1oWuAwGhQ2AjpTy7cxNDCgrO6gSLzXf_V/view",
    aspectRatio: "9:16",
  },
  {
    id: "film-marketing",
    title: "Film Marketing",
    client: "Editorial Reel",
    category: "Hindi Case Explainer",
    description:
      "Hindi explainer reel on how big Bollywood films get marketed.",
    videoUrl: "https://drive.google.com/file/d/1ELdjoGX2dumQAcMo_TvZKMs974Pz_TAo/view",
    aspectRatio: "9:16",
  },
  {
    id: "podcast-trailer",
    title: "Podcast Trailer",
    client: "Executive Interview",
    category: "Story Cut & Sound Design",
    description: "Podcast trailer built around a business leader's journey.",
    videoUrl: "https://drive.google.com/file/d/1tXYWFYKJcG5Wvv6Y_8FD_hqIGbDyu_kr/view",
    aspectRatio: "9:16",
  },
  {
    id: "personal-branding",
    title: "Personal Branding",
    client: "Marketing Leader",
    category: "Day-in-the-Life Edit",
    description:
      "Day-in-the-life personal branding reel for a digital marketing manager.",
    videoUrl: "https://drive.google.com/file/d/14PbLh9a01uCrY6iTRuVU9y_VxhKYbSWw/view",
    aspectRatio: "9:16",
  },
  {
    id: "motion-graphics",
    title: "Motion Graphics",
    client: "2D Character Animation",
    category: "Motion System · 16:9",
    description: "2D character animation with playful motion.",
    videoUrl: "https://drive.google.com/file/d/1KdbLfxD_Iw4nISjh_FsjKEnnIpWKyR0F/view",
    aspectRatio: "16:9",
  },
  {
    id: "vaama-clinic-patient-film",
    title: "Vaama Clinic Patient Film",
    client: "Vaama Clinic",
    category: "Healthcare Patient Story",
    description: "Patient testimonial film for a skin and hair clinic.",
    videoUrl: "https://drive.google.com/file/d/1UjeQZtBAH-fca1HGWdiZp-N9Ma76UGKc/view",
    aspectRatio: "9:16",
  },
];

