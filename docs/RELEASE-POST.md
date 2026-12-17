# Cfx.re forum post: FiveM Releases

Ready-to-paste topic for the **FiveM Releases** category (https://forum.cfx.re/c/releases/7). Prepared on 2026-12-14 from the rules in the pinned "Releases Rules and FAQ" (https://forum.cfx.re/t/releases-rules-and-faq/240725). **Nothing has been posted.** Numbers are those of release v2.7.0 (433 icons); re-check them with `node tools/build.js` before posting and update this file if a newer release is out.

## What the owner does himself

- [ ] Forum account at trust level 1 (account older than a day, active on two days). Only one release topic every 48 hours.
- [ ] Read the post below once and put it in your own words where you like: the rules ask that a description is not a copy-paste of AI output.
- [ ] Create the topic in **FiveM Releases**, with the **free** tag. No `escrow` tag (nothing is encrypted) and no `paid` tag.
- [ ] **Upload the first image to the forum directly** (drag it into the editor). The rules say the first image becomes the preview of the Releases page and must not be an external link. Use `.github/assets/cover.webp` (convert to PNG or JPG if the editor refuses WebP), or a screenshot of the website home page.
- [ ] Upload the other previews (list below) the same way, or use the raw GitHub links, which the forum accepts as links.
- [ ] Decision on the two risks below, before posting.
- [ ] After the GitHub account rename (Skyrise-Off to DisDevOff): check that every link of the post still opens, and edit the topic if one does not. GitHub redirects repository links, but the website address (GitHub Pages) changes with the account name.
- [ ] Answer comments yourself, politely. Do not ask for reviews on Discord (forbidden by the rules).

## Two risks to decide before posting

1. **Size of the pack.** The rules forbid "resource packs" and "large asset packs" (their example: clothing packs with hundreds of items) and ask that all the content be featured in the description. This repository is a library of 433 PNG pictures, not game assets, but a moderator could read it as a large pack. What reduces the risk: the post lists every category with its count, the library is a documentation-style resource (images for inventories, no game files), and it is free with a public repository. If the topic is refused, the fallback is a topic for one category (for example the 101 vehicle keys), with a link to the rest on GitHub.
2. **Rockstar brand logos.** The rules forbid releases that infringe third-party IP. Our own drawings are CC0, but some icons show fictional GTA V brand names and logos (Burger Shot, Cluckin' Bell, Up-n-Atom, eCola, Sprunk, Redwood, brand beers and the vehicle keys with a manufacturer name). These brands belong to Rockstar Games / Take-Two. The studio rule (`docs/studio/regles-rockstar-cfx.md`) is that GTA brands are tolerated as a text, not as a logo in a Tebex title or thumbnail. The post below therefore **does not use any brand logo in its pictures** and announces the notice clearly. If you want zero risk, remove those icons from the topic's promise (the repository keeps them under its own trademark notice) or ask the owner of the repository to publish a version without them.

Also: the rules allow links only to Discord, support or documentation sites, GitHub, Tebex and video platforms, **not to other social media**. Patreon is a donation platform, not a store or support site, so the topic below links to Discord and GitHub only. The repository README keeps its Patreon link as before; add it to the topic only if you accept the risk of a moderator removing the link.

## Pictures to use in the topic

Upload these from the repository (the file names are real):

| Order | File | What it shows |
|---|---|---|
| 1 (preview) | `.github/assets/cover.webp` | Cover of the project |
| 2 | Screenshot of https://skyrise-off.github.io/disdev-item-images/ | Home page with the three groups of categories |
| 3 | Screenshot of https://skyrise-off.github.io/disdev-item-images/vehicle-parts/ | A category page with the sub-group filters |
| 4 | Screenshot of an icon panel (click an icon on the website) | Large preview, Download PNG, item definitions for ox_inventory / QBCore / ESX |

Icons that carry no brand logo and look good side by side (raw links, 256 px):

- https://raw.githubusercontent.com/Skyrise-Off/disdev-item-images/main/images/construction/power_drill.png
- https://raw.githubusercontent.com/Skyrise-Off/disdev-item-images/main/images/drugs/weed/weed_baggy.png
- https://raw.githubusercontent.com/Skyrise-Off/disdev-item-images/main/images/valuables/diamond.png
- https://raw.githubusercontent.com/Skyrise-Off/disdev-item-images/main/images/electronics/hacking_usb.png
- https://raw.githubusercontent.com/Skyrise-Off/disdev-item-images/main/images/medical/medikit.png
- https://raw.githubusercontent.com/Skyrise-Off/disdev-item-images/main/images/ammo-forensics/casing_9mm.png

(Take the screenshots on the live website with the filter or a category open; the studio does not generate them for you.)

---

## Title

```
[FREE] [ox_inventory / qb-inventory] DisDev Item Images - 433 item icons for FiveM inventories (CC0, 256 px PNG)
```

## Tags

`free`

## Body (paste from here)

```markdown
# DisDev Item Images: 433 free item icons for your FiveM inventory

A free library of item icons for FiveM inventories: **256 x 256 PNG, transparent background, one file per item, the file name is the item name.** Find an icon, download it, drop it in your inventory's image folder. They work with **ox_inventory**, **qb-inventory** and any inventory that shows PNG pictures.

Released under **CC0 1.0 (public domain)**: use them in free or paid servers and scripts, edit them, share them. No credit required (a credit is welcome).

**Website (search, filters, preview, one-click download):** https://skyrise-off.github.io/disdev-item-images/
**GitHub:** https://github.com/Skyrise-Off/disdev-item-images
**Discord:** https://discord.gg/DrSNm7w7tP

## What is inside (433 icons)

Three groups on the website, 16 categories:

**Everyday**
- Keys: 101 (car 56, motorcycle 8, boat 8, aircraft 5, generic 24)
- Documents: 13
- Clothing: 3
- Food: 33
- Drinks: 32
- Tobacco: 5
- Medical: 27

**Jobs and tools**
- Tools: 86 (hand tools, power tools, vehicle and mechanics, break-in tools, site equipment, outdoor gear)
- Electronics: 25
- Packaging: 20
- Fishing and hunting: 11
- Mining and raw materials: 17

**Crime and police**
- Drugs: 24 (weed, cocaine, meth, lab supplies)
- Money and valuables: 19
- Restraints: 4
- Ammo and forensics: 13

Most icons also come with their full-size original picture (424 of them), to crop or edit.

## Install in 2 minutes

1. Find your icon on the website and click **Download PNG** (or take it from the `images/` folder of the repository).
2. Copy it into your inventory's image folder:
   - **ox_inventory:** `ox_inventory/web/images/`
   - **qb-inventory:** `qb-inventory/html/images/`
3. The file name must be the item name (`weed_baggy.png` for the item `weed_baggy`). Rename the file if your item has another name.
4. Restart the inventory.

Need everything? Download every icon in one zip, or every full-size picture, from the latest release: https://github.com/Skyrise-Off/disdev-item-images/releases/latest

**Direct link to any icon**, for a script or a web page: `https://github.com/Skyrise-Off/disdev-item-images/releases/latest/download/<item>.png`, for example `.../power_drill.png`.

The website also gives, for each icon, an item definition ready to paste for ox_inventory, QBCore and ESX.

## Good to know

- The website is available in 14 languages (translations are machine-assisted).
- Images are generated with AI (ChatGPT) and edited by DisDev.
- **Trademark notice:** CC0 covers only our own work. A few icons show fictional brand names and logos from Grand Theft Auto V (vehicle keys with a manufacturer name and items of GTA brands). These belong to Rockstar Games and Take-Two Interactive, are not covered by CC0, and no right to them is granted; using them is your own responsibility. No real-world brand is used.
- Missing an icon? Open an issue on GitHub (there is an "icon request" form) or open a ticket on the Discord.
- This project is not affiliated with or endorsed by Rockstar Games or Take-Two Interactive.

## Information

| | |
|---|---|
| Free | Yes (CC0 1.0, public domain) |
| Code is accessible | Not applicable: pictures. The website generator and tools are in the public repository |
| Subscription-based | No |
| Number of files | 433 icons (256 x 256 PNG) + 424 full-size pictures |
| Size | Icons zip about 30 MB, full-size pictures zip about 590 MB (individual icons are small PNG files) |
| Requirements & dependencies | None: any inventory that shows PNG pictures (ox_inventory, qb-inventory...) |
| Support | Yes, on GitHub issues and on the Discord (https://discord.gg/DrSNm7w7tP) |
```

---

## Checks done when writing this file

- Counts (433 icons, 16 categories, per-category counts, 424 full-size pictures, 14 languages, zip sizes) read from `tools/lib/catalog.js`, the `images/` folder and the assets of release v2.7.0 on 2026-12-14.
- No price, no performance figure and no "tested" claim: the library has no code to measure; the only compatibility statement is the folder paths of ox_inventory and qb-inventory (documented in the README, not run on a server for this post).
- Links in the body: repository, website, Discord, latest release, per-icon download pattern; the check tools `tools/check-links.js` and `check.mjs` cover them.
