---
title: "Drogy"
has_toc: false
cards: 
  - title: "Weed"
    icon: weed
    url: /cs/drugs/weed/
    images:
      - /images/drugs/weed/joint.png
      - /images/drugs/weed/rolling_paper.png
      - /images/drugs/weed/weed_baggy.png
    text: "Semena, palice, cihly a sáčky · 7 předmětů"
  - title: "Kokain"
    icon: cocaine
    url: /cs/drugs/cocaine/
    images:
      - /images/drugs/cocaine/coca_leaf.png
      - /images/drugs/cocaine/coca_paste.png
      - /images/drugs/cocaine/coca_seeds.png
    text: "Listy koky, pasta, prášek a cihly · 7 předmětů"
  - title: "Meth"
    icon: meth
    url: /cs/drugs/meth/
    images:
      - /images/drugs/meth/meth_baggy.png
      - /images/drugs/meth/meth_crystal_bag.png
      - /images/drugs/meth/meth_pills.png
    text: "Krystaly, pilulky a prekurzor · 4 předmětů"
  - title: "Laboratorní vybavení"
    icon: lab-supplies
    url: /cs/drugs/lab-supplies/
    images:
      - /images/drugs/lab-supplies/chemical_barrel.png
      - /images/drugs/lab-supplies/chemical_jug.png
      - /images/drugs/lab-supplies/chemistry_case.png
    text: "Chemikálie, sudy, hnojivo a sušák · 6 předmětů"
permalink: /cs/drugs/
lang: cs
path_key: "drugs/"
nav_exclude: true
search_exclude: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

<nav class="crumbs" aria-label="Breadcrumb"><a href="{{ '/cs/' | relative_url }}"><svg class="dd-icon" aria-hidden="true"><use href="{{ '/assets/icons/sprite.svg' | relative_url }}?v={{ site.time | date: '%s' }}#i-home"></use></svg>Domů</a><span class="crumbs-sep" aria-hidden="true">›</span><span><svg class="dd-icon" aria-hidden="true"><use href="{{ '/assets/icons/sprite.svg' | relative_url }}?v={{ site.time | date: '%s' }}#i-drugs"></use></svg>Drogy</span></nav>

# Drogy

Weed, kokain a meth, od semínka po sáček.

{% include cards.html items=page.cards %}
