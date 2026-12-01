# Business information and editorial sources

Research date was 30 November 2026. The project brief identifies Extreme Mobiles as a Lahore retailer and wholesale trader. The supplied storefront, counter and stock photographs show the shop name, displayed phones and tablets, and wholesale signage.

## Public contact details

| Field | Value used in this concept | Evidence |
| --- | --- | --- |
| Telephone | +92 309 4125784 | The public profile description lists this as the contact number. [Extreme Mobiles Instagram](https://www.instagram.com/extreme_mobiles_official/) |
| WhatsApp | +92 321 2569171 | The page’s public description expressly identifies this number for WhatsApp. [Extreme Mobiles Facebook](https://www.facebook.com/xtmobiles/) |
| Customer address | Shop LGF-52, Ideal Center, Mochipura Stop, Township, Lahore, Pakistan | Both profiles identify Shop 52. Instagram gives the lower ground floor. [Instagram](https://www.instagram.com/extreme_mobiles_official/) · [Facebook](https://www.facebook.com/xtmobiles/) |
| Product and business categories | Smartphones, iPhone wholesale, tablets and boxed devices seen in the showroom | The Instagram description identifies iPhone wholesale. Client-provided IMG_4463 and IMG_4464 show the counter displays. These images document categories only. [Instagram](https://www.instagram.com/extreme_mobiles_official/) |
| Google profile | Supplied share link | The link returned a Google Search page. A current rating, count, individual reviews and business hours were unavailable in the accessible response. The UI can link directly to the profile. [Google Business Profile](https://share.google/ILHRIMNSeDqsAtoVW) |
| Existing website | Separate login service | Its publicly accessible page is titled “Return And Refund Section Login Form.” The concept does not authenticate or integrate with this service. [Existing website](https://extrememobilestrade.com.pk/login-form.php) |

These contact endpoints were verified against the business’s own public profile metadata. No calls, messages, test submissions or authenticated requests were made. The two profiles advertise different channels. The Facebook contact’s name does not establish a founder or employment role.

Directions use Google Maps’ standard directions URL with the confirmed shop name and address. The Google Business Profile link is kept separately so visitors can read current reviews on Google. Recheck both phone numbers and any location or policy changes with the owner before launch.

## Configuration and approvals

`src/data/business.ts` holds contact details, locations and typed editorial records. The phone override variables accept international numbers with a leading plus sign and no spaces. An explicitly empty or invalid override suppresses the corresponding link. Next.js embeds public environment variables at build time.

| Variable | Default | Effect |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_MODE` | `presentation` | Presentation records can appear with a visible concept label. Set `production` to show verified content only. Draft records are always excluded. |
| `NEXT_PUBLIC_BUSINESS_PHONE` | Instagram contact above | Sets the call destination. |
| `NEXT_PUBLIC_BUSINESS_WHATSAPP` | Facebook WhatsApp above | Sets the recipient for encoded WhatsApp drafts. |
| `NEXT_PUBLIC_EXCHANGE_CONFIRMED` | false | Set to `true` only after the owner confirms the exchange service and scope. |

Keep owner-supplied founder and team profiles, portrait permissions, dated milestones, customer stories and approved review excerpts in the corresponding collections. Add real entries with `status: "verified"` when cleared for publication. The owner portrait and role were supplied by the user. The owner’s name, personal account and founding role still require confirmation. Testimonial, review, social post and rating data begin empty. The sample milestone text contains writing prompts and carries presentation-only status. The branded physical photographs do not establish individual identities, satisfaction or transaction outcomes.

Before public release, obtain current store hours, precise commercial permissions for the supplied images and identifiable people, permission and attribution for social thumbnails, actual stock with unit-specific condition, storage, battery health, PTA status, pricing and availability, and owner-approved text on warranty, delivery, returns and exchange terms. A Google rating or excerpt requires a permitted, current source and appropriate attribution. Record any further branches individually once confirmed. The brief mentions an IMG_4460 sign photograph, but the supplied file set contains five photos and the logo. IMG_4463 and IMG_4464 include the authentic illuminated sign.

## Buying guides

Original guide copy is in `src/data/editorial.ts`. Each article carries links to primary sources for its technical claims. Storage calculations are illustrative. The articles describe checks a shopper can perform and make no claims about the shop’s inspection, grading or warranty policies.

- Device inspection, Activation Lock, repairs and practical tests. [Apple’s pre-owned iPhone guide](https://support.apple.com/en-us/104999)
- Battery capacity, service messages and settings by model. [Apple’s battery information](https://support.apple.com/en-us/106348)
- Local storage measurements and cloud storage. [Apple’s device storage guide](https://support.apple.com/en-la/108429) · [Apple’s iCloud explanation](https://support.apple.com/en-mide/102670)
- PTA device compliance, SMS verification and official portals. [Federal Board of Revenue](https://www.fbr.gov.pk/mobiledevicesregularizationdirbs/51149/131261) · [Pakistan Trade Information Portal](https://www.tipp.gov.pk/site/display/153)
