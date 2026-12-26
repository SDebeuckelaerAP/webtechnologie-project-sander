const leafletBase = "https://" + "unpkg.com" + "/leaflet@1.9.4/dist/";

const leafletCss = document.createElement("link");
leafletCss.rel = "stylesheet";
leafletCss.href = leafletBase + "leaflet.css";
document.head.appendChild(leafletCss);

const leafletScript = document.createElement("script");
leafletScript.src = leafletBase + "leaflet.js";
leafletScript.addEventListener("load", initMap);
document.head.appendChild(leafletScript);

function initMap() {
  const storeLocations = [
    {
      name: "VRM Vault — Noorderplaats",
      address: "Noorderplaats 2, 2000 Antwerpen",
      coords: [51.2299, 4.4161]
    },
    {
      name: "VRM Vault — Meir",
      address: "Meir 48, 2000 Antwerpen",
      coords: [51.2185, 4.4055]
    }
  ];

  const map = L.map("map").setView([51.2242, 4.4108], 14);

  const tileUrl = "https://" + "tile.openstreetmap.org" + "/{z}/{x}/{y}.png";
  L.tileLayer(tileUrl, {
    maxZoom: 19,
    attribution: "&copy; OpenStreetMap"
  }).addTo(map);

  const storeIcon = L.icon({
    iconUrl: "./assets/Logo.png",
    iconSize: [42, 42],
    iconAnchor: [21, 42],
    popupAnchor: [0, -42]
  });

  for (const location of storeLocations) {
    L.marker(location.coords, { icon: storeIcon })
      .addTo(map)
      .bindPopup(`<strong>${location.name}</strong><br>${location.address}`);
  }
}

const contactForm = document.getElementById("contactForm");
const confirmationMessage = document.getElementById("confirmationMessage");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  contactForm.classList.add("hidden");
  confirmationMessage.classList.remove("hidden");
});
