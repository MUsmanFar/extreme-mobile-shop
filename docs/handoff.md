# Extreme Mobiles chalane aur update karne ki guide

## Pehli dafa apne computer par chalayein

Node.js 26 aur Git install karein. GitHub se project clone karein aur woh folder kholen jahan `package.json` hai. Terminal mein:

```bash
npm ci
npm run dev
```

Browser mein [local showroom](http://localhost:3000) kholen. Windows PowerShell agar npm script rok de to `npm.cmd ci` aur `npm.cmd run dev` chalayein. Demo ke liye API key ya database ki zarurat nahi hai.

## Kis cheez ko kahan badalna hai

| Aap kya badalna chahte hain | File ya folder |
| --- | --- |
| Homepage ke sections ka order | `src/app/page.tsx` |
| Optics, Finish aur Display hero frames, CTA aur captions | `src/components/campaign.tsx` aur `public/studio/` |
| Owner ka portrait aur kahani | `public/images/owner-portrait.webp`, `ownerPortrait` in `src/data/business.ts`, aur `Story` in `src/components/stories.tsx` |
| iPhone Studio ki speed | `src/app/flagship.css` mein `.flagship .iphone-studio` ki scroll height. Zyada height se har view par zyada waqt milta hai. |
| Section ke colours, mobile cards aur owner layout | `src/app/showroom.css` |
| Section par enter hote waqt animation | `src/components/section-motion.tsx` |
| Phone ka naam, chip, storage, finishes aur specs | `src/data/iphone-models.json`, doosre devices ke liye `src/data/devices.ts` |
| Har phone ka detailed page | `src/components/device-edition.tsx` aur `src/app/mobiles/[slug]/page.tsx` |
| Finder, filters aur comparison | `src/components/catalogue.tsx` |
| Shop ka address, number, WhatsApp aur social links | `src/data/business.ts` aur `.env.example` |
| Asli aur website ke liye optimized photos | `source-assets/` aur `public/` |

`Find your perfect phone` homepage par poora demo catalogue dikhata hai. Search ya filter lagane par sirf matching devices rahenge. Owner ke portrait ka caption unka role batata hai. Agar naam ya unki apni kahani add karni ho, approved wording isi story component mein daalein.

## GitHub par share karna

Project ki branch `main` hai. Doosre computer par Git history aur updates ke saath project kholne ke liye:

```bash
git clone https://github.com/MUsmanFar/extreme-mobile-shop.git
cd extreme-mobile-shop
```

Aage ki updates branch mein commit karke pull request kholen. `.github/workflows/verify.yml` linting, type checks, production build aur local browser tests chalata hai. `.env.local`, installed packages, Vercel account settings aur build cache Git se excluded hain.

## Vercel preview aur live domain

1. Vercel mein **Add New → Project** se GitHub repository import karein. Framework **Next.js**, root **repository root**, Node **26.x**, install **npm ci**, build **npm run build**. Output directory ka default rakhein.
2. Client preview ke liye `NEXT_PUBLIC_SITE_MODE=presentation` aur `NEXT_PUBLIC_ALLOW_INDEXING=false` rakhein. Is mode mein sample catalogue dikhta hai. `NEXT_PUBLIC_SITE_URL` empty rakhein to preview par canonical aur sitemap URLs omit hote hain. Official HTTPS domain set karke redeploy karein.
3. Preview link par mobile menu, owner portrait, finder, comparison aur ek WhatsApp draft check karein. Draft ko bhejna visitor ke control mein hai.
4. Live domain ke liye Vercel **Settings → Domains** mein domain connect karein. Production environment mein `NEXT_PUBLIC_SITE_URL` ko poora HTTPS domain dein aur redeploy karein. Verified stock tayyar hone par `NEXT_PUBLIC_SITE_MODE=production` choose karein. Ye mode sample devices hata deta hai. Search indexing ke liye `NEXT_PUBLIC_ALLOW_INDEXING=true` set karein.
5. Phone ya WhatsApp override karna ho to `NEXT_PUBLIC_BUSINESS_PHONE` aur `NEXT_PUBLIC_BUSINESS_WHATSAPP` mein international number rakhein. Public variables browser ko nazar aate hain. Private keys kabhi in mein na daalein.

[Vercel ki Next.js guide](https://vercel.com/docs/frameworks/full-stack/nextjs) · [Vercel aur GitHub integration](https://vercel.com/docs/deployments/git/vercel-for-github)

## Local release check

```bash
npm run lint
npm run typecheck
npm run build
npm start
```

Doosre terminal mein `npm test` chalayein. Chrome ya Edge chahiye. Test result `qa/results.json` mein aur views `qa/screenshots/` mein milenge. Product photos ke sources aur publication notes [image register](iphone-images.md) mein hain.
