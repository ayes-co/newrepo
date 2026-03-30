let time = 0;
let interval;

function start() {
  if (!interval) {
    interval = setInterval(() => {
      time++;
      document.getElementById("time").innerText = formatTime(time);
    }, 1000);
  }
}

function stop() {
  clearInterval(interval);
  interval = null;
}

function reset() {
  clearInterval(interval);
  interval = null;
  time = 0;
  document.getElementById("time").innerText = "00:00:00";
}

function formatTime(t) {
  let hrs = Math.floor(t / 3600);
  let mins = Math.floor((t % 3600) / 60);
  let secs = t % 60;

  return `${pad(hrs)}:${pad(mins)}:${pad(secs)}`;
}

function pad(n) {
  return n < 10 ? "0" + n : n;
}