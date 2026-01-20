const password = document.getElementById("password");
const error = document.getElementById("error");
const create = document.getElementById("create");

const letters =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZ" +
  "abcdefghijklmnopqrstuvwxyz" +
  "0123456789" +
  "!@#$%&" 
  ;

password.addEventListener("input", () => {
  if (password.value.length < 4) {
    error.innerText = "La contraseña debe tener por lo menos 4 carácteres."
  } else {
    error.innerText = ""
  }
})

create.addEventListener("click", () => {
  let res = "";

  for (let i = 0; i < 10; i++) {
    const index = Math.floor(Math.random() * letters.length);
    res += letters[index];
  }

  password.value = res;
})
