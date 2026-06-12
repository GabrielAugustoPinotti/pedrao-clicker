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
const upgradePrecoEl1 = document.getElementById("upgrade-preco-1");
const upgradePrecoEl2 = document.getElementById("upgrade-preco-2");
const upgradePrecoEl3 = document.getElementById("upgrade-preco-3");
const upgradePrecoEl4 = document.getElementById("upgrade-preco-4");
const upgradePrecoEl5 = document.getElementById("upgrade-preco-5");
const upgradePrecoEl6 = document.getElementById("upgrade-preco-6");

let count = 0;
let valorclique = 1;
let upgradeCount1 = 0;
let upgradeCount2 = 0;
let upgradeCount3 = 0;
let upgradeCount4 = 0;
let upgradeCount5 = 0;
let upgradeCount6 = 0;
let upgradePreco1 = 10;
let upgradePreco2 = 45;
let upgradePreco3 = 100;
let upgradePreco4 = 500;
let upgradePreco5 = 1000;
let upgradePreco6 = 50000;

document.getElementById("PoderdeClique").textContent = "Poder de clique: " + valorclique;

button.addEventListener("click", () => {
  count += valorclique;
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
  if (count >= upgradePreco1) {
    count -= upgradePreco1;
    upgradePreco1 = Math.floor(upgradePreco1 * 1.2);
    if (upgradePrecoEl1)
      upgradePrecoEl1.textContent = upgradePreco1 + " Dinheiros";
    upgradeCount1 += 1;
    valorclique += 1;
    document.getElementById("PoderdeClique").textContent = "Poder de clique: " + valorclique;
    countEl.textContent = count;
    upgradeCountEl1.textContent = upgradeCount1;
  }
});

upgradeButton2.addEventListener("click", () => {
  if (count >= upgradePreco2) {
    count -= upgradePreco2;
    upgradePreco2 = Math.floor(upgradePreco2 * 1.2);
    if (upgradePrecoEl2)
      upgradePrecoEl2.textContent = upgradePreco2 + " Dinheiros";
    upgradeCount2 += 1;
    valorclique += 4;
    document.getElementById("PoderdeClique").textContent = "Poder de clique: " + valorclique;
    countEl.textContent = count;
    upgradeCountEl2.textContent = upgradeCount2;
  }
});

upgradeButton3.addEventListener("click", () => {
  if (count >= upgradePreco3) {
    count -= upgradePreco3;
    upgradePreco3 = Math.floor(upgradePreco3 * 1.2);
    if (upgradePrecoEl3)
      upgradePrecoEl3.textContent = upgradePreco3 + " Dinheiros";
    upgradeCount3 += 1;
    valorclique += 7;
    document.getElementById("PoderdeClique").textContent = "Poder de clique: " + valorclique;
    countEl.textContent = count;
    upgradeCountEl3.textContent = upgradeCount3;
  }
});

upgradeButton4.addEventListener("click", () => {
  if (count >= upgradePreco4) {
    count -= upgradePreco4;
    upgradePreco4 = Math.floor(upgradePreco4 * 1.2);
    if (upgradePrecoEl4)
      upgradePrecoEl4.textContent = upgradePreco4 + " Dinheiros";
    upgradeCount4 += 1;
    valorclique += 10;
    document.getElementById("PoderdeClique").textContent = "Poder de clique: " + valorclique;
    countEl.textContent = count;
    upgradeCountEl4.textContent = upgradeCount4;
  }
});

upgradeButton5.addEventListener("click", () => {
  if (count >= upgradePreco5) {
    count -= upgradePreco5;
    upgradePreco5 = Math.floor(upgradePreco5 * 1.2);
    if (upgradePrecoEl5)
      upgradePrecoEl5.textContent = upgradePreco5 + " Dinheiros";
    upgradeCount5 += 1;
    valorclique += 15;
    document.getElementById("PoderdeClique").textContent = "Poder de clique: " + valorclique;
    countEl.textContent = count;
    upgradeCountEl5.textContent = upgradeCount5;
  }
});

upgradeButton6.addEventListener("click", () => {
  if (count >= upgradePreco6) {
    count -= upgradePreco6;
    upgradePreco6 = Math.floor(upgradePreco6 * 1.2);
    if (upgradePrecoEl6)
      upgradePrecoEl6.textContent = upgradePreco6 + " Dinheiros";
    upgradeCount6 += 1;
    valorclique += 60;
    document.getElementById("PoderdeClique").textContent = "Poder de clique: " + valorclique;
    countEl.textContent = count;
    upgradeCountEl6.textContent = upgradeCount6;
  }
});

//entendi errado o trabalho KKKKKKKKKK

//function getPassiveInconme() {
//return upgradeCount1 * 1
//+ upgradeCount2 * 5
//+ upgradeCount3 * 10
//+ upgradeCount4 * 50
//+ upgradeCount5 * 100
//+ upgradeCount6 * 500;
//}

//setInterval(() => {
//const passiveIncome = getPassiveInconme();
//count += passiveIncome;
//countEl.textContent = count;
//}, 1000);
