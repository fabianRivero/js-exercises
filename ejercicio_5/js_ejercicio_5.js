const num1 = document.getElementById("num1");
const num2 = document.getElementById("num2");
const sum = document.getElementById("sum");
const res = document.getElementById("res");
const mul = document.getElementById("mul");
const div = document.getElementById("div");
const result = document.getElementById("result");

function condition(procedure){
  const num1Str = num1.value.trim();
  const num2Str = num2.value.trim();

  const num1Value = Number(num1Str);
  const num2Value = Number(num2Str);

  if (num1Str !== "" && num2Str !== "" && !Number.isNaN(num1Value) && !Number.isNaN(num2Value)) {
    procedure(num1Value, num2Value);
  } else {
    result.textContent = "Debes ingresar solo numeros en la calculadora.";
  }
}

function suma(num1, num2){
  const res = num1 + num2;
  result.textContent = res;
}

function rest(num1, num2){
  const res = num1 - num2;
  result.textContent = res;
}

function multiplicate(num1, num2){
  const res = num1 * num2;
  result.textContent = res;
}

function divide(num1, num2){
  if (num2 === 0) {
    const res = "No es posible dividir entre 0"
    result.textContent = res;
  } else {
    const res = num1 / num2;
    result.textContent = res;
  }
}

sum.addEventListener("click", () => condition(suma))    

res.addEventListener("click", () => condition(rest))

mul.addEventListener("click", () => condition(multiplicate))

div.addEventListener("click", () => condition(divide))

