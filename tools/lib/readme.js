// README.md of the repository, generated from the images and the English texts.
const path = require('path');
const { REPO, SITE, DISCORD, PATREON, STATS, ZIP_ICONS, ZIP_SOURCES, LANGS, name, dirOf, pngs, leaves, total, art } = require('./catalog');

function readme() {
  const n = total();
  const rows = leaves().map(([p, c]) => {
    const dir = dirOf(c, p);
    const preview = pngs(dir).slice(0, 5).map((f) => `<img src="images/${dir}/${f}" width="56" alt="${f.slice(0, -4)}">`).join(' ');
    return `| [**${p ? `${name('en', p)}: ${name('en', c)}` : name('en', c)}**](${SITE}${dir}/) | ${pngs(dir).length} | ${preview} |`;
  });
  const hero = ['keys/car/car_key_pegassi', 'drugs/weed/weed_baggy', 'valuables/diamond', 'electronics/hacking_usb', 'electronics/tablet_yellow', 'ammo-forensics/casing_9mm', 'drugs/cocaine/coke_brick', 'valuables/watch_silver']
    .map((f) => `<img src="images/${f}.png" width="84" alt="${path.basename(f)}">`).join('');
  const banner = art('banner');
  const top = banner ? `<img src="${banner}" alt="DisDev Item Images: free item icons for FiveM inventories" width="100%">` : hero;
  return `<div align="center">

${top}

# DisDev Item Images

[![Icons](https://img.shields.io/badge/icons-${n}-7C3AED?style=for-the-badge)](${SITE}all/)
[![License](https://img.shields.io/badge/license-CC0%201.0-7C3AED?style=for-the-badge)](LICENSE)
[![Website](https://img.shields.io/badge/website-browse-7C3AED?style=for-the-badge)](${SITE})
[![Discord](https://img.shields.io/badge/Discord-join%20us-5865F2?style=for-the-badge&logo=discord&logoColor=white)](${DISCORD})
[![Patreon](https://img.shields.io/badge/Patreon-support-F96854?style=for-the-badge&logo=patreon&logoColor=white)](${PATREON})

${STATS.map(([label, img, link]) => `[![${label}](${img})](${link})`).join('\n')}

**Free item icons for FiveM inventories. Find, download, drop in.**

[Browse the icons](${SITE}) · [Download all](${ZIP_ICONS}) · [Quick start](#quick-start) · [Gallery](#gallery) · [License](#license) · [Discord](${DISCORD}) · [Patreon](${PATREON})

</div>

## What it is

${n} item icons, free for every FiveM server. They work with **ox_inventory**, **qb-inventory** and any inventory that shows PNG pictures.

- **Ready for the inventory.** 256 × 256 PNG, transparent background, one file per item.
- **Familiar names.** \`weed_baggy.png\`, \`coke_brick.png\`, \`power_drill.png\`, \`car_key_pegassi.png\`: the file name is the item name.
- **Full size included.** Most icons come with their original picture in a \`sources/\` folder, to crop or edit.
- **Sorted by what they are.** Three groups on the website: **Everyday** (keys, documents, clothing, food, drink, tobacco, medical), **Jobs and tools** (tools, electronics, packaging, fishing and hunting, mining) and **Crime and police** (drugs, money and valuables, restraints, ammo and forensics). The big categories are split in sub-groups (hand tools, power tools, vehicle and mechanics…). GTA brand items (Burger Shot, eCola, Sprunk, Redwood…) sit in the category of what they are.
- **A website to find them fast.** Live filter, categories, large preview, one-click download, and item definitions ready to paste for ox_inventory, QBCore and ESX: [${SITE.replace('https://', '')}](${SITE})
- **Free for paid servers too.** CC0 1.0 (public domain): no credit required.

## Quick start

1. Find your icon on the [website](${SITE}) and click **Download PNG**, or take it from the [\`images/\`](images) folder.
2. Copy it into your inventory's image folder:
   - **ox_inventory**: \`ox_inventory/web/images/\`
   - **qb-inventory**: \`qb-inventory/html/images/\`
3. The file name must be the item name. Rename the file if your item has another name.
4. Restart the inventory.

> [!TIP]
> Need everything? Download [every icon in one zip](${ZIP_ICONS}) (about 14 MB) or [every full-size picture](${ZIP_SOURCES}) from the [latest release](${REPO}/releases/latest).

## Gallery

| Category | Icons | Preview |
|---|:-:|---|
${rows.join('\n')}

## Repository layout

\`\`\`text
images/<category>/<item>.png           256 x 256 icons, file name = item name
images/<category>/sources/<item>.png   full-size pictures (served from GitHub, not part of the website build)
languages/<code>/                      website pages, one folder per language (generated)
assets/                                website styles, scripts, icons and artwork
tools/build.js                         builds the website pages and this README, then checks every link
tools/i18n.js                          website texts in every language
tools/release.js                       prepares the files of a GitHub release (dist/)
tools/previews.js                      makes the large lightbox previews (assets/previews/) from sources/
\`\`\`

Adding an icon: drop it in \`images/<category>/\` (and its full-size picture in \`sources/\`), then run:

\`\`\`sh
node tools/build.js
\`\`\`

## License

Our work in this repository (images, website and tools) is released under [CC0 1.0 Universal](LICENSE): public domain. Use, edit and share it, in free or paid servers and scripts, with no credit required. A credit is always welcome:

\`\`\`text
Item images by DisDev (${DISCORD})
\`\`\`

> [!IMPORTANT]
> **Trademark notice.** CC0 covers only our own work. The fictional brand names and logos from Grand Theft Auto V shown on some icons (vehicle keys and the items of GTA brands: Burger Shot, eCola, Sprunk and others) belong to Rockstar Games and Take-Two Interactive. They are not covered by CC0 and no right to them is granted. This project is not affiliated with or endorsed by Rockstar Games or Take-Two Interactive. Using these icons is your own responsibility.

## Contributing

New icons are welcome: read [CONTRIBUTING.md](CONTRIBUTING.md) (format, names, categories). Each release is listed in the [changelog](CHANGELOG.md). Everyone follows our [code of conduct](CODE_OF_CONDUCT.md).

## Help

- **Question:** open a ticket on our [Discord](${DISCORD}).
- **Missing icon or broken file:** [open an issue](${REPO}/issues/new).

The website is available in ${LANGS.length} languages. Translations are machine-assisted: corrections are welcome in an issue.

If these icons are useful to you, a star helps others find them. You can also support our free work on [Patreon](${PATREON}): it is optional, and the icons stay free for everyone.

## Credits

- Images by [DisDev](${DISCORD}), CC0 1.0 (GTA brand names and logos excepted, see above). Generated with AI (ChatGPT) and edited by DisDev. Banner also generated with AI (ChatGPT).
- Website: [Just the Docs](https://github.com/just-the-docs/just-the-docs) theme (MIT).
- Icons: [Lucide](https://lucide.dev) (ISC) and [Simple Icons](https://simpleicons.org) (CC0 1.0) for the Discord, GitHub and Patreon logos.

<div align="center">
<sub>Not affiliated with or endorsed by Rockstar Games or Take-Two Interactive.</sub>
</div>
`;
}

module.exports = { readme };
