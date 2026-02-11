function initSlider(onChangeCallback) {
  const slider = document.getElementById("slider");
  const sliderValue = document.getElementById("sliderValue");

  slider.addEventListener("input", () => {
    const value = parseInt(slider.value);
    sliderValue.innerText = "Capa " + (value + 1);
    onChangeCallback(value);
  });
}