import { PRODUCTS } from "./store.js";

const FEATURED = PRODUCTS.slice(0, 5); // First 5 products as featured

const els = {
    img: document.getElementById("carouselImage"),
    title: document.getElementById("carouselTitle"),
    price: document.getElementById("carouselPrice"),
    link: document.getElementById("carouselLink"),
    prev: document.querySelector(".carousel .prev"),
    next: document.querySelector(".carousel .next"),
    dots: document.getElementById("carouselDots"),
};

let index = 0;
let timerId = null;
const AUTOPLAY_MS = 4000; // 4 seconds

function money(n) {
    return `$${Number(n).toFixed(2)}`;
}

//build the small clickable dots below the slide
//the active slides dot gets the "is-active" class so its highlighted.

function renderDots() {
    if (!els.dots) return;
    els.dots.innerHTML = "";
    FEATURED.forEach((_, i) => {
        const dot = document.createElement("div");
        )
}