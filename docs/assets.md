# Showroom photography and attribution

The project owner supplied photographs of the Extreme Mobiles showroom and the transparent Extreme Mobiles logo for this local presentation. The photo credit is **Extreme Mobiles, supplied project materials**. Personal identities, an association with a manufacturer, publication rights beyond the supplied brief, and the availability of any individual pictured device have not been inferred. Confirm publication permission with the owner before a public launch.

The five images below and the logo comprise the complete supplied set. The separate illuminated-branding photograph named IMG_4460 in the brief was absent. A detail from IMG_4464 provides a photograph of the actual illuminated sign.

## Original files and photograph preparation

The byte-identical files are archived in `source-assets/` outside the public directory. The script corrects EXIF orientation before cropping. All five supplied originals have upright orientation. Pixel rectangles are expressed as left, top, right, bottom with exclusive right and bottom edges.

| Web asset | Source | Original pixels | Crop rectangle | Largest WebP pixels | Size |
| --- | --- | --- | --- | --- | --- |
| storefront | IMG_4459.JPG | 1170 × 1255 | 0, 200, 1170, 1077 | 1170 × 877 | 121 KiB |
| customers | IMG_4461.JPG | 1170 × 1543 | 0, 0, 1170, 1537 | 1170 × 1537 | 111 KiB |
| showroom | IMG_4462.JPG | 2532 × 1170 | 226, 0, 2306, 1170 | 2080 × 1170 | 149 KiB |
| phones | IMG_4463.PNG | 1170 × 2532 | 0, 486, 1170, 2046 | 1170 × 1560 | 99 KiB |
| tablets | IMG_4464.PNG | 1170 × 2532 | 0, 486, 1170, 2046 | 1170 × 1560 | 119 KiB |
| signage | IMG_4464.PNG | 1170 × 2532 | 0, 619, 1020, 1152 | 1020 × 533 | 36 KiB |
| phone-detail | IMG_4463.PNG | 1170 × 2532 | 90, 1584, 1125, 2004 | 1035 × 420 | 32 KiB |
| boxed-phones | IMG_4463.PNG | 1170 × 2532 | 0, 1150, 1170, 1526 | 1170 × 376 | 26 KiB |
| tablet-detail | IMG_4464.PNG | 1170 × 2532 | 0, 1496, 1170, 1884 | 1170 × 388 | 33 KiB |
| logo | extreme-logo.PNG | 2152 × 731 | Full transparent canvas | 1024 × 348 | 83 KiB |

Global brightness increases by 2% on the customer portrait and 2.5% on the storefront and phone counter. A 1.5% contrast increase is applied to the storefront and wide showroom photographs. All architecture, people, signage and products remain photographic. The glass entrance has reflections and people behind it, so a progressive photographic reveal is a credible way to move from this exterior to the actual interior.

## Responsive delivery

Photographs are available at 480 and 800 pixels wide plus their largest resolution. The wide interior has additional 1170 and 1600 pixel variants. The logo is available at 192, 384, 640 and 1024 pixels. Largest renditions have unsuffixed names, such as `/images/storefront.webp`. Other renditions include the width, such as `/images/storefront-480.webp`.

`src/data/photos.ts` provides intrinsic dimensions, alternative text, suggested focal positions, a responsive source set and tiny inline WebP placeholders. The generated images exclude source metadata. Sizes above are rounded.

## Rebuild

Use Python 3.10 or later and Pillow with WebP support. Pillow 13.0.0 was used for the included renditions. From the project root run:

```powershell
python -m pip install Pillow==13.0.0
python scripts/prepare-assets.py
```

The script reads from the archive when present. For an initial import it copies matching supplied files from the workspace root. If both copies exist, it checks byte equality. The final output lists the original SHA-256 digests and output dimensions. Image regeneration is optional for ordinary app development and deployment.

## Interface assets

DM Sans and Barlow Condensed are self-hosted from their Fontsource packages. Their SIL Open Font License notices ship in [the public license directory](../public/licenses). Interface icons come from the ISC-licensed Lucide React package. The smartphone illustration process and manufacturer references are in [the device asset notes](devices.md).

The hero campaign contains three original generated images. [Optics](../source-assets/optical-studio.png), [Finish](../source-assets/finish-studio.png) and [Display](../source-assets/display-studio.png) have 600, 1000 and master-size WebP renditions in `public/studio`. Optics receives initial load priority. The [glass X study](../source-assets/studio-x.png) is archived from an earlier design. Model-specific product photographs are credited in the [iPhone image register](iphone-images.md).

The user supplied the [owner portrait](../source-assets/owner-portrait.png) and identified its subject as the owner. The site uses a 278 × 557 WebP rendition. A CSS portrait crop preserves the face and shirt. Both the homepage and About page show the same role caption.
