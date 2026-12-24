---
title: "Keegan Traveling Fellow"
excerpt: "Follow my Keegan Traveling Fellowship country by country as I explore prosthetic care and volunteer in local communities."
permalink: /keegan-traveling-fellowship/
classes: wide custom-page keegan-page
layout: single
author_profile: false
---

<link
  rel="stylesheet"
  href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
/>

<section class="keegan-editorial-intro" aria-labelledby="keegan-introduction-title">
  <p class="keegan-editorial-intro__eyebrow">2026-27 Keegan Traveling Fellow</p>
  <h2 id="keegan-introduction-title">
    <span class="keegan-editorial-intro__title-line">
      A year exploring how
    </span>
    <span class="keegan-editorial-intro__title-line">
      prosthetics shape daily life
    </span>
  </h2>
  <p>
    Through conversations with prosthetic users, engineers, clinicians, and
    advocates,
    <a
      class="keegan-editorial-intro__project-link"
      href="https://www.keegantravelingfellowship.org/andrew-blakemore"
    ><em>Designed for Living</em></a>
    documents how these devices shape everyday life in diverse communities around the world.
  </p>
  <p>
    Here I share a selection of the visits and conversations that have shaped my understanding of prosthetic care, most of them with prosthetic manufacturers, clinics, and other organizations. For privacy reasons, I don’t publish my conversations with individual prosthetic users on this site. Instead, I’ll share anonymized takeaways and reflections from those encounters in my upcoming Substack.
  </p>
  <p>
    Alongside my research, I am documenting experiences that take me beyond the world of prosthetics—from teaching English to working on farms. These experiences offer another way to understand the places I visit and the people who call them home.
  </p>
</section>

<div class="keegan-filter-wrap">
  <div class="keegan-filter-bar" aria-label="Travel leg filter">
    <button type="button" data-leg="overview" class="active">Overview</button>
    <button type="button" data-leg="europe">Europe</button>
    <button type="button" data-leg="africa">Africa</button>
    <button type="button" data-leg="asia">Asia</button>
    <button type="button" data-leg="latin-america">Latin America</button>
  </div>
</div>

<div class="custom-divider"></div>

<div
  id="keegan-map"
  data-route-duration="4800"
  aria-label="Interactive map of fellowship destinations"
></div>

<p class="keegan-note">
  Double-click to zoom • Drag to explore
</p>

<div id="keegan-index" class="keegan-index keegan-reveal"></div>

<script>
  // Each stop has one itinerary page. Set published to true when its page is ready.
  // The route flag controls whether the stop appears on the map and in the index.
  window.keeganStops = [
    {
      name: "Kentucky, USA",
      country: "us",
      leg: "north-america",
      lat: 38.0406,
      lon: -84.5037,
      summary: "Starting Point",
      url: "",
      published: false,
      route: false
    },
    {
      name: "Tennessee, USA",
      country: "us",
      leg: "north-america",
      lat: 36.1627,
      lon: -86.7816,
      summary: "Starting Point",
      url: "{{ '/keegan-traveling-fellowship/tennessee/' | relative_url }}",
      published: true,
      route: true
    },
    {
      name: "Iceland",
      country: "is",
      leg: "europe",
      lat: 64.1466,
      lon: -21.9426,
      summary: "August 25–27, 2026",
      url: "{{ '/keegan-traveling-fellowship/iceland/' | relative_url }}",
      published: true,
      route: true
    },
    {
      name: "United Kingdom",
      country: "gb",
      leg: "europe",
      lat: 51.5074,
      lon: -0.1278,
      summary: "August 27 – September 8, 2026",
      url: "{{ '/keegan-traveling-fellowship/united-kingdom/' | relative_url }}",
      published: true,
      route: true
    },
    {
      name: "Germany",
      country: "de",
      leg: "europe",
      lat: 52.52,
      lon: 13.405,
      summary: "September 8 – September 26, 2026",
      url: "{{ '/keegan-traveling-fellowship/germany/' | relative_url }}",
      published: true,
      route: true
    },
    {
      name: "Poland",
      country: "pl",
      leg: "europe",
      lat: 52.283,
      lon: 16.767,
      summary: "September 26 - October 3, 2026",
      url: "{{ '/keegan-traveling-fellowship/poland/' | relative_url }}",
      published: true,
      route: true
    },
    {
      name: "Turkey",
      country: "tr",
      leg: "europe",
      lat: 36.7118,
      lon: 27.3912,
      summary: "October 3 – October 25, 2026",
      url: "{{ '/keegan-traveling-fellowship/turkey/' | relative_url }}",
      published: true,
      route: true
    },
    {
      name: "Morocco",
      country: "ma",
      leg: "africa",
      lat: 33.5731,
      lon: -7.5898,
      summary: "October 25 – December 8, 2026",
      url: "{{ '/keegan-traveling-fellowship/morocco/' | relative_url }}",
      published: false,
      route: true
    },
    {
      name: "Tunisia",
      country: "tn",
      leg: "africa",
      lat: 36.8190,
      lon: 10.1658,
      summary: "December 8 – December 31, 2026",
      url: "{{ '/keegan-traveling-fellowship/tunisia/' | relative_url }}",
      published: false,
      route: true
    },
    {
      name: "Rwanda",
      country: "rw",
      leg: "africa",
      lat: -1.9441,
      lon: 30.0619,
      summary: "January 1 – TBD, 2027",
      url: "{{ '/keegan-traveling-fellowship/rwanda/' | relative_url }}",
      published: false,
      route: true
    },
    {
      name: "Kenya",
      country: "ke",
      leg: "africa",
      lat: -1.2921,
      lon: 36.8219,
      summary: "TBD – February 16, 2027",
      url: "{{ '/keegan-traveling-fellowship/kenya/' | relative_url }}",
      published: false,
      route: true
    },
    {
      name: "Thailand",
      country: "th",
      leg: "asia",
      lat: 13.7563,
      lon: 100.5018,
      summary: "March 21 – TBD, 2027",
      url: "{{ '/keegan-traveling-fellowship/thailand/' | relative_url }}",
      published: true,
      route: true
    },
  ];
</script>

<div class="keegan-blog-cta keegan-reveal">
  <a href="https://theworldofprosthetics.substack.com/" class="keegan-blog-button">
    Follow the Journey on Substack &rarr;
  </a>
</div>

<script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
<script src="{{ '/assets/js/keegan-map.js' | relative_url }}?v=20261224"></script>
