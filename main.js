document.addEventListener("DOMContentLoaded", () => {
  initMap();

  initSlider((value) => {
    loadGeoJSON(value);
  });

  initDownloadButton();
});