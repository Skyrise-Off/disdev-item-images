---
title: "Drogues"
has_toc: false
cards: 
  - title: "Weed"
    icon: weed
    url: /fr/drugs/weed/
    images:
      - /images/drugs/weed/joint.png
      - /images/drugs/weed/rolling_paper.png
      - /images/drugs/weed/weed_baggy.png
    text: "Graines, têtes, briques et sachets · 7 objets"
  - title: "Cocaïne"
    icon: cocaine
    url: /fr/drugs/cocaine/
    images:
      - /images/drugs/cocaine/coca_leaf.png
      - /images/drugs/cocaine/coca_paste.png
      - /images/drugs/cocaine/coca_seeds.png
    text: "Feuilles de coca, pâte, poudre et briques · 7 objets"
  - title: "Meth"
    icon: meth
    url: /fr/drugs/meth/
    images:
      - /images/drugs/meth/meth_baggy.png
      - /images/drugs/meth/meth_crystal_bag.png
      - /images/drugs/meth/meth_pills.png
    text: "Cristaux, cachets et précurseur · 4 objets"
  - title: "Matériel de labo"
    icon: lab-supplies
    url: /fr/drugs/lab-supplies/
    images:
      - /images/drugs/lab-supplies/chemical_barrel.png
      - /images/drugs/lab-supplies/chemical_jug.png
      - /images/drugs/lab-supplies/chemistry_case.png
    text: "Produits chimiques, barils, engrais et séchoir · 6 objets"
permalink: /fr/drugs/
lang: fr
path_key: "drugs/"
nav_exclude: true
search_exclude: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

<nav class="crumbs" aria-label="Breadcrumb"><a href="{{ '/fr/' | relative_url }}"><svg class="dd-icon" aria-hidden="true"><use href="{{ '/assets/icons/sprite.svg' | relative_url }}?v={{ site.time | date: '%s' }}#i-home"></use></svg>Accueil</a><span class="crumbs-sep" aria-hidden="true">›</span><span><svg class="dd-icon" aria-hidden="true"><use href="{{ '/assets/icons/sprite.svg' | relative_url }}?v={{ site.time | date: '%s' }}#i-drugs"></use></svg>Drogues</span></nav>

# Drogues

Weed, cocaïne et meth, de la graine au sachet.

{% include cards.html items=page.cards %}
