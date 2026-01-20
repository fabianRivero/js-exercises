const start = document.getElementById("start");
const pause = document.getElementById("pause");
const reset = document.getElementById("reset");
const clock = document.getElementById("clock");

let ms = 0;
let s = 0;
let m = 0;
let interval = null;


function format() {
  const mm = m.toString().padStart(2, "0");
  const ss = s.toString().padStart(2, "0");
  const mss = ms.toString().padStart(2, "0");
  clock.textContent = `${mm}:${ss}:${mss}`;
}

function startTimer() {
  if (interval !== null) return;

  interval = setInterval(() => {
    ms += 10;

    if (ms >= 1000) {
      ms = 0;
      s++;
    }

    if (s >= 60) {
      s = 0;
      m++;
    }

    format();
  }, 10);
}

start.addEventListener("click", startTimer);

pause.addEventListener("click", () => {
  clearInterval(interval);
  interval = null;
});

reset.addEventListener("click", () => {
  clearInterval(interval);
  interval = null;
  ms = 0;
  s = 0;
  m = 0;
  format();
});

format();