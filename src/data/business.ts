export type ContentStatus = "verified" | "presentation" | "draft";

export const presentationMode =
  !process.env.NEXT_PUBLIC_SITE_MODE ||
  process.env.NEXT_PUBLIC_SITE_MODE === "presentation";

/** Drafts remain private. Presentation records must carry a visible sample label. */
export function visibleContent<T extends { status: ContentStatus }>(
  records: readonly T[],
): T[] {
  return records.filter(
    ({ status }) =>
      status === "verified" || (presentationMode && status === "presentation"),
  );
}

function configuredNumber(
  override: string | undefined,
  verifiedDefault: string,
): string | null {
  const number = (override ?? verifiedDefault).trim();
  return /^\+[1-9]\d{7,14}$/.test(number) ? number : null;
}

const address =
  "Shop LGF-52, Ideal Center, Mochipura Stop, Township, Lahore, Pakistan";
const googleProfile = "https://share.google/ILHRIMNSeDqsAtoVW";
const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`Extreme Mobiles, ${address}`)}`;

export const business = {
  name: "Extreme Mobiles",
  city: "Lahore",
  region: "Punjab",
  country: "Pakistan",
  countryCode: "PK",
  address,
  googleProfile,
  directionsUrl,
  instagramHandle: "@extreme_mobiles_official",
  instagram: "https://www.instagram.com/extreme_mobiles_official/",
  facebook: "https://www.facebook.com/xtmobiles/",
  phone: configuredNumber(
    process.env.NEXT_PUBLIC_BUSINESS_PHONE,
    "+923094125784",
  ),
  whatsapp: configuredNumber(
    process.env.NEXT_PUBLIC_BUSINESS_WHATSAPP,
    "+923212569171",
  ),
  exchangeAvailable: process.env.NEXT_PUBLIC_EXCHANGE_CONFIRMED === "true",
};

export function whatsappUrl(message: string): string | null {
  if (!business.whatsapp) return null;
  return `https://wa.me/${business.whatsapp.slice(1)}?text=${encodeURIComponent(message)}`;
}

export interface Branch {
  name: string;
  city: string;
  address: string;
  image: string;
  alt: string;
  hours: string | null;
  phone: string | null;
  whatsapp: string | null;
  directionsUrl: string;
  googleProfile: string;
  mapEmbed?: string;
  status: ContentStatus;
}

export const locations = visibleContent<Branch>([
  {
    name: "Township showroom",
    city: business.city,
    address,
    image: "/images/storefront.webp",
    alt: "The glass entrance to Extreme Mobiles in Lahore",
    hours: null,
    phone: business.phone,
    whatsapp: business.whatsapp,
    directionsUrl,
    googleProfile,
    status: "verified",
  },
]);

export interface TeamMember {
  name: string;
  role: string;
  portrait: string;
  bio: string;
  specializations: string[];
  experience?: string;
  status: ContentStatus;
}

export interface Founder extends TeamMember {
  journey: string;
  philosophy: string;
  vision: string;
  message?: string;
  goals?: string;
}

export interface Milestone {
  title: string;
  body: string;
  date?: string;
  status: ContentStatus;
}

export interface CustomerStory {
  name: string;
  device: string;
  experience: string;
  quote?: string;
  image?: string;
  video?: string;
  status: ContentStatus;
}

export interface BusinessReview {
  author: string;
  text: string;
  rating: number;
  sourceUrl: string;
  status: ContentStatus;
}

export interface SocialPost {
  format: "photo" | "reel";
  title: string;
  thumbnail: string;
  alt: string;
  permalink: string;
  status: ContentStatus;
}

// Populate with approved material. Identifiable people and quotations require approval even in a demo.
export const ownerPortrait = { src: "/images/owner-portrait.webp", alt: "Owner of Extreme Mobiles wearing a blue shirt" };
export const founder: Founder | undefined = visibleContent<Founder>([])[0];
export const team = visibleContent<TeamMember>([]);
export const customerStories = visibleContent<CustomerStory>([]);
export const reviews = visibleContent<BusinessReview>([]);
export const socialPosts = visibleContent<SocialPost>([]);
export const googleReviewSummary: {
  rating: number;
  count: number;
  checkedOn: string;
} | null = null;
export const milestones = visibleContent<Milestone>([
  {
    title: "The beginning",
    body: "Presentation placeholder. This entry is reserved for the founder’s account of how the showroom began.",
    status: "presentation",
  },
  {
    title: "The wholesale counter",
    body: "Presentation placeholder. The team can add a dated milestone and an original photograph from its trading history here.",
    status: "presentation",
  },
]);
