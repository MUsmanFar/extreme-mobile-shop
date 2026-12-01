# Device data and media

The 33 catalogue entries demonstrate search, comparison and enquiry preferences. The first three feature models Apple announced in September 2026, ordered for presentation. No source confirms stock, a unit’s condition or registration, battery health, arrival dates, or prices. The sample enquiry options exercise the catalogue controls. The tablet example is the Wi-Fi configuration.

The iPhone catalogue covers all 30 models in the Apple identification guide between iPhone 12 and iPhone Duo. Air is grouped with the 17 generation, Duo with 18 and the third-generation SE with its contemporary 13 family. Each has its own detail route, manufacturer reference, camera crop, display crop, capacities and finishes. See [Apple image attribution](iphone-images.md). The three non-iPhone products use the existing original renders.

## Specifications

Hardware specifications describe the named model. Confirm the exact regional variant, capacity, finish and individual unit with the showroom. Video playback figures are manufacturer estimates under their test conditions. Samsung and Google capacities are typical values. No battery figure reports the health of an individual device.

| Sample model | Manufacturer reference |
| --- | --- |
| iPhone 18 Pro | [Apple specifications for the US eSIM model](https://www.apple.com/iphone-18-pro/specs/) |
| iPhone 18 Pro Max | [Apple specifications for the US eSIM model](https://www.apple.com/iphone-18-pro/specs/) |
| iPhone Duo | [Apple technical specifications](https://support.apple.com/en-us/148588) |
| iPhone 15 Pro | [Apple technical specifications](https://support.apple.com/en-us/111829) |
| Galaxy S24 | [Samsung launch specifications](https://news.samsung.com/us/enter-new-era-of-mobile-ai-samsung-galaxy-s24-series/) |
| iPhone 15 | [Apple technical specifications](https://support.apple.com/en-us/111831) |
| Pixel 8 | [Google hardware specifications](https://support.google.com/pixelphone/answer/7158570?hl=en) |
| iPad Air 11-inch (M2) | [Apple technical specifications](https://support.apple.com/en-us/119894) |
| iPhone 14 | [Apple technical specifications](https://support.apple.com/en-us/111850) |

## Image provenance

All handset plates, display artwork and detail renders under `public/devices` are original procedural illustrations made for this project. The script constructs rounded bodies, bonded glass, camera housings, circular lens elements and side buttons. A virtual studio shades these surfaces and renders them to transparent WebP. The illustrations are unbranded and represent the form of a device. The finish visible in a gallery is illustrative and does not establish which color the shop can supply. Product and manufacturer names identify the subjects of enquiries.

The iPhone 18 Pro studies use Apple's published body proportions, a full-width camera plateau, three lens positions and a separate rear glass panel. The Duo study models the wider open footprint, two layered shells, a central hinge and two rear cameras. All three feature original screen artwork. Apple's launch photography served as visual reference. [Pro launch and finishes](https://www.apple.com/newsroom/2026/09/apple-debuts-iphone-18-pro-and-iphone-18-pro-max/) · [Duo launch and finishes](https://www.apple.com/newsroom/2026/09/apple-unveils-iphone-duo/)

The paired plates are 840 × 680 pixels. Individual views of the two latest Pro models are 820 × 1100. The Duo uses 1100 × 820 for its open display and 820 × 960 for its closed rear view. Earlier phones use 640 × 840 and the tablet uses 830 × 840. The signature front and rear share a 730 × 1040 canvas and orientation for a scroll-driven turn. Its camera detail measures 930 × 800. All animations consume local image files.

## Rebuilding

The web project serves the generated files directly. To revise the illustrations, run the optional Python tooling from the project directory with Python 3, NumPy, Numba and Pillow installed.

```powershell
python scripts/prepare-devices.py
python scripts/prepare-devices.py signature
```

## Replacing the sample inventory

`src/data/devices.ts` centralizes model metadata, gallery text, product options, provenance and the sample flag. Use `catalogueForMode` and the same presentation flag for detail lookups wherever inventory becomes visible. Stock-backed entries should come from owner-confirmed records with stable slugs and dated price or availability information. A future adapter can map inventory SKUs to validated configurations so that only available combinations of storage, finish, condition and PTA status are offered.
