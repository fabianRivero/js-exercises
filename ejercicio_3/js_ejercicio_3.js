const input = document.getElementById("input");
const button = document.getElementById("button");
const list = document.getElementById("list");

function addToList() {
    const text = input.value;
    if (text.length > 0) {
        const container = document.createElement("div");
        const item = document.createElement("li");
        const erase = document.createElement("button"); 
        
        erase.innerText = "Eliminar";
        erase.className = "erase-button";
        erase.addEventListener("click", (e) => {
            list.removeChild(container)
        })

        item.innerText = text;

        container.appendChild(item);
        container.appendChild(erase);

        list.appendChild(container);        
    };
}

button.addEventListener("click", (e) => {
    addToList();
}) 