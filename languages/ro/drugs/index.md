---
title: "Droguri"
has_toc: false
cards: 
  - title: "Weed"
    icon: weed
    url: /ro/drugs/weed/
    images:
      - /images/drugs/weed/joint.png
      - /images/drugs/weed/rolling_paper.png
      - /images/drugs/weed/weed_baggy.png
    text: "Semințe, muguri, cărămizi și punguțe · 7 obiecte"
  - title: "Cocaină"
    icon: cocaine
    url: /ro/drugs/cocaine/
    images:
      - /images/drugs/cocaine/coca_leaf.png
      - /images/drugs/cocaine/coca_paste.png
      - /images/drugs/cocaine/coca_seeds.png
    text: "Frunze de coca, pastă, praf și cărămizi · 7 obiecte"
  - title: "Meth"
    icon: meth
    url: /ro/drugs/meth/
    images:
      - /images/drugs/meth/meth_baggy.png
      - /images/drugs/meth/meth_crystal_bag.png
      - /images/drugs/meth/meth_pills.png
    text: "Cristale, pastile și precursor · 4 obiecte"
  - title: "Materiale de laborator"
    icon: lab-supplies
    url: /ro/drugs/lab-supplies/
    images:
      - /images/drugs/lab-supplies/chemical_barrel.png
      - /images/drugs/lab-supplies/chemical_jug.png
      - /images/drugs/lab-supplies/chemistry_case.png
    text: "Chimicale, butoaie, îngrășământ și uscător · 6 obiecte"
permalink: /ro/drugs/
lang: ro
path_key: "drugs/"
nav_exclude: true
search_exclude: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

<nav class="crumbs" aria-label="Breadcrumb"><a href="{{ '/ro/' | relative_url }}"><svg class="dd-icon" aria-hidden="true"><use href="{{ '/assets/icons/sprite.svg' | relative_url }}?v={{ site.time | date: '%s' }}#i-home"></use></svg>Acasă</a><span class="crumbs-sep" aria-hidden="true">›</span><span><svg class="dd-icon" aria-hidden="true"><use href="{{ '/assets/icons/sprite.svg' | relative_url }}?v={{ site.time | date: '%s' }}#i-drugs"></use></svg>Droguri</span></nav>

# Droguri

Weed, cocaină și meth, de la sămânță la punguță.

{% include cards.html items=page.cards %}
