---
title: "Drugs"
has_toc: false
cards: 
  - title: "Weed"
    icon: weed
    url: /nl/drugs/weed/
    images:
      - /images/drugs/weed/joint.png
      - /images/drugs/weed/rolling_paper.png
      - /images/drugs/weed/weed_baggy.png
    text: "Zaden, toppen, blokken en zakjes · 7 items"
  - title: "Cocaïne"
    icon: cocaine
    url: /nl/drugs/cocaine/
    images:
      - /images/drugs/cocaine/coca_leaf.png
      - /images/drugs/cocaine/coca_paste.png
      - /images/drugs/cocaine/coca_seeds.png
    text: "Cocabladeren, pasta, poeder en blokken · 7 items"
  - title: "Meth"
    icon: meth
    url: /nl/drugs/meth/
    images:
      - /images/drugs/meth/meth_baggy.png
      - /images/drugs/meth/meth_crystal_bag.png
      - /images/drugs/meth/meth_pills.png
    text: "Kristallen, pillen en grondstof · 4 items"
  - title: "Labbenodigdheden"
    icon: lab-supplies
    url: /nl/drugs/lab-supplies/
    images:
      - /images/drugs/lab-supplies/chemical_barrel.png
      - /images/drugs/lab-supplies/chemical_jug.png
      - /images/drugs/lab-supplies/chemistry_case.png
    text: "Chemicaliën, vaten, mest en droogrek · 6 items"
permalink: /nl/drugs/
lang: nl
path_key: "drugs/"
nav_exclude: true
search_exclude: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

<nav class="crumbs" aria-label="Breadcrumb"><a href="{{ '/nl/' | relative_url }}"><svg class="dd-icon" aria-hidden="true"><use href="{{ '/assets/icons/sprite.svg' | relative_url }}?v={{ site.time | date: '%s' }}#i-home"></use></svg>Home</a><span class="crumbs-sep" aria-hidden="true">›</span><span><svg class="dd-icon" aria-hidden="true"><use href="{{ '/assets/icons/sprite.svg' | relative_url }}?v={{ site.time | date: '%s' }}#i-drugs"></use></svg>Drugs</span></nav>

# Drugs

Weed, cocaïne en meth, van zaadje tot zakje.

{% include cards.html items=page.cards %}
