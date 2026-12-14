---
title: "Drogok"
has_toc: false
cards: 
  - title: "Weed"
    icon: weed
    url: /hu/drugs/weed/
    images:
      - /images/drugs/weed/joint.png
      - /images/drugs/weed/rolling_paper.png
      - /images/drugs/weed/weed_baggy.png
    text: "Magok, virágok, tömbök és zacskók · 7 tárgy"
  - title: "Kokain"
    icon: cocaine
    url: /hu/drugs/cocaine/
    images:
      - /images/drugs/cocaine/coca_leaf.png
      - /images/drugs/cocaine/coca_paste.png
      - /images/drugs/cocaine/coca_seeds.png
    text: "Kokalevelek, paszta, por és tömbök · 7 tárgy"
  - title: "Meth"
    icon: meth
    url: /hu/drugs/meth/
    images:
      - /images/drugs/meth/meth_baggy.png
      - /images/drugs/meth/meth_crystal_bag.png
      - /images/drugs/meth/meth_pills.png
    text: "Kristályok, tabletták és prekurzor · 4 tárgy"
  - title: "Laborfelszerelés"
    icon: lab-supplies
    url: /hu/drugs/lab-supplies/
    images:
      - /images/drugs/lab-supplies/chemical_barrel.png
      - /images/drugs/lab-supplies/chemical_jug.png
      - /images/drugs/lab-supplies/chemistry_case.png
    text: "Vegyszerek, hordók, műtrágya és szárítóállvány · 6 tárgy"
permalink: /hu/drugs/
lang: hu
path_key: "drugs/"
nav_exclude: true
search_exclude: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

<nav class="crumbs" aria-label="Breadcrumb"><a href="{{ '/hu/' | relative_url }}"><svg class="dd-icon" aria-hidden="true"><use href="{{ '/assets/icons/sprite.svg' | relative_url }}?v={{ site.time | date: '%s' }}#i-home"></use></svg>Kezdőlap</a><span class="crumbs-sep" aria-hidden="true">›</span><span><svg class="dd-icon" aria-hidden="true"><use href="{{ '/assets/icons/sprite.svg' | relative_url }}?v={{ site.time | date: '%s' }}#i-drugs"></use></svg>Drogok</span></nav>

# Drogok

Weed, kokain és meth, a magtól a zacskóig.

{% include cards.html items=page.cards %}
