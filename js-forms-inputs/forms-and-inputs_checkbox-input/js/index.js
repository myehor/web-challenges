console.clear();

const form = document.querySelector('[data-js="form"]');
const tosError = document.querySelector('[data-js="tos-error"]');
const tosCheckbox = document.querySelector('[data-js="tos"]');
const submitMessage = document.querySelector('[data-js="success"]');

function hideTosError() {
  tosError.setAttribute("hidden", "");
}

function showTosError() {
  tosError.removeAttribute("hidden");
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  // --v-- write your code here --v--
  if (event.target.elements.tos.checked) {
    hideTosError();
    submitMessage.removeAttribute('hidden');
  } else {
    showTosError();
    submitMessage.setAttribute('hidden');
  }
});

tosCheckbox.addEventListener("change", (event) => {
  if (event.target.checked) {
    hideTosError();
  } else {
    showTosError();
  }
});

