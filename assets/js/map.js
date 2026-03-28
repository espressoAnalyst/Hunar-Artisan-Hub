// center on Delhi by default
const map = L.map("map").setView([28.6139, 77.2090], 10);

// tiles
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

// keep markers in a LayerGroup so we can clear easily
const markersGroup = L.layerGroup().addTo(map);

let artisansData = [];

// fetch the JSON from the correct location (assets/data)
fetch("../data/artisans.json")
  .then(res => {
    if (!res.ok) throw new Error("Could not load artisans.json: " + res.status);
    return res.json();
  })
  .then(data => {
    artisansData = data;
    renderMarkers(artisansData);
  })
  .catch(err => {
    console.error(err);
    alert("Failed to load artisans data. Check browser console for details.");
  });

function renderMarkers(data) {
  // clear previous markers
  markersGroup.clearLayers();

  data.forEach(art => {
    // guard: ensure lat/lng exist
    if (!art.lat || !art.lng) return;

    const marker = L.marker([art.lat, art.lng]);

    const popupHtml = `
      <div style="min-width:200px">
        <strong>${art.name}</strong><br/>
        <em>Skill:</em> ${art.skill}<br/>
        <p style="margin:6px 0">${art.bio || ""}</p>
        ${art.contact ? `<a href="https://wa.me/91${art.contact}?text=${encodeURIComponent("Hello " + art.name + ", I found you on Hunar and would like to connect.")}" target="_blank">Contact on WhatsApp</a>` : ""}
      </div>
    `;

    marker.bindPopup(popupHtml);
    markersGroup.addLayer(marker);
  });

  // if there are markers, fit bounds so all are visible
  if (data.length) {
    const latlngs = data.filter(a => a.lat && a.lng).map(a => [a.lat, a.lng]);
    if (latlngs.length) map.fitBounds(latlngs, { padding: [40, 40] });
  }
}

// search/filter button hookup
document.getElementById("searchBtn").addEventListener("click", filterArtisans);

// filter function
function filterArtisans() {
  const searchText = document.getElementById("searchInput").value.trim().toLowerCase();
  const skill = document.getElementById("skillFilter").value;

  const filtered = artisansData.filter(a => {
    const matchesText =
      !searchText ||
      (a.name && a.name.toLowerCase().includes(searchText)) ||
      (a.skill && a.skill.toLowerCase().includes(searchText)) ||
      (a.bio && a.bio.toLowerCase().includes(searchText));
    const matchesSkill = !skill || a.skill === skill;
    return matchesText && matchesSkill;
  });

  renderMarkers(filtered);

  // if no results, show a small message (optional)
  if (filtered.length === 0) {
    alert("No artisans found for your search/filter.");
  }
}
