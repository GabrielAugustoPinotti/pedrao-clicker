const button = document.getElementById("clicker-button");
const countEl = document.getElementById("click-count");
const upgradeButton1 = document.getElementById("upgrade-1");
const upgradeCountEl1 = document.getElementById("upgrade-count-1");
const upgradeButton2 = document.getElementById("upgrade-2");
const upgradeCountEl2 = document.getElementById("upgrade-count-2");
const upgradeButton3 = document.getElementById("upgrade-3");
const upgradeCountEl3 = document.getElementById("upgrade-count-3");
const upgradeButton4 = document.getElementById("upgrade-4");
const upgradeCountEl4 = document.getElementById("upgrade-count-4");
const upgradeButton5 = document.getElementById("upgrade-5");
const upgradeCountEl5 = document.getElementById("upgrade-count-5");
const upgradeButton6 = document.getElementById("upgrade-6");
const upgradeCountEl6 = document.getElementById("upgrade-count-6");

let count = 0;
let upgradeCount1 = 0;
let upgradeCount2 = 0;
let upgradeCount3 = 0;
let upgradeCount4 = 0;
let upgradeCount5 = 0;
let upgradeCount6 = 0;

button.addEventListener("click", () => {
  count += 1;
  countEl.textContent = count;
});

button.addEventListener("pointerdown", () => {
  button.classList.add("clicked");
  setTimeout(() => button.classList.remove("clicked"), 120);
});

button.addEventListener("pointerleave", () => {
  button.classList.remove("clicked");
});

button.addEventListener("pointerup", () => {
  button.classList.remove("clicked");
});
 
upgradeButton1.addEventListener("click", () => {
  if (count >= 10) {
    count -= 10;
    upgradeCount1 += 1;
    countEl.textContent = count;
    upgradeCountEl1.textContent = upgradeCount1;
  }
});

upgradeButton2.addEventListener("click", () => {
  if (count >= 45) {
    count -= 45;
    upgradeCount2 += 1;
    countEl.textContent = count;
    upgradeCountEl2.textContent = upgradeCount2;
  }
});

upgradeButton3.addEventListener("click", () => {
  if (count >= 100) {
    count -= 100;
    upgradeCount3 += 1;
    countEl.textContent = count;
    upgradeCountEl3.textContent = upgradeCount3;
  }
});

upgradeButton4.addEventListener("click", () => {
  if (count >= 500) {
    count -= 500;
    upgradeCount4 += 1;
    countEl.textContent = count;
    upgradeCountEl4.textContent = upgradeCount4;
  }
});

upgradeButton5.addEventListener("click", () => {
  if (count >= 1000) {
    count -= 1000;
    upgradeCount5 += 1;
    countEl.textContent = count;
    upgradeCountEl5.textContent = upgradeCount5;
  }
});

upgradeButton6.addEventListener("click", () => {
  if (count >= 5000) {
    count -= 5000;
    upgradeCount6 += 1;
    countEl.textContent = count;
    upgradeCountEl6.textContent = upgradeCount6;
  }
});

function getPassiveInconme() {
    return upgradeCount1 * 1
        + upgradeCount2 * 5
        + upgradeCount3 * 10
        + upgradeCount4 * 50
        + upgradeCount5 * 100
        + upgradeCount6 * 500;
}

setInterval(() => {
    const passiveIncome = getPassiveInconme();
    count += passiveIncome;
    countEl.textContent = count;
}, 1000);