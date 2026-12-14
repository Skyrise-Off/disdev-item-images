# Contributing

Thanks for helping. Small and focused changes are the easiest to accept.

- **Missing icon:** [request an icon](https://github.com/Skyrise-Off/disdev-item-images/issues/new?template=request-icon.yml).
- **Broken image or page:** [report a problem](https://github.com/Skyrise-Off/disdev-item-images/issues/new?template=report-problem.yml).
- **Question:** open a ticket on our [Discord](https://discord.gg/DrSNm7w7tP).

## Proposing an icon

1. **Format:** PNG, 256 x 256 px, transparent background, the object centred with a little margin. No text, no watermark, no real brand. Logos of fictional GTA V brands only on vehicle keys and on brand items, which go in the category of what the object is (a Burger Shot burger in `images/food/`, Redwood cigarettes in `images/tobacco/`).
2. **Full size (optional):** the original picture, same file name, in the `sources/` folder next to the icon.
3. **Name:** the file name is the item name, in `snake_case`, in English, without a script or studio prefix.
   - Name what the item is: `weed_baggy`, `power_drill`, `casing_9mm`.
   - Variants end with what changes: `tablet_yellow`, `watch_silver`.
   - Keys: `car_key_<brand>`, `motorcycle_key_<brand>`, `boat_key_<brand>`, `aircraft_key_<brand>`; keys without a logo get a descriptive name (`car_key_flip_chrome`).
4. **Category:** put it in the folder of what the item represents, never of the script that uses it:

   | Folder | What goes there |
   |---|---|
   | `images/keys/<car, motorcycle, boat, aircraft, generic>/` | Vehicle keys and generic keys |
   | `images/drugs/<weed, cocaine, meth, lab-supplies>/` | Drugs, from the seed to the baggy, and lab supplies |
   | `images/packaging/` | Baggies, wrap, tarps, boxes |
   | `images/tools/` | Tools, repair kits, jerry cans |
   | `images/electronics/` | Phones, radios, tablets, hacking devices |
   | `images/valuables/` | Cash, gold, jewels, watches, bank cards |
   | `images/food/` | Food, brand ones included (Burger Shot, Cluckin' Bell…) |
   | `images/drink/` | Drinks, brand ones included (eCola, Sprunk, Pißwasser…) |
   | `images/medical/` | Bandages, medkits, medicine |
   | `images/documents/` | ID cards, licenses, wallets |
   | `images/fishing/` | Fishing and hunting gear and what they bring in |
   | `images/mining/` | Mining gear, ores, metal bars and raw materials (wood, stone, scrap) |
   | `images/restraints/` | Handcuffs, zip ties, rope |
   | `images/tobacco/` | Cigarettes (brand packs included), lighters |
   | `images/ammo-forensics/` | Casings, evidence |

5. **Rights:** only send images you made or have the right to share. By contributing, you agree to release your images under [CC0 1.0](LICENSE) (public domain), like the rest of the project. Never real-world brands; fictional GTA V brand logos stay the property of Rockstar Games (see the trademark notice in the README).
6. **Previews (maintainers):** `node tools/previews.js` makes the large lightbox previews from the full-size pictures (needs `playwright-core` and Chrome). Without a preview the website shows the 256 px icon.
7. **Backlog (maintainers):** `docs/BACKLOG.md` lists the icons still to make; `node tools/check-backlog.mjs` checks it against `images/` (names already made, synonyms, duplicates).
8. **Build:** run `node tools/build.js` (Node 18 or later). It rebuilds the website pages and the README, then checks every link. It must end with `0 problem(s)`.

New icons are published in the next minor release (1.1.0, 1.2.0…), listed in the [changelog](CHANGELOG.md).

Everyone taking part follows our [code of conduct](CODE_OF_CONDUCT.md).
