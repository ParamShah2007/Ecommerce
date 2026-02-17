export function typeRadioLogic(products, typeRadio, displayProducts) {
  typeRadio.forEach((currentRadio) => {
    currentRadio.addEventListener('change', (e) => {
      const selectedType = e.target.value;
      const filteredData = products.filter((p) => p.types === selectedType);
      displayProducts(filteredData);
    });
  });
}

export function ratingInputLogic(
  ratingInput,
  ratingOutput,
  products,
  displayProducts
) {
  ratingInput.addEventListener('change', (e) => {
    const currentValue = Number(e.target.value);
    ratingOutput.innerText = currentValue;
    const filterProducts = products.filter((p) => p.rating >= currentValue);
    displayProducts(filterProducts);
  });
}

export function categoryLogic(categoryCheckboxes, products, displayProducts) {
  categoryCheckboxes.forEach((current) => {
    current.addEventListener('change', () => {
      const selectedCheckboxes = [];
      categoryCheckboxes.forEach((currentCheckbox) => {
        if (currentCheckbox.checked) {
          selectedCheckboxes.push(currentCheckbox.value);
        }
      });
      if (selectedCheckboxes.length === 0) {
        displayProducts(products);
        return;
      }
      const filteredProducts = products.filter((currentProduct) => {
        return selectedCheckboxes.includes(currentProduct.category);
      });
      displayProducts(filteredProducts);
    });
  });
}
