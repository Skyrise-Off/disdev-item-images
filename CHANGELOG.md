# Changelog

All notable changes to this project are listed here.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses [Semantic Versioning](https://semver.org/):
new icons make a minor release (1.1.0, 1.2.0…), fixes to existing icons or to the website a patch release (1.0.1…), a change that moves image files (new folder) a major release (2.0.0…).

## [Unreleased]

## [3.1.0] - 2026-12-17

### Moved icons

The Tools category mixed too many trades, so it is split in seven categories, each a real folder in `images/`. **All 109 icons of `images/tools/` move, with their full-size pictures in `sources/`** (the `images/tools/` folder is gone; `lockpick_set` has no full-size picture). File names do not change and the download links (`releases/latest/download/<item>.png`, `<item>_full.png`) keep working. Links to `images/tools/<item>.png` in the repository must use the new path:

  - `images/tools/<item>.png` to `images/vehicle-parts/<item>.png` (Vehicle parts, 38): `advancedrepairkit`, `air_filter`, `alternator`, `body_repair_kit`, `brake_disc`, `brake_fluid`, `brake_pads`, `car_battery`, `car_jack`, `coolant`, `diagnostic_scanner`, `engine_block`, `engine_oil`, `exhaust_pipe`, `headlight_bulb`, `jerry_can`, `jumper_cables`, `license_plate`, `lug_wrench`, `neon_kit`, `nitrous_bottle`, `oil_filter`, `piston`, `radiator`, `repairkit`, `spare_tire`, `spark_plug`, `spray_gun`, `steering_wheel`, `suspension_kit`, `tire`, `tirerepairkit`, `tow_strap`, `transmission`, `tuning_chip`, `turbocharger`, `wheel_rim`, `window_tint`;
  - `images/tools/<item>.png` to `images/construction/<item>.png` (Construction and DIY, 25): `angle_grinder`, `electrical_wire`, `gas_bottle`, `hammer`, `ladder`, `multimeter`, `nails_box`, `paint_bucket`, `paint_roller`, `pliers`, `power_drill`, `sandpaper`, `saw`, `screwdriver_set`, `sledgehammer`, `socket_set`, `soldering_iron`, `spray_can`, `tape_measure`, `toolbox`, `tools_crate`, `traffic_cone`, `utility_knife`, `wire_cutters`, `wrench`;
  - `images/tools/<item>.png` to `images/garden/<item>.png` (Garden and farming, 10): `axe`, `bucket`, `chainsaw`, `garden_shears`, `hoe`, `hose`, `pitchfork`, `rake`, `seed_packet`, `watering_can`;
  - `images/tools/<item>.png` to `images/outdoor/<item>.png` (Outdoor and camping, 11): `camping_stove`, `canteen`, `compass`, `flare`, `flashlight`, `headlamp`, `lantern`, `rope_coil`, `sleeping_bag`, `tent`, `umbrella`;
  - `images/tools/<item>.png` to `images/sport/<item>.png` (Sport and leisure, 6): `dumbbell`, `firework_rocket`, `golf_ball`, `golf_club`, `skateboard`, `soccer_ball`;
  - `images/tools/<item>.png` to `images/household/<item>.png` (Cleaning and household, 9): `batteries`, `cleaningkit`, `duct_tape`, `fire_extinguisher`, `frying_pan`, `light_bulb`, `mop`, `sponge`, `spray_bottle`;
  - `images/tools/<item>.png` to `images/burglary/<item>.png` (Burglary and breaching, 9): `bolt_cutters`, `breaching_charge`, `chain`, `crowbar`, `cutting_torch`, `glass_cutter`, `lockpick_set`, `padlock`, `slim_jim`.

How to update a direct link: keep the file name, replace `images/tools/` by the folder above. The old website address `/tools/` forwards to the right new category (the item stays in the address after `#`).

### Police

Police-specific equipment goes to a new `images/police/` category (6 icons, in Crime and police), whatever its old folder, with the full-size pictures:

  - `images/tools/wheel_clamp.png` to `images/police/wheel_clamp.png`;
  - `images/ammo-forensics/<item>.png` to `images/police/<item>.png`: `police_tape`, `evidence_bag_casing`, `evidence_bag_empty`;
  - `images/restraints/handcuffs.png` to `images/police/handcuffs.png`;
  - `images/documents/police_badge.png` to `images/police/police_badge.png`.

Generic items that everyone uses stay where they are (zip ties, rope, bullet casings, ammunition, megaphone, rugged tablet).

### Changed

- Categories on the website, in 14 languages: Vehicle parts (4 sub-groups: engine and fluids, wheels and brakes, body and lights, repair and recovery), Construction and DIY (hand tools, power tools and welding, paint and site work), Garden and farming, Outdoor and camping, Sport and leisure, Cleaning and household, Burglary and breaching. They sit in the home groups: Everyday (household, outdoor, sport), Jobs and tools (vehicle parts, construction, garden) and Crime and police (burglary).
- `CONTRIBUTING.md`: the category table lists the eight folders (seven new ones and Police), with the rule "police-specific equipment goes to Police"; with the rule for objects that fit two of them (fitted to a vehicle: vehicle parts; forcing or securing a lock or door: burglary; yard and wood cutting: garden; building or repair trade, paint included: construction; found in every home: household; camping and walking gear: outdoor).
- `docs/BACKLOG.md`: the category column of the 18 GTA brand rows that were in Tools follows the new folders.

## [3.0.0] - 2026-12-17

### Changed

- **Icons moved to the category of what they are (file paths change, hence the major version).** 17 icons and their full-size pictures:
  - to Clothing: `balaclava`, `gloves`, `backpack` (from Packaging), `armor_vest`, `gas_mask`, `welding_mask`, `diving_gear`, `parachute`, `harness` (from Tools), `sunglasses` (from Money and valuables);
  - to Fishing and hunting: `hunting_knife` (from Tools);
  - to Ammo and forensics: `police_tape` (from Restraints);
  - to Tools: `sleeping_bag`, `umbrella` (from Packaging);
  - to Mining and raw materials: `cloth`, `rubber`, `glass_pane` (from Packaging).

  File names and download links (`releases/latest/download/<item>.png`) do not change; links to `images/<category>/<item>.png` in the repository do.
- Clothing is split in sub-groups (Clothes and accessories, Protective gear, Diving, parachute and climbing); Mining gets a "Crafting materials" sub-group; the "Clothes and gear" sub-group of Packaging is gone.
- `CONTRIBUTING.md`: the Clothing folder is in the category table, with the rule for worn items (always Clothing, except jewelry and watches, worn electronics and medical items).
- `docs/BACKLOG.md`: rows of worn items and raw materials follow the same rule (`safety_goggles`, `earmuffs` to Clothing; `fabric_roll`, `wool`, `leather`, `cotton` to Mining), and the Clothing rows use the new sub-groups.

### Added

- `tools/check-transparency.js`, run by `node tools/build.js`: every icon and full-size picture must have transparent corners and border and no light backdrop left around the object. It reads PNG files without any dependency (`tools/lib/png.js`).
- 19 icons, each with its full-size picture:
  - Tools: `canteen` (made again with a transparent background), `camping_stove`, `firework_rocket`, `dumbbell`, `skateboard`, `soccer_ball`, `golf_club`, `golf_ball`;
  - Clothing: `safety_goggles`, `earmuffs`;
  - Medical: `morphine`, `ems_bag`, `wheelchair`, `arm_sling`, `arm_cast`, `suture_kit`, `scalpel`, `tweezers`, `medical_gloves`.

### Removed

- The first `canteen` and its full-size picture: it kept a white background. It was made again with a transparent background (see Added).

## [2.8.0] - 2026-12-15

### Added

- 21 icons for the workshop, cleaning, garden and camping (Tools), each with its full-size picture: `bucket`, `sledgehammer`, `ladder`, `mop`, `sponge`, `spray_bottle`, `soldering_iron`, `multimeter`, `electrical_wire`, `batteries`, `light_bulb`, `nails_box`, `watering_can`, `pitchfork`, `rake`, `hoe`, `garden_shears`, `seed_packet`, `flare`, `headlamp`, `canteen`.
- French README (`README.fr.md`), generated with the English one by `node tools/build.js`.
- README: direct link to any icon (`releases/latest/download/<item>.png`).

### Fixed

- Translations: the Clothing description lists the hard hat and the safety vest in every language (it only said "Bandana"); the search field and the theme credit in the sidebar are translated (they were English in every language); the sidebar menu shows the category names and links to the pages of the visitor's language (it showed English names and led to the English pages).

### Changed

- `tools/check-i18n.js` runs with `node tools/build.js` and fails on a missing text, a category, sub-group or filter label without translation, a text left in English, a missing page or a README.fr.md paragraph left in English.
- Build tools: `tools/lib/pages.js` split into short functions (same pages, byte for byte), `tools/lib/readme.js` holds the texts of each language in one table.

### Removed

- `tools/names.json`: an unused list of old file names, read by no tool.

## [2.7.0] - 2026-12-14

### Added

- 33 icons for vehicles and workshops, each with its full-size picture (Tools): `advancedrepairkit`, `tirerepairkit`, `turbocharger`, `engine_block`, `wheel_rim`, `suspension_kit`, `transmission`, `headlight_bulb`, `neon_kit`, `window_tint`, `license_plate`, `radiator`, `alternator`, `piston`, `air_filter`, `exhaust_pipe`, `steering_wheel`, `lug_wrench`, `diagnostic_scanner`, `tuning_chip`, `coolant`, `brake_fluid`, `spray_gun`, `body_repair_kit`, `tow_strap`, `wheel_clamp`, `gas_bottle`, `sandpaper`, `slim_jim`, `duct_tape`, `glass_cutter`, `utility_knife`, `chainsaw`.

### Fixed

- Redrawn to match the GTA V logos: `stronzo_beer` (blue lettering, silver laurel, Foschia Rossa), `benedict_beer` (green bell, green script), `cluckinbell_fries` (bell with flame comb, no rooster face) and `up_n_atom_fries` (yellow swoosh over the red script).

### Changed

- Website home: the categories are grouped in three sections, **Everyday**, **Jobs and tools** and **Crime and police**, in a logical order (the menu follows it). Image folders and file paths do not change.
- New category **Clothing** (in Everyday) with the `bandana`, which was not shown on the website before. The folder `images/clothing/` is unchanged. Balaclava, gloves, sleeping bag and umbrella stay in Packaging (sub-group "Clothes and gear").
- Category cards show 3 icons of their category side by side instead of a scene or a single icon, with the same height everywhere. The big category scenes are removed; the banner stays.
- Big categories (tools, electronics, money and valuables, food, drinks, medical, documents, fishing and hunting, mining, packaging, ammo and forensics) are split into sub-groups, with filter buttons above the icons. Icons are listed by sub-group.
- Category descriptions are generated from these sub-groups, so they match the real content (gems, heavy tools, medical items and the icons added in 2.2.0 to 2.5.0 now appear). The README lists the groups.
- Fixed: the three icons of a category card now fit inside the card with equal margins; the Clothing card and menu entry get their shirt icon; "1 item" is singular in every language.
- Fixed: scripts, styles and the icon sprite carry the deploy time in their address, so browsers load the new files after each publication instead of an old cached copy (the sub-group filter looked empty for visitors who had the previous script cached).
- `DD_COMMITTED_ONLY=1 node tools/build.js` builds the site from the committed icons only.
- `tools/lib/groups.js` holds the groups and sub-groups; an icon that is not listed there appears under "Other" and the build prints a warning.

## [2.6.0] - 2026-12-14

### Added

- 31 icons, each with its full-size picture:
- Tools (7): `engine_oil`, `oil_filter`, `brake_disc`, `jumper_cables`, `car_jack`, `socket_set`, `frying_pan`.
- Medical (4): `saline_bag`, `neck_brace`, `oxygen_tank`, `medical_scissors`.
- Food (5): `salad`, `orange`, `tomato`, `potato`, `carrot`.
- Drink (2): `milkshake`, `cocktail`.
- Clothing (2): `hard_hat`, `safety_vest`.
- Restraints (1): `police_tape`.
- GTA V brand drinks (7): `patriot_beer`, `benedict_beer`, `dusche_gold_beer`, `stronzo_beer`, `jakeys_lager`, `barracho_beer`, `am_beer`.
- GTA V brand food (3): `wigwam_burger`, `cluckinbell_fries`, `up_n_atom_fries`.

## [2.5.0] - 2026-12-14

### Added

- 23 icons, each with its full-size picture:
- Tools (11): `tools_crate`, `tent`, `rope_coil`, `chain`, `hose`, `paint_roller`, `paint_bucket`, `saw`, `wire_cutters`, `tape_measure`, `welding_mask`.
- Packaging (3): `clothes_box`, `car_parts_box`, `sleeping_bag`.
- Electronics (2): `electronic_kit`, `electronics_box`.
- Medical (2): `pill_blister`, `bandaid_box`.
- Drink (1): `spirits_crate`.
- Documents (1): `shipping_manifest`.
- Valuables (1): `watch_crate`.
- Clothing (1): `bandana`.
- Food (1): `apple_pie`.

## [2.4.0] - 2026-12-14

### Added

- 20 icons, each with its full-size picture:
- Fishing and hunting (6): `fishing_lure`, `tackle_box`, `crab`, `lobster`, `feathers`, `deer_antlers`.
- Medical (4): `thermometer`, `inhaler`, `eye_drops`, `splint`.
- Food (3): `baguette`, `cheese`, `egg_carton`.
- Documents (2): `binder`, `map`.
- Mining (2): `aluminum_bar`, `diamond_raw`.
- Drink (2): `lemonade`, `tea`.
- Tools (1): `compass`.

## [2.3.0] - 2026-12-14

### Added

- 20 icons, each with its full-size picture:
- Tools (4): `tire`, `gas_mask`, `pliers`, `axe`.
- Electronics (2): `night_vision_goggles`, `headphones`.
- Medical (3): `surgical_mask`, `stretcher`, `ice_pack`.
- Packaging (1): `cardboard_box`.
- Mining (2): `silver_bar`, `steel_bar`.
- Money and valuables (4): `emerald`, `ruby`, `sapphire`, `watch_box`.
- Food (2): `toasted_sandwich`, `energy_bar`.
- Drink (1): `grape_juice`.
- Tobacco (1): `cigarette_carton`.

## [2.2.0] - 2026-12-14

### Added

- 20 icons, each with its full-size picture:
- Tools (11): `diving_gear`, `cleaningkit`, `harness`, `breaching_charge`, `cutting_torch`, `angle_grinder`, `bolt_cutters`, `fire_extinguisher`, `traffic_cone`, `padlock`, `lantern`.
- Electronics (2): `keycard`, `megaphone`.
- Money and valuables (1): `markedbills`.
- Medical (2): `walking_cane`, `stethoscope`.
- Documents (2): `clipboard`, `police_badge`.
- Packaging (2): `umbrella`, `briefcase`.

## [2.1.0] - 2026-12-14

### Added

- 19 icons, each with its full-size picture:
- Tools (5): `hunting_knife`, `toolbox`, `spark_plug`, `brake_pads`, `nitrous_bottle`.
- Electronics (3): `microphone`, `radio_scanner`, `usb_stick`.
- Documents (4): `lottery_ticket`, `passport`, `sticky_note`, `weapon_license`.
- Packaging (4): `glass_pane`, `rubber`, `gloves`, `balaclava`.
- Fishing and hunting (1): `animal_pelt`.
- Food (1): `raw_meat`.
- Money and valuables (1): `sunglasses`.

## [2.0.0] - 2026-12-14

### Changed (breaking: image paths)

- Two categories are split in four, so each list is shorter and easier to browse:
  - `food-drink` becomes `food` (18 icons) and `drink` (19 icons).
  - `fishing-mining` becomes `fishing` (fishing and hunting, 4 icons) and `mining` (mining and raw materials, 13 icons). `shovel` goes to `mining` (a digging tool used for mining and gold panning); `wood_log`, `wood_plank` and `scrap_metal` go to `mining` too, as raw materials.
- **If you link images by their folder** (`images/food-drink/…`, `images/fishing-mining/…`, on the website or on raw GitHub), update the folder in your links. File names do not change, and the release downloads (`releases/latest/download/<item>.png`, the zips) keep working as before.
- The old website pages (`/food-drink/`, `/fishing-mining/`, in every language) now forward to the new category of the item in the address (`/food-drink/#milk` opens `/drink/#milk`).

### Added

- 16 icons, each with its full-size picture:
- Drink (2): `whiskey_bottle`, `orange_juice`.
- Medical (4): `epinephrine_pen`, `blood_bag`, `crutch`, `defibrillator`.
- Fishing (2): `fishing_net`, `fishing_bait`.
- Mining (2): `gold_pan`, `wood_plank`.
- Electronics (1): `camera`.
- Documents (1): `notebook`.
- Packaging (1): `cloth`.
- Ammo and forensics (1): `smg_ammo`.

## [1.5.0] - 2026-12-14

### Added

- 13 icons, each with its full-size picture:
- Tools (3): `car_battery`, `spare_tire`, `spray_can`.
- Fishing and mining (4): `scrap_metal`, `wood_log`, `copper_bar`, `iron_bar`.
- Electronics (2): `laptop`, `gps_device`.
- Packaging (2): `backpack`, `plastic_sheet`.
- Medical (1): `tourniquet`.
- Drugs, weed (1): `rolling_paper`.

## [1.4.0] - 2026-12-14

### Added

- 14 icons, each with its full-size picture:
- Food and drink (8): `apple`, `banana`, `bread`, `hot_dog`, `steak`, `milk`, `beer_bottle`, `wine_bottle`.
- Fishing and mining (5): `copper_ore`, `iron_ore`, `gold_nugget`, `coal`, `shovel`.
- Medical (1): `gauze`.

## [1.3.0] - 2026-12-14

### Added

- 17 everyday icons, each with its full-size picture, named after the default items of ox_inventory, ESX and QBCore where one exists:
- Tools (7): `armor_vest`, `crowbar`, `flashlight`, `hammer`, `wrench`, `screwdriver_set`, `parachute`.
- Medical (3): `first_aid_kit`, `syringe`, `pill_bottle`.
- Electronics (1): `binoculars`.
- Packaging (1): `paper_bag`.
- Valuables (2): `gold_chain`, `casino_chips`.
- Ammo and forensics (2): `pistol_ammo`, `evidence_bag_empty`.
- Drugs, weed (1): `joint`.

## [1.2.0] - 2026-12-13

### Changed

- **New license: CC0 1.0 Universal (public domain).** The images, the website and the tools of this repository move from CC BY 4.0 to CC0 1.0: use, edit and share them, in free or paid servers and scripts, with no credit required (a credit is still welcome). Icons downloaded from earlier releases may also be used under CC0.
- Trademark notice in the README, the website footer (14 languages) and the release notes: CC0 covers only our own work; the fictional GTA V brand names and logos on some icons belong to Rockstar Games and Take-Two Interactive, are not covered by CC0, and using them is the user's responsibility.
- CONTRIBUTING and the pull request template: contributors agree to release their images under CC0 1.0.

### Added

- 27 icons of the fictional GTA V brands, each with its full-size picture, sorted by what the object is (there is no separate brand category):
- Food and drink (21): `burgershot_burger`, `burgershot_fries`, `burgershot_drink`, `cluckinbell_bucket`, `up_n_atom_burger`, `pizza_this_pizza`, `taco_bomb_taco`, `bean_machine_coffee`, `ecola`, `sprunk` (the default soda item of ox_inventory), `raine_water`, `junk_energy`, `pisswasser`, `logger_beer`, `cherenkov_vodka`, `richards_whiskey`, `bleuterd_champagne`, `meteorite_bar`, `egochaser`, `ps_qs_candy`, `phat_chips`.
- Tobacco (2): `redwood_cigarettes`, `debonaire_cigarettes`.
- Money and valuables (3): `crowex_watch`, `fleeca_card`, `maze_bank_card`.
- Electronics (1): `ifruit_phone`.

## [1.1.0] - 2026-12-13

### Added

- 27 everyday icons useful to most servers, each with its full-size picture. Names follow the default item lists of ox_inventory, ESX and QBCore where one exists, so most icons work without renaming.
- Six new categories: food and drink (6), medical (3), documents (3), fishing and mining (4), restraints (3), tobacco (2).
- Food and drink: `burger`, `sandwich`, `donut`, `water`, `soda`, `coffee`.
- Medical: `bandage`, `medikit`, `painkillers`.
- Documents: `id_card`, `driver_license`, `wallet`.
- Fishing and mining: `fishingrod`, `fish`, `pickaxe`, `stone`.
- Restraints: `handcuffs`, `zipties`, `rope`.
- Tobacco: `cigarette_pack`, `lighter`.
- Tools: `repairkit`, `jerry_can`. Electronics: `phone`, `radio`. Money and valuables: `money` (the cash item of ox_inventory), `goldbar`.
- Other common names, for a quick rename: `water_bottle` (QBCore) for `water`, `sprunk` (ox_inventory) or `kurkakola` (QBCore) for `soda`, `firstaid` (QBCore) for `medikit`, `identification` (ox_inventory) for `id_card`, `fixkit` (ox_inventory) for `repairkit`.
- External links of the website open in a new tab (`rel="noopener noreferrer"`), the header links to GitHub, Discord and Patreon included.
- Patreon button in the website header, next to Discord, and in the footer. Header and footer links now come from the constants of `tools/lib/catalog.js` (`_data/links.yml`).

## [1.0.0] - 2026-12-12

### Added

- 155 item icons, 256 x 256 PNG with a transparent background, and 146 full-size pictures in `sources/` folders.
- Keys (101): car (56), motorcycle (8), boat (8), aircraft (5), generic (24).
- Drugs (22): weed (5), cocaine (7), meth (4), lab supplies (6).
- Packaging (5), tools (2), electronics (10), money and valuables (5), ammo and forensics (10).
- Website in 14 languages: live filter, categories, large preview, downloads and item definitions for ox_inventory, QBCore and ESX, dark and light themes.
- Release downloads: every icon in one zip, every full-size picture in another.

[Unreleased]: https://github.com/Skyrise-Off/disdev-item-images/compare/v3.1.0...HEAD
[3.1.0]: https://github.com/Skyrise-Off/disdev-item-images/compare/v3.0.0...v3.1.0
[3.0.0]: https://github.com/Skyrise-Off/disdev-item-images/compare/v2.8.0...v3.0.0
[2.8.0]: https://github.com/Skyrise-Off/disdev-item-images/compare/v2.7.0...v2.8.0
[2.7.0]: https://github.com/Skyrise-Off/disdev-item-images/compare/v2.6.0...v2.7.0
[2.6.0]: https://github.com/Skyrise-Off/disdev-item-images/compare/v2.5.0...v2.6.0
[2.5.0]: https://github.com/Skyrise-Off/disdev-item-images/compare/v2.4.0...v2.5.0
[2.4.0]: https://github.com/Skyrise-Off/disdev-item-images/compare/v2.3.0...v2.4.0
[2.3.0]: https://github.com/Skyrise-Off/disdev-item-images/compare/v2.2.0...v2.3.0
[2.2.0]: https://github.com/Skyrise-Off/disdev-item-images/compare/v2.1.0...v2.2.0
[2.1.0]: https://github.com/Skyrise-Off/disdev-item-images/compare/v2.0.0...v2.1.0
[2.0.0]: https://github.com/Skyrise-Off/disdev-item-images/compare/v1.5.0...v2.0.0
[1.5.0]: https://github.com/Skyrise-Off/disdev-item-images/compare/v1.4.0...v1.5.0
[1.4.0]: https://github.com/Skyrise-Off/disdev-item-images/compare/v1.3.0...v1.4.0
[1.3.0]: https://github.com/Skyrise-Off/disdev-item-images/compare/v1.2.0...v1.3.0
[1.2.0]: https://github.com/Skyrise-Off/disdev-item-images/compare/v1.1.0...v1.2.0
[1.1.0]: https://github.com/Skyrise-Off/disdev-item-images/compare/v1.0.0...v1.1.0
[1.0.0]: https://github.com/Skyrise-Off/disdev-item-images/releases/tag/v1.0.0
