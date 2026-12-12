---
title: "Home"
nav_order: 1
permalink: /
lang: en
path_key: ""
cards: 
  - title: "Keys"
    icon: keys
    url: /keys/
    image: /images/keys/car/car_key_pegassi.png
    text: "Car, motorcycle, boat and aircraft keys · 101 items"
  - title: "Drugs"
    icon: drugs
    url: /drugs/
    image: /images/drugs/weed/weed_baggy.png
    text: "Weed, cocaine and meth, from the seed to the baggy · 22 items"
  - title: "Packaging"
    icon: packaging
    url: /packaging/
    image: /images/packaging/empty_baggies.png
    text: "Baggies, stretch wrap, tarp and boxes · 5 items"
  - title: "Tools"
    icon: tools
    url: /tools/
    image: /images/tools/power_drill.png
    text: "Power drill and lockpick set · 2 items"
  - title: "Electronics"
    icon: electronics
    url: /electronics/
    image: /images/electronics/tablet_yellow.png
    text: "Tablets and hacking devices · 10 items"
  - title: "Money and valuables"
    icon: valuables
    url: /valuables/
    image: /images/valuables/diamond.png
    text: "Cash bag, diamond, jewelry and watch · 5 items"
  - title: "Ammo and forensics"
    icon: ammo-forensics
    url: /ammo-forensics/
    image: /images/ammo-forensics/casing_9mm.png
    text: "Bullet casings by calibre and evidence bag · 10 items"
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# DisDev Item Images
{: .fs-9 }

Free item icons for FiveM inventories.
{: .fs-6 .fw-300 }

**155** icons for **ox_inventory**, **qb-inventory** and any FiveM inventory. 256 × 256 PNG, transparent background, file name = item name. Free under CC BY 4.0.

Pick a category or [browse all items]({{ '/all/' | relative_url }}). Click an icon to see it large, download it, or copy its item definition for ox_inventory, QBCore or ESX.

<a class="btn btn-primary mb-4" href="{{ '/all/' | relative_url }}"><svg class="dd-icon" aria-hidden="true"><use href="{{ '/assets/icons/sprite.svg' | relative_url }}#i-all"></use></svg>All items</a>

{% include cards.html items=page.cards %}
