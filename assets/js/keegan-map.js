document.addEventListener("DOMContentLoaded", () => {
  const mapEl = document.getElementById("keegan-map");
  const indexEl = document.getElementById("keegan-index");
  const filterBar = document.querySelector(".keegan-filter-bar");
  const stops = Array.isArray(window.keeganStops) ? window.keeganStops : [];
  const routeAnimationDuration = Number(mapEl?.dataset.routeDuration) || 4800;

  if (!mapEl || !indexEl || stops.length === 0 || typeof L === "undefined") {
    return;
  }

  const map = L.map("keegan-map", {
    worldCopyJump: true,
    scrollWheelZoom: false,
  });

  map.attributionControl.setPrefix(false);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 6,
    minZoom: 2,
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
  }).addTo(map);

  const markerLayer = L.layerGroup().addTo(map);
  const routeLayer = L.layerGroup().addTo(map);
  let routeAnimationFrame = null;

  const routeStops = stops.filter((s) => s.route !== false);
  const routeColor = "#111827";

  function entryUrl(stop) {
    return stop.published === true && typeof stop.url === "string"
      ? stop.url.trim()
      : "";
  }

  function escapeHtml(value) {
    return String(value ?? "").replace(/[&<>"']/g, (character) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    })[character]);
  }

  function makeMarkerIcon(order) {
    return L.divIcon({
      className: "keegan-pin",
      html: `
        <div style="
          width: 34px;
          height: 34px;
          border-radius: 999px;
          background: ${routeColor};
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 14px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.25);
          border: 2px solid white;
        ">${order}</div>
      `,
      iconSize: [34, 34],
      iconAnchor: [17, 17],
    });
  }

  function setActiveButton(activeLeg) {
    if (!filterBar) return;
    filterBar.querySelectorAll("button[data-leg]").forEach((button) => {
      const active = button.dataset.leg === activeLeg;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });
  }

  function getFilteredStops(activeLeg) {
    if (activeLeg === "overview") {
      return routeStops;
    }
    return routeStops.filter((stop) => stop.leg === activeLeg);
  }

  function pulseContainers() {
    mapEl.classList.add("is-updating");
    indexEl.classList.add("is-updating");

    setTimeout(() => {
      mapEl.classList.remove("is-updating");
      indexEl.classList.remove("is-updating");
    }, 180);
  }

  function flagImage(code, name) {
    if (!code) return "";
    return `<img src="https://flagcdn.com/w40/${escapeHtml(code)}.png" alt="${escapeHtml(name)} flag">`;
  }

  function renderIndex(filteredStops) {
    indexEl.innerHTML = "";

    if (filteredStops.length === 0) {
      indexEl.innerHTML = `
        <div class="keegan-empty">
          No stops have been added for this travel leg yet.
        </div>
      `;
      return;
    }

    filteredStops.forEach((stop, idx) => {
      const url = entryUrl(stop);
      const card = document.createElement(url ? "a" : "article");
      card.className = "keegan-card";
      if (url) card.href = url;

      card.innerHTML = `
        <div class="keegan-card__meta">
          <span class="flag">${flagImage(stop.country, stop.name)}</span>
          <span class="order">${idx + 1}</span>
        </div>
        <h3>${escapeHtml(stop.name)}</h3>
        <p>${escapeHtml(stop.summary || "")}</p>
        ${url ? "" : '<p class="keegan-card__upcoming">Coming soon</p>'}
      `;

      indexEl.appendChild(card);
    });
  }

  function routeStyle() {
    return {
      color: routeColor,
      weight: 3,
      opacity: 0.65,
      dashArray: "6,8",
      lineCap: "round",
    };
  }

  function drawRoute(latlngs) {
    if (latlngs.length < 2) return;

    const points = latlngs.map((latlng) => map.latLngToLayerPoint(latlng));
    const segments = points.slice(1).map((point, index) => {
      const start = points[index];
      return {
        start,
        end: point,
        length: start.distanceTo(point),
      };
    });
    const pathLength = segments.reduce(
      (total, segment) => total + segment.length,
      0
    );
    const line = L.polyline([latlngs[0]], routeStyle()).addTo(routeLayer);
    const duration = routeAnimationDuration;
    let startTime;

    function animate(timestamp) {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      let remaining = pathLength * progress;
      const visibleLatLngs = [latlngs[0]];

      for (let index = 0; index < segments.length; index += 1) {
        const segment = segments[index];

        if (remaining >= segment.length) {
          visibleLatLngs.push(latlngs[index + 1]);
          remaining -= segment.length;
          continue;
        }

        if (remaining > 0 && segment.length > 0) {
          const ratio = remaining / segment.length;
          const currentPoint = L.point(
            segment.start.x + (segment.end.x - segment.start.x) * ratio,
            segment.start.y + (segment.end.y - segment.start.y) * ratio
          );
          visibleLatLngs.push(map.layerPointToLatLng(currentPoint));
        }
        break;
      }

      line.setLatLngs(visibleLatLngs);

      if (progress < 1) {
        routeAnimationFrame = window.requestAnimationFrame(animate);
      } else {
        line.setLatLngs(latlngs);
        routeAnimationFrame = null;
      }
    }

    routeAnimationFrame = window.requestAnimationFrame(animate);
  }

  function renderMap(activeLeg, animate = false) {
    const filteredStops = getFilteredStops(activeLeg);

    if (routeAnimationFrame !== null) {
      window.cancelAnimationFrame(routeAnimationFrame);
      routeAnimationFrame = null;
    }
    markerLayer.clearLayers();
    routeLayer.clearLayers();

    if (animate) pulseContainers();

    const latlngs = filteredStops.map((stop, idx) => {
      const latlng = [stop.lat, stop.lon];
      const url = entryUrl(stop);
      const name = escapeHtml(stop.name);
      const marker = L.marker(latlng, {
        icon: makeMarkerIcon(idx + 1),
        title: stop.name,
      }).addTo(markerLayer);

      marker.bindPopup(`
        <strong>${idx + 1}. ${name}</strong><br/>
        ${url
          ? `<a href="${escapeHtml(url)}" aria-label="View entry for ${name}">View entry</a>`
          : "<span>Coming soon</span>"}
      `);

      return latlng;
    });

    if (activeLeg === "overview" || latlngs.length === 0) {
      map.setView([20, 0], 2);
    } else {
      map.fitBounds(latlngs, { padding: [40, 40] });
    }

    if (animate && latlngs.length > 1) {
      routeAnimationFrame = window.requestAnimationFrame(() => drawRoute(latlngs));
    }

    renderIndex(filteredStops);
    setActiveButton(activeLeg);
  }

  renderMap("overview", false);

  const routeObserver = new IntersectionObserver(
    (entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      drawRoute(routeStops.map((stop) => [stop.lat, stop.lon]));
      routeObserver.disconnect();
    },
    {
      threshold: 0.02,
      rootMargin: "0px 0px -15% 0px",
    }
  );

  routeObserver.observe(mapEl);

  if (filterBar) {
    filterBar.addEventListener("click", (event) => {
      const button = event.target.closest("button[data-leg]");
      if (!button) return;
      // A filter can be selected before the map first scrolls into view.
      routeObserver.disconnect();
      renderMap(button.dataset.leg, true);
    });
  }

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      });
    },
    {
      threshold: 0.02,
      rootMargin: "0px 0px -30% 0px"
    }
  );

  document
    .querySelectorAll(".keegan-reveal")
    .forEach((element) => revealObserver.observe(element));
});
