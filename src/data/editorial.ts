import { business } from "./business";

export interface BuyingGuide {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  readTime: string;
  image: string;
  imageAlt: string;
  sections: { heading: string; body: string }[];
  sources: { label: string; url: string }[];
  relatedSlug: string;
}

export const articles: BuyingGuide[] = [
  {
    slug: "inspect-a-preowned-iphone",
    title: "A closer look at a pre-owned iPhone",
    category: "Buying used",
    excerpt:
      "Five checks to make with the handset in your hands, from the first power-on to the last camera test.",
    readTime: "2 min read",
    image: "/images/phones.webp",
    imageAlt:
      "Boxed phones and individual handsets at the Extreme Mobiles counter",
    sections: [
      {
        heading: "Start with the exact handset",
        body: "Take the case off with the seller’s permission. Look along the edges in good light, check the camera glass and inspect the charging port. Read the model name and capacity in Settings under General, then About. Write them down alongside the asking price.",
      },
      {
        heading: "Make sure you can activate it",
        body: "Ask the seller to remove their Apple Account and erase the iPhone. The Hello screen starts setup. Continue far enough to check activation. If the phone requests the previous owner’s credentials, the seller needs to remove Activation Lock before you buy.",
      },
      {
        heading: "Look for the repair record",
        body: "On supported models and software, the About screen can show Parts and Service History. Read any messages with the seller and ask about the actual repair. Some models show fewer components than others.",
      },
      {
        heading: "Try what you use every day",
        body: "Focus the camera on something near, then on a shelf across the room. Record a short clip and play it back to hear the microphone and speaker. Test the buttons and charging cable, then open a page over Wi-Fi.",
      },
      {
        heading: "Agree on the details",
        body: "Check the battery-health information the device can report. Ask which accessories come with this unit and what return or service terms apply. Have the exact capacity, condition and agreed price recorded on your sales document.",
      },
    ],
    sources: [
      {
        label: "Apple’s pre-owned iPhone checklist",
        url: "https://support.apple.com/en-us/104999",
      },
    ],
    relatedSlug: "read-iphone-battery-health",
  },
  {
    slug: "check-pta-status",
    title: "Check a phone’s PTA status",
    category: "PTA essentials",
    excerpt:
      "Use the IMEI on the handset to check its status before you buy a phone for use in Pakistan.",
    readTime: "1 min read",
    image: "/images/tablets.webp",
    imageAlt: "Rows of handsets on display in the Township showroom",
    sections: [
      {
        heading: "Find the device identifiers",
        body: "At the counter, dial *#06# on the phone to display its IMEI numbers. A handset can have more than one. If a matching box is part of the purchase, compare its label with the numbers shown by the handset.",
      },
      {
        heading: "Check each IMEI",
        body: "Send one IMEI at a time by SMS to 8484, or open the official Device Verification System through the Federal Board of Revenue link below. Follow the instructions and read the result for each identifier. Keep the numbers private.",
      },
      {
        heading: "Resolve questions at the counter",
        body: "DIRBS records whether a device complies with requirements for operation on Pakistani mobile networks. If a response is unclear or an IMEI is blocked, ask the seller to clarify and check with PTA before paying. A handset’s condition, repair history and warranty are separate things to establish.",
      },
    ],
    sources: [
      {
        label: "FBR’s DIRBS overview and official verification link",
        url: "https://www.fbr.gov.pk/mobiledevicesregularizationdirbs/51149/131261",
      },
      {
        label:
          "Pakistan Trade Information Portal’s device verification procedure",
        url: "https://www.tipp.gov.pk/site/display/153",
      },
    ],
    relatedSlug: "inspect-a-preowned-iphone",
  },
  {
    slug: "choose-phone-storage",
    title: "How much storage do you need?",
    category: "Everyday decisions",
    excerpt:
      "Start with what is already on your phone. A few numbers can make the next capacity choice much easier.",
    readTime: "1 min read",
    image: "/images/phones.webp",
    imageAlt: "A selection of phones inside the showroom’s glass counter",
    sections: [
      {
        heading: "Measure a normal week",
        body: "Look at the used storage on your current device before clearing anything. On iPhone, open Settings, choose General and tap iPhone Storage. Note the total used and the largest items. A phone you just tidied for trade-in may understate what you normally keep.",
      },
      {
        heading: "Count what travels with you",
        body: "Think about a weekend away with limited connectivity. Which maps, albums, games and videos would you download? Write down their sizes from the apps you actually use. Photos you store in the cloud still need some device space when you keep local copies.",
      },
      {
        heading: "Leave room for what comes next",
        body: "For example, someone already using 105 GB would have little room for video, apps and software updates on a 128 GB phone. Compare the next capacity alongside the price difference. Someone who streams most media and uses far less storage may make a different choice.",
      },
    ],
    sources: [
      {
        label: "Apple’s guide to checking device storage",
        url: "https://support.apple.com/en-la/108429",
      },
      {
        label: "Apple’s guide to iCloud and device storage",
        url: "https://support.apple.com/en-mide/102670",
      },
    ],
    relatedSlug: "inspect-a-preowned-iphone",
  },
  {
    slug: "read-iphone-battery-health",
    title: "What battery health tells you",
    category: "Device condition",
    excerpt:
      "Read the battery screen on a pre-owned iPhone and decide which questions to ask next.",
    readTime: "1 min read",
    image: "/images/customers.webp",
    imageAlt: "Visitors examining devices at the showroom counter",
    sections: [
      {
        heading: "Read maximum capacity",
        body: "Maximum capacity estimates how much charge the battery can hold compared with when it was new. For example, a reading of 88% describes capacity. The hours of use you get also depend on signal strength, screen brightness and the apps you run.",
      },
      {
        heading: "Open the right screen",
        body: "On iPhone 11 through 14, open Settings, choose Battery and look for Battery Health & Charging. On an iPhone 15 or later running iOS 17.4 or newer, open Battery Health under Battery. Supported models also show the cycle count and service information.",
      },
      {
        heading: "Ask about the battery in this unit",
        body: "Read the messages below the percentage and ask when any replacement occurred. If health information is unavailable, leave it marked unknown on your comparison. Consider the possible cost of service alongside the handset’s price.",
      },
    ],
    sources: [
      {
        label: "Apple’s battery guidance by iPhone model",
        url: "https://support.apple.com/en-us/106348",
      },
      {
        label: "Apple’s inspection guide",
        url: "https://support.apple.com/en-us/104999",
      },
    ],
    relatedSlug: "inspect-a-preowned-iphone",
  },
];

export const faqs: { question: string; answer: string }[] = [
  {
    question: "How do I check today’s price and availability?",
    answer:
      "Open a device, choose the storage, colour and condition you want, then prepare an enquiry. The showroom can confirm the exact handset and current price before you visit.",
  },
  {
    question: "What does PTA-approved mean?",
    answer:
      "It usually refers to a handset whose IMEI is compliant for use on mobile networks in Pakistan. Check each IMEI through the official Device Verification System. The buying guide explains how.",
  },
  {
    question: "Can I enquire about multiple devices?",
    answer:
      "Yes. Use the wholesale enquiry and include your business name, city, the models you need and the quantity for each. Add any condition or storage requirements so the team can prepare a relevant reply.",
  },
  {
    question: "Where is the showroom?",
    answer: `You’ll find Extreme Mobiles at ${business.address}. The locations page has directions. Confirm opening hours before travelling.`,
  },
  {
    question: "Which terms apply to a particular handset?",
    answer:
      "Ask the showroom to confirm what comes with the device and any warranty, exchange or return terms in writing before you buy.",
  },
];
