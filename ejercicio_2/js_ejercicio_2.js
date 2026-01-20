const number = document.getElementById("number");
const button = document.getElementById("button");

let num = 0;
number.innerText = num;

function contarClick() {
    num = num + 1;
    number.innerText = num;
}

button.addEventListener("click", (e) => {
    contarClick()
}) 