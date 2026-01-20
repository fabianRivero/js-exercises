const list = document.getElementById("list");
const add = document.getElementById("add");
const remove = document.getElementById("remove-all");
const entrance = document.getElementById("entrance");
const error = document.getElementById("error");

let items = []

function store() {
  localStorage.setItem("list", JSON.stringify(items));
}

function setNewItem(item) {
  const newItem = document.createElement("li");
  const work = document.createElement("p");
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = item.done;

  work.innerText = item.text;

  checkbox.addEventListener("change", () => {
    const i = items.findIndex(t => t.id === item.id);
    if (i !== -1) {
      items[i].done = checkbox.checked;
      store();
    }
  });

  newItem.appendChild(work);
  newItem.appendChild(checkbox);
  list.appendChild(newItem);
}


const savedList = JSON.parse(localStorage.getItem("list")) || [];

items = savedList;
items.forEach(item => setNewItem(item));

add.addEventListener("click", () => {
  const text = entrance.value.trim();

  if (!text) {
    error.innerText = "Debes escribir una tarea para poder añadirla.";
    return;
  }
  error.innerText = ""

  const newItem = {
    id: Date.now(),     
    text: text,
    hecho: false
  };

  items.push(newItem);
  setNewItem(newItem);
  store();

  entrance.value = "";
})

remove.addEventListener("click", () => {
  localStorage.removeItem("list");
  items = [];
  list.replaceChildren();
  error.innerText = "";
  entrance.value = "";
})

