---
title: "Drogen"
has_toc: false
cards: 
  - title: "Weed"
    icon: weed
    url: /de/drugs/weed/
    images:
      - /images/drugs/weed/joint.png
      - /images/drugs/weed/rolling_paper.png
      - /images/drugs/weed/weed_baggy.png
    text: "Samen, Blüten, Blöcke und Tütchen · 7 Items"
  - title: "Kokain"
    icon: cocaine
    url: /de/drugs/cocaine/
    images:
      - /images/drugs/cocaine/coca_leaf.png
      - /images/drugs/cocaine/coca_paste.png
      - /images/drugs/cocaine/coca_seeds.png
    text: "Kokablätter, Paste, Pulver und Blöcke · 7 Items"
  - title: "Meth"
    icon: meth
    url: /de/drugs/meth/
    images:
      - /images/drugs/meth/meth_baggy.png
      - /images/drugs/meth/meth_crystal_bag.png
      - /images/drugs/meth/meth_pills.png
    text: "Kristalle, Pillen und Grundstoff · 4 Items"
  - title: "Laborbedarf"
    icon: lab-supplies
    url: /de/drugs/lab-supplies/
    images:
      - /images/drugs/lab-supplies/chemical_barrel.png
      - /images/drugs/lab-supplies/chemical_jug.png
      - /images/drugs/lab-supplies/chemistry_case.png
    text: "Chemikalien, Fässer, Dünger und Trockengestell · 6 Items"
permalink: /de/drugs/
lang: de
path_key: "drugs/"
nav_exclude: true
search_exclude: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

<nav class="crumbs" aria-label="Breadcrumb"><a href="{{ '/de/' | relative_url }}"><svg class="dd-icon" aria-hidden="true"><use href="{{ '/assets/icons/sprite.svg' | relative_url }}?v={{ site.time | date: '%s' }}#i-home"></use></svg>Start</a><span class="crumbs-sep" aria-hidden="true">›</span><span><svg class="dd-icon" aria-hidden="true"><use href="{{ '/assets/icons/sprite.svg' | relative_url }}?v={{ site.time | date: '%s' }}#i-drugs"></use></svg>Drogen</span></nav>

# Drogen

Weed, Kokain und Meth, vom Samen bis zum Tütchen.

{% include cards.html items=page.cards %}
