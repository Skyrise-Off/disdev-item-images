---
title: "Drogas"
has_toc: false
cards: 
  - title: "Weed"
    icon: weed
    url: /es/drugs/weed/
    images:
      - /images/drugs/weed/joint.png
      - /images/drugs/weed/rolling_paper.png
      - /images/drugs/weed/weed_baggy.png
    text: "Semillas, cogollos, ladrillos y bolsitas · 7 objetos"
  - title: "Cocaína"
    icon: cocaine
    url: /es/drugs/cocaine/
    images:
      - /images/drugs/cocaine/coca_leaf.png
      - /images/drugs/cocaine/coca_paste.png
      - /images/drugs/cocaine/coca_seeds.png
    text: "Hojas de coca, pasta, polvo y ladrillos · 7 objetos"
  - title: "Meth"
    icon: meth
    url: /es/drugs/meth/
    images:
      - /images/drugs/meth/meth_baggy.png
      - /images/drugs/meth/meth_crystal_bag.png
      - /images/drugs/meth/meth_pills.png
    text: "Cristales, pastillas y precursor · 4 objetos"
  - title: "Material de laboratorio"
    icon: lab-supplies
    url: /es/drugs/lab-supplies/
    images:
      - /images/drugs/lab-supplies/chemical_barrel.png
      - /images/drugs/lab-supplies/chemical_jug.png
      - /images/drugs/lab-supplies/chemistry_case.png
    text: "Químicos, barriles, fertilizante y secadero · 6 objetos"
permalink: /es/drugs/
lang: es
path_key: "drugs/"
nav_exclude: true
search_exclude: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

<nav class="crumbs" aria-label="Breadcrumb"><a href="{{ '/es/' | relative_url }}"><svg class="dd-icon" aria-hidden="true"><use href="{{ '/assets/icons/sprite.svg' | relative_url }}?v={{ site.time | date: '%s' }}#i-home"></use></svg>Inicio</a><span class="crumbs-sep" aria-hidden="true">›</span><span><svg class="dd-icon" aria-hidden="true"><use href="{{ '/assets/icons/sprite.svg' | relative_url }}?v={{ site.time | date: '%s' }}#i-drugs"></use></svg>Drogas</span></nav>

# Drogas

Weed, cocaína y meth, de la semilla a la bolsita.

{% include cards.html items=page.cards %}
