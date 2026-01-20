const text = document.getElementById("text");
const words = document.getElementById("words");
const letters = document.getElementById("letters");

words.innerText = 0;
letters.innerText = 0;

text.addEventListener("input", () => {
  let totalLetters = 0;
  let totalWords = 0;
  words.innerText = totalWords;
  letters.innerText = totalLetters;

  const fullText = text.value;

  const wordsArray = fullText.split(" ");

  totalWords = wordsArray.length;

  for (let word of wordsArray) {
    totalLetters += word.length
  }

  letters.innerText = totalLetters;

  if (text.value.length === 0){
    words.innerText = 0;  
  } else {
    words.innerText = totalWords;
  }
})

