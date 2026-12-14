---
title: "Droger"
has_toc: false
cards: 
  - title: "Weed"
    icon: weed
    url: /sv/drugs/weed/
    images:
      - /images/drugs/weed/joint.png
      - /images/drugs/weed/rolling_paper.png
      - /images/drugs/weed/weed_baggy.png
    text: "Frön, toppar, block och påsar · 7 föremål"
  - title: "Kokain"
    icon: cocaine
    url: /sv/drugs/cocaine/
    images:
      - /images/drugs/cocaine/coca_leaf.png
      - /images/drugs/cocaine/coca_paste.png
      - /images/drugs/cocaine/coca_seeds.png
    text: "Kokablad, pasta, pulver och block · 7 föremål"
  - title: "Meth"
    icon: meth
    url: /sv/drugs/meth/
    images:
      - /images/drugs/meth/meth_baggy.png
      - /images/drugs/meth/meth_crystal_bag.png
      - /images/drugs/meth/meth_pills.png
    text: "Kristaller, piller och prekursor · 4 föremål"
  - title: "Labbutrustning"
    icon: lab-supplies
    url: /sv/drugs/lab-supplies/
    images:
      - /images/drugs/lab-supplies/chemical_barrel.png
      - /images/drugs/lab-supplies/chemical_jug.png
      - /images/drugs/lab-supplies/chemistry_case.png
    text: "Kemikalier, fat, gödsel och torkställ · 6 föremål"
permalink: /sv/drugs/
lang: sv
path_key: "drugs/"
nav_exclude: true
search_exclude: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

<nav class="crumbs" aria-label="Breadcrumb"><a href="{{ '/sv/' | relative_url }}"><svg class="dd-icon" aria-hidden="true"><use href="{{ '/assets/icons/sprite.svg' | relative_url }}?v={{ site.time | date: '%s' }}#i-home"></use></svg>Hem</a><span class="crumbs-sep" aria-hidden="true">›</span><span><svg class="dd-icon" aria-hidden="true"><use href="{{ '/assets/icons/sprite.svg' | relative_url }}?v={{ site.time | date: '%s' }}#i-drugs"></use></svg>Droger</span></nav>

# Droger

Weed, kokain och meth, från frö till påse.

{% include cards.html items=page.cards %}
