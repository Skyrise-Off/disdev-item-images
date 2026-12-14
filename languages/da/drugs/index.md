---
title: "Stoffer"
has_toc: false
cards: 
  - title: "Weed"
    icon: weed
    url: /da/drugs/weed/
    images:
      - /images/drugs/weed/joint.png
      - /images/drugs/weed/rolling_paper.png
      - /images/drugs/weed/weed_baggy.png
    text: "Frø, toppe, blokke og poser · 7 genstande"
  - title: "Kokain"
    icon: cocaine
    url: /da/drugs/cocaine/
    images:
      - /images/drugs/cocaine/coca_leaf.png
      - /images/drugs/cocaine/coca_paste.png
      - /images/drugs/cocaine/coca_seeds.png
    text: "Kokablade, pasta, pulver og blokke · 7 genstande"
  - title: "Meth"
    icon: meth
    url: /da/drugs/meth/
    images:
      - /images/drugs/meth/meth_baggy.png
      - /images/drugs/meth/meth_crystal_bag.png
      - /images/drugs/meth/meth_pills.png
    text: "Krystaller, piller og prækursor · 4 genstande"
  - title: "Laboratorieudstyr"
    icon: lab-supplies
    url: /da/drugs/lab-supplies/
    images:
      - /images/drugs/lab-supplies/chemical_barrel.png
      - /images/drugs/lab-supplies/chemical_jug.png
      - /images/drugs/lab-supplies/chemistry_case.png
    text: "Kemikalier, tønder, gødning og tørrestativ · 6 genstande"
permalink: /da/drugs/
lang: da
path_key: "drugs/"
nav_exclude: true
search_exclude: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

<nav class="crumbs" aria-label="Breadcrumb"><a href="{{ '/da/' | relative_url }}"><svg class="dd-icon" aria-hidden="true"><use href="{{ '/assets/icons/sprite.svg' | relative_url }}?v={{ site.time | date: '%s' }}#i-home"></use></svg>Forside</a><span class="crumbs-sep" aria-hidden="true">›</span><span><svg class="dd-icon" aria-hidden="true"><use href="{{ '/assets/icons/sprite.svg' | relative_url }}?v={{ site.time | date: '%s' }}#i-drugs"></use></svg>Stoffer</span></nav>

# Stoffer

Weed, kokain og meth, fra frø til pose.

{% include cards.html items=page.cards %}
