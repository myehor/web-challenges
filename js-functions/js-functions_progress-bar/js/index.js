console.clear();

const body = document.querySelector('[data-js="body"]');
const progressBar = document.querySelector('[data-js="progress-bar"]');

function calculateScrollPercentage() {
  let maxScroll = body.clientHeight - window.innerHeight;
  let scrollPercentage = window.scrollY * 100 / maxScroll;

  return scrollPercentage;
}

document.addEventListener('scroll', (event) => {
  let progressBarWidth = calculateScrollPercentage();
  progressBar.style.width = `${progressBarWidth}%`;
});
