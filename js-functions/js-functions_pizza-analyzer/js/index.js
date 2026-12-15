console.clear();

const pizzaInput1 = document.querySelector('[data-js="pizza-input-1"]');
const pizza1 = document.querySelector('[data-js="pizza-1"]');
const pizzaInput2 = document.querySelector('[data-js="pizza-input-2"]');
const pizza2 = document.querySelector('[data-js="pizza-2"]');
const outputSection = document.querySelector('[data-js="output-section"]');

const output = document.querySelector('[data-js="output"]');

pizzaInput1.addEventListener("input", () => {
  // Write your code here
  let pizzaSize1 = Number(pizzaInput1.value);
  let pizzaSize2 = Number(pizzaInput2.value);

  calculatePizzaGain(pizzaSize1, pizzaSize2);
  updatePizzaDisplay(pizza1, pizzaSize1);
  updateOutputColor(pizzaSize1, pizzaSize2);
});

pizzaInput2.addEventListener("input", () => {
  // Write your code here
  let pizzaSize1 = Number(pizzaInput1.value);
  let pizzaSize2 = Number(pizzaInput2.value);

  calculatePizzaGain(pizzaSize1, pizzaSize2);
  updatePizzaDisplay(pizza2, pizzaSize2);
  updateOutputColor(pizzaSize1, pizzaSize2);
});

// Task 1: Define the function `calculatePizzaGain` here
function calculatePizzaGain(diameter1, diameter2) {
  let firstArea = (Math.PI * (diameter1 * diameter1)) / 4;
  let secondArea = (Math.PI * (diameter2 * diameter2)) / 4;
  let pizzaGainPercentage = ((secondArea - firstArea) / firstArea) * 100;

  output.textContent = Math.round(pizzaGainPercentage);
}

// Task 2: Define the function `updatePizzaDisplay` here
function updatePizzaDisplay(pizzaElement, newSize) {
  let newPizzaSize = newSize / 24 * 100;
  pizzaElement.style.width = `${newPizzaSize}px`;
}

// Task 3: Define the function `updateOutputColor` here
function updateOutputColor(size1, size2) {
  if (size1 > size2) {
    outputSection.style.backgroundColor = 'var(--red)';
  } else {
    outputSection.style.backgroundColor = 'var(--green)';
  }
}