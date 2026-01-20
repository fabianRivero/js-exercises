const input = document.getElementById("input");
const list = document.getElementById("list");

const words = ["Perro", "Gato", "Pez", "Persona", "Goma"];

for (let item of words) {
    const listItem = document.createElement("li");
    listItem.innerText = item;
    list.appendChild(listItem);
};

function show(arr) {
  list.innerHTML = "";
  arr.forEach(w => {
    list.innerHTML += `<li>${w}</li>`;
  });
}

input.addEventListener("input", (e) => {
    const text = input.value.toLowerCase();

    const filtered = words.filter(word =>
        word.toLowerCase().includes(text)
    );

    show(filtered)
})