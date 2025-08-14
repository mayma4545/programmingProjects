document.addEventListener('DOMContentLoaded', () => {
  const stations = ["MACTAN", "ABORLAN", "BOHOL RADAR", "BORONGAN", "BUSUANGA RADAR", "CATBALOGAN",
     "CORON", "CUYO", "DAUIS", "DUMAGUETE", "GUIUAN", "ILOILO", "KALIBO", "LA GRANJA","MAMBUSAO", "MAASIN"
     , "PUERTO PRINCESA", "QUEZON", "ROXAS", "SAN JOSE", "SIQUIJOR", "TACLOBAN", "VSU BAYBAY",];

  // Dynamically populate the station dropdown if it exists
  const stationSelect = document.getElementById('station-select');
  if (stationSelect) {
    stations.forEach(station => {
      const option = document.createElement('option');
      option.value = station;
      option.textContent = station;
      stationSelect.appendChild(option);
    });
    // Optionally set default
    stationSelect.value = stations[0];
  }

  // Intercept section link clicks to always send the correct station and event type
  document.querySelectorAll('.section-link').forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const base = link.href.split('?')[0];
      let station = '';
      if (stationSelect) {
        station = encodeURIComponent(stationSelect.value);
      }
      window.location.href = base + '?station=' + station;
    });
  });

  // Intercept activity/event card clicks on section pages (e.g., forecasting.html)
  document.querySelectorAll('.activity-link').forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      // Get station from URL (if present)
      const urlParams = new URLSearchParams(window.location.search);
      const station = urlParams.get('station') || '';
      // Get section from a data attribute or URL (if present)
      const section = link.dataset.section || urlParams.get('section') || '';
      // Get event type from the link text or data attribute
      const type = encodeURIComponent(link.textContent.trim());
      const base = link.href.split('?')[0];
      let url = base + '?station=' + encodeURIComponent(station);
      if (section) url += '&section=' + encodeURIComponent(section);
      url += '&type=' + type;
      window.location.href = url;
    });
  });
});
