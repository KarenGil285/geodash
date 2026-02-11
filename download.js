function downloadCurrentGeoJSON() {
  if (!currentGeoJSON) return;

  const rows = currentGeoJSON.features.map(f => f.properties);

  const worksheet = XLSX.utils.json_to_sheet(rows);
  const workbook = XLSX.utils.book_new();

  XLSX.utils.book_append_sheet(workbook, worksheet, "Datos");
  XLSX.writeFile(workbook, "datos_capa.xlsx");
}

function initDownloadButton() {
  document
    .getElementById("downloadBtn")
    .addEventListener("click", downloadCurrentGeoJSON);
}