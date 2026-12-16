---
title: "Keegan Traveling Fellow"
excerpt: "Follow the Keegan Traveling Fellowship, from the Designed for Living project to experiences beyond the research."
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
  <p class="keegan-editorial-intro__beyond">
    Here I share a selection of the visits and conversations that have shaped my understanding of prosthetic care, most of them with prosthetic manufacturers, clinics, and other organizations. For privacy reasons, I don’t publish my conversations with individual prosthetic users on this site. Instead, I’ll share anonymized takeaways and reflections from those encounters in my upcoming Substack.
  </p>
  <p class="keegan-editorial-intro__beyond">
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

<div class="keegan-experience-legend" aria-label="Experience types shown on the map and story cards">
  <span class="keegan-type keegan-type--project">Designed for Living</span>
  <span class="keegan-type keegan-type--beyond">Beyond My Project</span>
  <span class="keegan-experience-legend__hint">Split-color pins indicate both types of stories at one stop.</span>
</div>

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
  window.keeganStops = [
    {
      name: "Kentucky, USA",
      country: "us",
      leg: "north-america",
      lat: 38.0406,
      lon: -84.5037,
      summary: "Starting Point",
      experiences: [],
      route: false
    },
    {
      name: "Tennessee, USA",
      country: "us",
      leg: "north-america",
      lat: 36.1627,
      lon: -86.7816,
      summary: "Starting Point",
      experiences: [
        {
          title: "Inside Tennessee’s Prosthetics Network",
          type: "project",
          url: "{{ '/keegan-traveling-fellowship/tennessee/' | relative_url }}",
          published: true
        }
      ],
      route: true
    },
    {
      name: "Iceland",
      country: "is",
      leg: "europe",
      lat: 64.1466,
      lon: -21.9426,
      summary: "August 25–27, 2026",
      experiences: [
        {
          title: "From Iceland, Around the World",
          type: "project",
          url: "{{ '/keegan-traveling-fellowship/iceland/' | relative_url }}",
          published: true
        }
      ],
      route: true
    },
    {
      name: "United Kingdom",
      country: "gb",
      leg: "europe",
      lat: 51.5074,
      lon: -0.1278,
      summary: "August 27 – September 8, 2026",
      experiences: [
        {
          title: "Prosthetic Care in the UK",
          type: "project",
          url: "{{ '/keegan-traveling-fellowship/united-kingdom/' | relative_url }}",
          published: true
        }
      ],
      route: true
    },
    {
      name: "Germany",
      country: "de",
      leg: "europe",
      lat: 52.52,
      lon: 13.405,
      summary: "September 8 – September 26, 2026",
      experiences: [
        {
          title: "Prosthetic Care Transcends Borders",
          type: "project",
          url: "{{ '/keegan-traveling-fellowship/germany/' | relative_url }}",
          published: true
        }
      ],
      route: true
    },
    {
      name: "Poland",
      country: "pl",
      leg: "europe",
      lat: 52.283,
      lon: 16.767,
      summary: "September 26 - October 3, 2026",
      experiences: [
        {
          title: "A Week of Conversation in Poland",
          type: "beyond",
          url: "{{ '/keegan-traveling-fellowship/poland/' | relative_url }}",
          published: true
        }
      ],
      route: true
    },
    {
      name: "Turkey",
      country: "tr",
      leg: "europe",
      lat: 36.7118,
      lon: 27.3912,
      summary: "October 3 – October 25, 2026",
      experiences: [
        {
          title: "Following a Lead in Turkey",
          type: "beyond",
          url: "{{ '/keegan-traveling-fellowship/turkey/' | relative_url }}",
          published: true
        }
      ],
      route: true
    },
    {
      name: "Morocco",
      country: "ma",
      leg: "africa",
      lat: 33.5731,
      lon: -7.5898,
      summary: "October 25 – December 8, 2026",
      experiences: [],
      route: true
    },
    {
      name: "Tunisia",
      country: "tn",
      leg: "africa",
      lat: 36.8190,
      lon: 10.1658,
      summary: "December 8 – December 31, 2026",
      experiences: [],
      route: true
    },
    {
      name: "Rwanda",
      country: "rw",
      leg: "africa",
      lat: -1.9441,
      lon: 30.0619,
      summary: "January 1 – TBD, 2027",
      experiences: [],
      route: true
    },
    {
      name: "Kenya",
      country: "ke",
      leg: "africa",
      lat: -1.2921,
      lon: 36.8219,
      summary: "TBD – February 16, 2027",
      experiences: [],
      route: true
    },
    {
      name: "Thailand",
      country: "th",
      leg: "asia",
      lat: 13.7563,
      lon: 100.5018,
      summary: "March 21 – TBD, 2027",
      experiences: [
        {
          title: "ISPO World Congress 2027",
          type: "project",
          url: "{{ '/keegan-traveling-fellowship/thailand/' | relative_url }}",
          published: true
        }
      ],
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
<script src="{{ '/assets/js/keegan-map.js' | relative_url }}"></script>
