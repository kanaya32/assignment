const btn = document.getElementById("btn");
const timeEl = document.getElementById("time");
const resultEl = document.getElementById("result");
let startTime = 0;
let timerId = null;

btn.addEventListener("click", () => {
  if (timerId === null) {
    startTime = Date.now();
    resultEl.textContent = "";
    btn.textContent = "ストップ";
    timerId = setInterval(() => {
      timeEl.textContent = ((Date.now() - startTime) / 1000).toFixed(2);
    }, 10);
  } else {
    clearInterval(timerId);
    timerId = null;
    const t = (Date.now() - startTime) / 1000;
    timeEl.textContent = t.toFixed(2);
    const diff = Math.abs(t - 15).toFixed(2);
    resultEl.textContent = diff === "0.00" ? "ぴったり!" : `15秒との差: ${diff}秒`;
    btn.textContent = "もう一回";
  }
});
