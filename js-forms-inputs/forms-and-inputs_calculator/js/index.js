console.clear();

const form = document.querySelector('[data-js="form"]');
const resultOutput = document.querySelector('[data-js="result"]');

function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  return a / b;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  let result;

  // --v-- write your code here --v--
  if (event.target.elements.operator.value === 'addition') {
     result = add(+event.target.elements.numberA.value, +event.target.elements.numberB.value);
  } else if (event.target.elements.operator.value === 'subtraction') {
    result = subtract(+event.target.elements.numberA.value, +event.target.elements.numberB.value);
  } else if (event.target.elements.operator.value === 'multiplication') {
    result = multiply(+event.target.elements.numberA.value, +event.target.elements.numberB.value);
  } else {
    result = divide(+event.target.elements.numberA.value, +event.target.elements.numberB.value);
  }

  resultOutput.textContent = result;
});
