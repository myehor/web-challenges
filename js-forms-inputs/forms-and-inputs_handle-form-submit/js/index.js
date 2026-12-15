console.clear();

const form = document.querySelector('[data-js="form"]');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const formData = new FormData(event.target);
  const data = Object.fromEntries(formData);

  console.log(data);

  const ageAndBadnessSum = +event.target.elements.age.value + +event.target.elements.badness.value;

  console.log(`The age-badness-sum of ${event.target.elements.firstName.value} is ${ageAndBadnessSum}`);

  form.reset();
  event.target.elements.firstName.focus();
});
