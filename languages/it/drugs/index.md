---
title: "Droghe"
has_toc: false
cards: 
  - title: "Weed"
    icon: weed
    url: /it/drugs/weed/
    images:
      - /images/drugs/weed/joint.png
      - /images/drugs/weed/rolling_paper.png
      - /images/drugs/weed/weed_baggy.png
    text: "Semi, cime, panetti e bustine · 7 oggetti"
  - title: "Cocaina"
    icon: cocaine
    url: /it/drugs/cocaine/
    images:
      - /images/drugs/cocaine/coca_leaf.png
      - /images/drugs/cocaine/coca_paste.png
      - /images/drugs/cocaine/coca_seeds.png
    text: "Foglie di coca, pasta, polvere e panetti · 7 oggetti"
  - title: "Meth"
    icon: meth
    url: /it/drugs/meth/
    images:
      - /images/drugs/meth/meth_baggy.png
      - /images/drugs/meth/meth_crystal_bag.png
      - /images/drugs/meth/meth_pills.png
    text: "Cristalli, pillole e precursore · 4 oggetti"
  - title: "Materiale da laboratorio"
    icon: lab-supplies
    url: /it/drugs/lab-supplies/
    images:
      - /images/drugs/lab-supplies/chemical_barrel.png
      - /images/drugs/lab-supplies/chemical_jug.png
      - /images/drugs/lab-supplies/chemistry_case.png
    text: "Prodotti chimici, fusti, fertilizzante ed essiccatoio · 6 oggetti"
permalink: /it/drugs/
lang: it
path_key: "drugs/"
nav_exclude: true
search_exclude: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

<nav class="crumbs" aria-label="Breadcrumb"><a href="{{ '/it/' | relative_url }}"><svg class="dd-icon" aria-hidden="true"><use href="{{ '/assets/icons/sprite.svg' | relative_url }}?v={{ site.time | date: '%s' }}#i-home"></use></svg>Home</a><span class="crumbs-sep" aria-hidden="true">›</span><span><svg class="dd-icon" aria-hidden="true"><use href="{{ '/assets/icons/sprite.svg' | relative_url }}?v={{ site.time | date: '%s' }}#i-drugs"></use></svg>Droghe</span></nav>

# Droghe

Weed, cocaina e meth, dal seme alla bustina.

{% include cards.html items=page.cards %}
