import products from './data.js';
import displayProducts from './render.js';
import { typeRadioLogic, ratingInputLogic, categoryLogic } from './filters.js';
const productsDisplay = document.getElementById('productsDisplay');
const typeRadio = document.querySelectorAll('input[name]');
const ratingInput = document.getElementById('rating-input');
const ratingOutput = document.getElementById('rating-output');
const categoryCheckboxes = document.querySelectorAll('.category-checkbox');
const typeClear = document.getElementById('clear-btn');

displayProducts(products);
typeRadioLogic(products, typeRadio, displayProducts);
ratingInputLogic(ratingInput, ratingOutput, products, displayProducts);
categoryLogic(categoryCheckboxes, products, displayProducts);

typeClear.addEventListener('click', () => {
  typeRadio.forEach((cur) => (cur.checked = false));
  ratingInput.value = 0;
  ratingOutput.textContent = 0;
  categoryCheckboxes.forEach((cur) => (cur.checked = false));
  displayProducts(products);
});
