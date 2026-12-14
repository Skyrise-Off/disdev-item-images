---
title: "Narkotyki"
has_toc: false
cards: 
  - title: "Weed"
    icon: weed
    url: /pl/drugs/weed/
    images:
      - /images/drugs/weed/joint.png
      - /images/drugs/weed/rolling_paper.png
      - /images/drugs/weed/weed_baggy.png
    text: "Nasiona, susz, kostki i woreczki · 7 przedmiotów"
  - title: "Kokaina"
    icon: cocaine
    url: /pl/drugs/cocaine/
    images:
      - /images/drugs/cocaine/coca_leaf.png
      - /images/drugs/cocaine/coca_paste.png
      - /images/drugs/cocaine/coca_seeds.png
    text: "Liście koki, pasta, proszek i kostki · 7 przedmiotów"
  - title: "Meth"
    icon: meth
    url: /pl/drugs/meth/
    images:
      - /images/drugs/meth/meth_baggy.png
      - /images/drugs/meth/meth_crystal_bag.png
      - /images/drugs/meth/meth_pills.png
    text: "Kryształy, tabletki i prekursor · 4 przedmiotów"
  - title: "Sprzęt laboratoryjny"
    icon: lab-supplies
    url: /pl/drugs/lab-supplies/
    images:
      - /images/drugs/lab-supplies/chemical_barrel.png
      - /images/drugs/lab-supplies/chemical_jug.png
      - /images/drugs/lab-supplies/chemistry_case.png
    text: "Chemikalia, beczki, nawóz i suszarka · 6 przedmiotów"
permalink: /pl/drugs/
lang: pl
path_key: "drugs/"
nav_exclude: true
search_exclude: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

<nav class="crumbs" aria-label="Breadcrumb"><a href="{{ '/pl/' | relative_url }}"><svg class="dd-icon" aria-hidden="true"><use href="{{ '/assets/icons/sprite.svg' | relative_url }}?v={{ site.time | date: '%s' }}#i-home"></use></svg>Strona główna</a><span class="crumbs-sep" aria-hidden="true">›</span><span><svg class="dd-icon" aria-hidden="true"><use href="{{ '/assets/icons/sprite.svg' | relative_url }}?v={{ site.time | date: '%s' }}#i-drugs"></use></svg>Narkotyki</span></nav>

# Narkotyki

Weed, kokaina i meth, od nasiona do woreczka.

{% include cards.html items=page.cards %}
