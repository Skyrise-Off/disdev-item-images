---
title: "Chiavi"
has_toc: false
cards: 
  - title: "Chiavi auto"
    icon: car
    url: /it/keys/car/
    images:
      - /images/keys/car/car_key_albany.png
      - /images/keys/car/car_key_annis.png
      - /images/keys/car/car_key_benefactor.png
    text: "Una chiave per ogni marca di auto di GTA · 56 oggetti"
  - title: "Chiavi moto"
    icon: motorcycle
    url: /it/keys/motorcycle/
    images:
      - /images/keys/motorcycle/motorcycle_key_dinka.png
      - /images/keys/motorcycle/motorcycle_key_lcc.png
      - /images/keys/motorcycle/motorcycle_key_maibatsu.png
    text: "Chiavi moto per marca · 8 oggetti"
  - title: "Chiavi barca"
    icon: boat
    url: /it/keys/boat/
    images:
      - /images/keys/boat/boat_key_dinka.png
      - /images/keys/boat/boat_key_kraken.png
      - /images/keys/boat/boat_key_lampadati.png
    text: "Chiavi barca con portachiavi galleggiante · 8 oggetti"
  - title: "Chiavi aereo"
    icon: aircraft
    url: /it/keys/aircraft/
    images:
      - /images/keys/aircraft/aircraft_key_buckingham.png
      - /images/keys/aircraft/aircraft_key_eberhard.png
      - /images/keys/aircraft/aircraft_key_mammoth.png
    text: "Chiavi di aerei ed elicotteri per marca · 5 oggetti"
  - title: "Chiavi generiche"
    icon: generic
    url: /it/keys/generic/
    images:
      - /images/keys/generic/car_key_blue_rim.png
      - /images/keys/generic/car_key_classic_red.png
      - /images/keys/generic/car_key_flip_black.png
    text: "Chiavi senza marca: telecomandi, chiavi a scatto, portachiavi, chiave di porta · 24 oggetti"
permalink: /it/keys/
lang: it
path_key: "keys/"
nav_exclude: true
search_exclude: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

<nav class="crumbs" aria-label="Breadcrumb"><a href="{{ '/it/' | relative_url }}"><svg class="dd-icon" aria-hidden="true"><use href="{{ '/assets/icons/sprite.svg' | relative_url }}?v={{ site.time | date: '%s' }}#i-home"></use></svg>Home</a><span class="crumbs-sep" aria-hidden="true">›</span><span><svg class="dd-icon" aria-hidden="true"><use href="{{ '/assets/icons/sprite.svg' | relative_url }}?v={{ site.time | date: '%s' }}#i-keys"></use></svg>Chiavi</span></nav>

# Chiavi

Chiavi di auto, moto, barca e aereo.

{% include cards.html items=page.cards %}
