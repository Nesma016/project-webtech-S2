// Coördinaten (pas aan naar jouw locatie)
var lat = 50.8503;
var lng = 4.3517;

// Kaart maken
var map = L.map('map').setView([lat, lng], 13);

// Kaarttegels (OpenStreetMap)
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; OpenStreetMap'
}).addTo(map);

// Custom icon (jouw afbeelding)
var mapIcon = L.icon({
    iconUrl: './assets/logo.jpeg',
    iconSize: [40, 40],
    iconAnchor: [20, 40],
    popupAnchor: [0, -40]
});

// ✅ HIER gebruik je het icon
var marker = L.marker([lat, lng], {
    icon: mapIcon
}).addTo(map);


// Popup bij klik op kaart
var popup = L.popup();

function onMapClick(e) {
    popup
        .setLatLng(e.latlng)
        .setContent("Je klikte op: " + e.latlng.toString())
        .openOn(map);
}

map.on('click', onMapClick);