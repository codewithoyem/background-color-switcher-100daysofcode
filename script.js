const btn = document.getElementById("switch-btn");
const colorCode = document.getElementById("color-code");

function getRandomColor() {
  const hex = Math.floor(Math.random() * 0xffffff).toString(16);
  return `#${hex.padStart(6, "0")}`;
}

btn.addEventListener("click", () => {
  const color = getRandomColor();
  document.body.style.backgroundColor = color;
  colorCode.textContent = color;
});
