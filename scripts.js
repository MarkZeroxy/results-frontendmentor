// ========== COUNTER FUNCTION ==========
function animateCounter(element, target, duration = 2000) {
  let start = 0;
  let increment = target / (duration / 16); // ~60fps
  let counter = setInterval(() => {
    start += increment;
    if (start >= target) {
      start = target;
      clearInterval(counter);
    }
    element.textContent = Math.floor(start);
  }, 16);
}

document.addEventListener("DOMContentLoaded", () => {
  const mainScore = document.querySelector(".score h1");
  if (mainScore) {
    let target = parseInt(mainScore.textContent);
    mainScore.textContent = "0";
    animateCounter(mainScore, target, 2000);
  }

  document.querySelectorAll(".right-side span:first-child").forEach((el) => {
    let target = parseInt(el.textContent);
    el.textContent = "0";
    animateCounter(el, target, 1500);
  });

  
});
