let container = document.querySelector(".container");
let root = document.documentElement;
let containerWidth = container.clientWidth;
let containerHeight = container.clientHeight;

let boxSizeInput = document.querySelector(".box-size-range");
let delayInput = document.querySelector(".delay-range");
let boxSizeText = document.querySelector(".label .box-size");
let delayText = document.querySelector(".label .delay-text");
let form = document.querySelector("#myform");

boxSizeInput.addEventListener("input", (e) => {
  boxSizeText.textContent = `${e.target.value} px`;
});
delayInput.addEventListener("input", (e) => {
  delayText.textContent = `${e.target.value} px`;
});

let value1;
let divSize = 20;
let delay = 1;

function divMaker(dc) {
  container.innerHTML = "";

  for (let i = 0; i < dc; i++) {
    let div = document.createElement("div");
    div.classList.add("inner-block");
    div.dataset.index = i;
    container.appendChild(div);
  }

  let innerBlocks = container.querySelectorAll(".inner-block");
}

let columnCount = Math.floor(containerWidth / divSize);
let rowCount = Math.floor(containerHeight / divSize);
let divCount = columnCount * rowCount;

divMaker(divCount);

boxSizeInput.addEventListener("input", (e) => {
  e.preventDefault();

  divSize = e.target.value;

  root.style.setProperty("--div-size", `${divSize}px`);

  columnCount = Math.floor(containerWidth / divSize);
  rowCount = Math.floor(containerHeight / divSize);

  divCount = columnCount * rowCount;
  // console.log(divCount);

  divMaker(divCount);
});
delayInput.addEventListener("input", (e) => {
  delay = e.target.value;
  divMaker(divCount);
});

console.log(container.children.length);
container.addEventListener("mouseover", (e) => {
  if (container.children.length === 0) return;
  let block = e.target;
  block.style.opacity = 1;
  block.style.backgroundColor = "black";

  setTimeout(() => {
    block.style.opacity = 0;
  }, delay * 1000);
});
