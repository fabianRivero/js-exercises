const body = document.getElementById("body");
const button = document.getElementById("button");

function colorAleatorio() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return `rgb(${r}, ${g}, ${b})`;
}

button.addEventListener("click", () => {
  body.style.backgroundColor = colorAleatorio();
});