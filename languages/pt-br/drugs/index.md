---
title: "Drogas"
has_toc: false
cards: 
  - title: "Weed"
    icon: weed
    url: /pt-br/drugs/weed/
    images:
      - /images/drugs/weed/joint.png
      - /images/drugs/weed/rolling_paper.png
      - /images/drugs/weed/weed_baggy.png
    text: "Sementes, buds, tijolos e saquinhos · 7 itens"
  - title: "Cocaína"
    icon: cocaine
    url: /pt-br/drugs/cocaine/
    images:
      - /images/drugs/cocaine/coca_leaf.png
      - /images/drugs/cocaine/coca_paste.png
      - /images/drugs/cocaine/coca_seeds.png
    text: "Folhas de coca, pasta, pó e tijolos · 7 itens"
  - title: "Meth"
    icon: meth
    url: /pt-br/drugs/meth/
    images:
      - /images/drugs/meth/meth_baggy.png
      - /images/drugs/meth/meth_crystal_bag.png
      - /images/drugs/meth/meth_pills.png
    text: "Cristais, comprimidos e precursor · 4 itens"
  - title: "Material de laboratório"
    icon: lab-supplies
    url: /pt-br/drugs/lab-supplies/
    images:
      - /images/drugs/lab-supplies/chemical_barrel.png
      - /images/drugs/lab-supplies/chemical_jug.png
      - /images/drugs/lab-supplies/chemistry_case.png
    text: "Químicos, barris, fertilizante e secador · 6 itens"
permalink: /pt-br/drugs/
lang: pt-br
path_key: "drugs/"
nav_exclude: true
search_exclude: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

<nav class="crumbs" aria-label="Breadcrumb"><a href="{{ '/pt-br/' | relative_url }}"><svg class="dd-icon" aria-hidden="true"><use href="{{ '/assets/icons/sprite.svg' | relative_url }}?v={{ site.time | date: '%s' }}#i-home"></use></svg>Início</a><span class="crumbs-sep" aria-hidden="true">›</span><span><svg class="dd-icon" aria-hidden="true"><use href="{{ '/assets/icons/sprite.svg' | relative_url }}?v={{ site.time | date: '%s' }}#i-drugs"></use></svg>Drogas</span></nav>

# Drogas

Weed, cocaína e meth, da semente ao saquinho.

{% include cards.html items=page.cards %}
