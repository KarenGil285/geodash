let map;
let geoLayer = null;
let currentGeoJSON = null;

const geoFiles = [
  "map1.geo.json",
  "map2.geo.json",
  "map3.geo.json"
];

function initMap() {
  map = L.map("map").setView([4.65, -74.1], 11);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "OSM"
  }).addTo(map);

  loadGeoJSON(0);
}

function loadGeoJSON(index) {
  fetch(geoFiles[index])
    .then(res => res.json())
    .then(data => {
      currentGeoJSON = data;

      if (geoLayer) {
        map.removeLayer(geoLayer);
      }

      geoLayer = L.geoJSON(data).addTo(map);
      map.fitBounds(geoLayer.getBounds());
    });
}