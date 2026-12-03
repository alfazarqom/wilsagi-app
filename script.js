// WILSAGI — vanilla JavaScript entry point.
// Keep this file dependency-free; add page interactions here.

"use strict";

const yearElement = document.querySelector("#current-year");

if (yearElement) {
  yearElement.textContent = String(new Date().getFullYear());
}