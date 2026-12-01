import iPhones from "./iphone-models.json";
import { presentationMode } from "./business";

/** Manufacturer specifications and example enquiry preferences. Stock is supplied separately. */
export const deviceCategories = ["iPhone", "Android", "Tablets"] as const;
export type DeviceCategory = (typeof deviceCategories)[number];

export interface Device {
  slug: string;
  name: string;
  brand: string;
  category: DeviceCategory;
  storage: string[];
  colors: { name: string; hex?: string }[];
  conditions: string[];
  pta: string[];
  specs: { display: string; camera: string; battery: string; chip: string };
  pricePKR: number | null;
  batteryHealth: string | null;
  availability: string;
  sample: boolean;
  image: string;
  gallery: { src: string; alt: string }[];
  family?: number;
  story?: string;
  rank: number;
  source: string;
}

type SampleInput = Pick<
  Device,
  | "slug"
  | "name"
  | "brand"
  | "category"
  | "storage"
  | "colors"
  | "conditions"
  | "pta"
  | "specs"
  | "source"
>;

const otherDevices: SampleInput[] = [
  {
    slug: "galaxy-s24",
    name: "Galaxy S24",
    brand: "Samsung",
    category: "Android",
    storage: ["128 GB", "256 GB"],
    colors: [
      { name: "Cobalt Violet", hex: "#6B687C" },
      { name: "Marble Gray", hex: "#C6C6C0" },
      { name: "Onyx Black", hex: "#404246" },
    ],
    conditions: ["Box-packed"],
    pta: ["PTA approved"],
    specs: {
      display: "6.2-inch AMOLED · up to 120 Hz",
      camera: "50 MP wide · 3× telephoto",
      battery: "4,000 mAh typical capacity",
      chip: "Varies by regional version",
    },
    source:
      "https://news.samsung.com/us/enter-new-era-of-mobile-ai-samsung-galaxy-s24-series/",
  },
  {
    slug: "pixel-8",
    name: "Pixel 8",
    brand: "Google",
    category: "Android",
    storage: ["128 GB", "256 GB"],
    colors: [
      { name: "Hazel", hex: "#9DA6A0" },
      { name: "Obsidian", hex: "#424242" },
      { name: "Rose", hex: "#DCC0B6" },
    ],
    conditions: ["Pre-owned"],
    pta: ["Non-PTA"],
    specs: {
      display: "6.2-inch OLED · up to 120 Hz",
      camera: "50 MP wide · 12 MP ultra wide",
      battery: "4,575 mAh typical capacity",
      chip: "Google Tensor G3",
    },
    source: "https://support.google.com/pixelphone/answer/7158570?hl=en",
  },
  {
    slug: "ipad-air-11-m2",
    name: "iPad Air 11-inch (M2)",
    brand: "Apple",
    category: "Tablets",
    storage: ["128 GB", "256 GB", "512 GB", "1 TB"],
    colors: [
      { name: "Blue", hex: "#A5BBC7" },
      { name: "Purple", hex: "#B6AAC4" },
      { name: "Space Gray", hex: "#74777B" },
    ],
    conditions: ["Box-packed"],
    pta: ["Wi-Fi only"],
    specs: {
      display: "11-inch class Liquid Retina LCD",
      camera: "12 MP wide",
      battery: "28.93 Wh rated energy",
      chip: "Apple M2",
    },
    source: "https://support.apple.com/en-us/119894",
  },
];

const featured = ["iphone-18-pro", "iphone-18-pro-max", "iphone-duo"];
const indexedPhones = [...iPhones].sort((a, b) => {
  const order = (slug: string) =>
    featured.includes(slug) ? featured.indexOf(slug) : featured.length;
  return order(a.slug) - order(b.slug) || b.family - a.family;
});
const phones = indexedPhones.map((model) => ({
  ...model,
  colors: model.finishes.map((name) => ({ name })),
  brand: "Apple",
  category: "iPhone" as const,
  conditions: model.family >= 17 ? ["Box-packed"] : ["Pre-owned", "Box-packed"],
  pta: ["PTA approved", "Non-PTA"],
}));

export const devices: Device[] = [...phones, ...otherDevices].map(
  (entry, index) => {
    const isPhone = entry.category === "iPhone";
    const base = isPhone ? "/lineup/" + entry.slug : "/devices/" + entry.slug;
    const image = base + (isPhone ? ".webp" : "-pair.webp");
    const gallery = [
      {
        src: image,
        alt:
          entry.name +
          (isPhone
            ? " in its available finishes"
            : " front and rear illustration"),
      },
      {
        src: base + (isPhone ? "-camera.webp" : "-back.webp"),
        alt: entry.name + " rear camera detail",
      },
      {
        src: base + (isPhone ? "-display.webp" : "-front.webp"),
        alt: entry.name + " display detail",
      },
    ];
    return {
      ...entry,
      rank: index + 1,
      sample: true,
      pricePKR: null,
      batteryHealth: null,
      availability: "Ask the showroom",
      image,
      gallery,
    };
  },
);

export function catalogueForMode(presentation = presentationMode): Device[] {
  return devices.filter((device) => presentation || !device.sample);
}

export function getDevice(
  slug: string,
  presentation = presentationMode,
): Device | undefined {
  return catalogueForMode(presentation).find((device) => device.slug === slug);
}

export const signatureDevice = {
  front: "/devices/signature-front.webp",
  back: "/devices/signature-back.webp",
  detail: "/devices/signature-detail.webp",
  alt: "Original illustrative smartphone design study",
};
