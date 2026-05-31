const map = L.map('map').setView([51.505, -0.09], 13);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
  maxZoom: 19,
}).addTo(map);

let marker = null;

async function searchPlace(query) {
  const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(query)}&format=json&limit=1`;
  const res = await fetch(url, { headers: { 'Accept-Language': 'en' } });
  const data = await res.json();

  if (!data.length) {
    alert('Place not found.');
    return;
  }

  const { lat, lon, display_name } = data[0];
  const latlng = [parseFloat(lat), parseFloat(lon)];

  map.setView(latlng, 14);

  if (marker) marker.remove();
  marker = L.marker(latlng).addTo(map).bindPopup(display_name).openPopup();
}

document.getElementById('search-btn').addEventListener('click', () => {
  const query = document.getElementById('search-input').value.trim();
  if (query) searchPlace(query);
});

document.getElementById('search-input').addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    const query = e.target.value.trim();
    if (query) searchPlace(query);
  }
});
