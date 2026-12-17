# Contributing

Thanks for helping. Small and focused changes are the easiest to accept.

- **Missing icon:** [request an icon](https://github.com/Skyrise-Off/disdev-item-images/issues/new?template=request-icon.yml).
- **Broken image or page:** [report a problem](https://github.com/Skyrise-Off/disdev-item-images/issues/new?template=report-problem.yml).
- **Question:** open a ticket on our [Discord](https://discord.gg/DrSNm7w7tP).

## Proposing an icon

1. **Format:** PNG, 256 x 256 px, fully transparent background (no white or grey backdrop left around the object, even faint), the object centred with a little margin. No text, no watermark, no real brand. Logos of fictional GTA V brands only on vehicle keys and on brand items, which go in the category of what the object is (a Burger Shot burger in `images/food/`, Redwood cigarettes in `images/tobacco/`).
2. **Full size (optional):** the original picture, same file name, in the `sources/` folder next to the icon.
3. **Name:** the file name is the item name, in `snake_case`, in English, without a script or studio prefix.
   - Name what the item is: `weed_baggy`, `power_drill`, `casing_9mm`.
   - Variants end with what changes: `tablet_yellow`, `watch_silver`.
   - Keys: `car_key_<brand>`, `motorcycle_key_<brand>`, `boat_key_<brand>`, `aircraft_key_<brand>`; keys without a logo get a descriptive name (`car_key_flip_chrome`).
4. **Category:** put it in the folder of what the item represents, never of the script that uses it:

   Worn items always go in `images/clothing/`, whatever job uses them (a gas mask, a welding mask, body armour). Three exceptions keep their own category: jewelry and watches (`valuables/`, they are loot), worn electronics (`electronics/`: headphones, night vision goggles) and medical items (`medical/`: surgical mask, neck brace, medical gloves). A bag that is carried and not worn (briefcase, duffel bag) goes in `packaging/`.

   Rules for the tool-like folders, so the same object always goes to the same place: an item fitted to a vehicle (license plate, tow strap, jerry can) goes in `vehicle-parts/`; police-specific equipment (handcuffs, police badge, police tape, evidence bags, wheel clamp, breathalyzer, radar gun, evidence kits) goes in `police/`, even when it looks like another category (a wheel clamp is a vehicle item, a police badge is a document); generic items that everyone uses stay where they are (zip ties, rope, bullet casings, a megaphone, a rugged tablet); a tool for forcing, cutting through or securing a lock or door (crowbar, bolt cutters, cutting torch, slim jim, padlock, chain) goes in `burglary/`; a tool for the yard or for cutting wood (chainsaw, axe, bucket, hose) goes in `garden/`; a tool of a building or repair trade, including paint, goes in `construction/`; an item found in every home (light bulb, batteries, duct tape, frying pan, fire extinguisher) goes in `household/`; gear for camping or walking (lantern, compass, flare, rope) goes in `outdoor/`.

   | Folder | What goes there |
   |---|---|
   | `images/keys/<car, motorcycle, boat, aircraft, generic>/` | Vehicle keys and generic keys |
   | `images/drugs/<weed, cocaine, meth, lab-supplies>/` | Drugs, from the seed to the baggy, and lab supplies |
   | `images/packaging/` | Baggies, wrap, tarps, boxes |
   | `images/vehicle-parts/` | Engine, brake, wheel and body parts, fluids, filters, jacks, jumper cables, repair kits, jerry cans |
   | `images/construction/` | Hand and power tools, toolboxes, nails, ladders, paint, soldering, electrical wire |
   | `images/garden/` | Garden and farming tools, seeds, hose, bucket, chainsaw, axe |
   | `images/outdoor/` | Camping and hiking gear: tent, sleeping bag, stove, lantern, compass, flare, rope, umbrella |
   | `images/sport/` | Sports and leisure gear, fireworks |
   | `images/household/` | Cleaning and household items: mop, sponge, spray bottle, fire extinguisher, light bulb, batteries, tape, frying pan |
   | `images/police/` | Police-specific equipment: handcuffs, police badge, police tape, evidence bags, wheel clamp, breathalyzer, radar gun |
   | `images/burglary/` | Lockpicks, bolt cutters, crowbars, torches, breaching charges, padlocks and chains |
   | `images/electronics/` | Phones, radios, tablets, hacking devices |
   | `images/valuables/` | Cash, gold, jewels, watches, bank cards |
   | `images/food/` | Food, brand ones included (Burger Shot, Cluckin' Bell…) |
   | `images/drink/` | Drinks, brand ones included (eCola, Sprunk, Pißwasser…) |
   | `images/medical/` | Bandages, medkits, medicine |
   | `images/documents/` | ID cards, licenses, wallets |
| `images/clothing/` | Everything worn on the body: clothes, hats and helmets, masks, gloves, glasses, vests and body armour, backpacks, diving gear, parachute, harness |
   | `images/fishing/` | Fishing and hunting gear and what they bring in |
   | `images/mining/` | Mining gear, ores, metal bars and raw materials (wood, stone, scrap, cloth, rubber, glass) |
   | `images/restraints/` | Handcuffs, zip ties, rope |
   | `images/tobacco/` | Cigarettes (brand packs included), lighters |
   | `images/ammo-forensics/` | Ammo, casings, evidence, crime scene tape |

5. **Rights:** only send images you made or have the right to share. By contributing, you agree to release your images under [CC0 1.0](LICENSE) (public domain), like the rest of the project. Never real-world brands; fictional GTA V brand logos stay the property of Rockstar Games (see the trademark notice in the README).
6. **Previews (maintainers):** `node tools/previews.js` makes the large lightbox previews from the full-size pictures (needs `playwright-core` and Chrome). Without a preview the website shows the 256 px icon.
7. **Backlog (maintainers):** `docs/BACKLOG.md` lists the icons still to make; `node tools/check-backlog.mjs` checks it against `images/` (names already made, synonyms, duplicates).
8. **Build:** run `node tools/build.js` (Node 18 or later). It rebuilds the website pages and the README, then checks every link, every translation and the background of every image (`tools/check-transparency.js`: transparent corners and border, no light backdrop left around the object). It must end with `0 problem(s)`. An image with a background is removed, not retouched, and goes back to `docs/BACKLOG.md` to be made again.

New icons are published in the next minor release (1.1.0, 1.2.0…), listed in the [changelog](CHANGELOG.md).

Everyone taking part follows our [code of conduct](CODE_OF_CONDUCT.md).
