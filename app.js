import { imageSources } from "./assets.js";
import { products } from "./data.js";
import { renderCategories, renderProducts } from "./ui.js";

const search = document.querySelector("#search");
const category = document.querySelector("#category");
const sort = document.querySelector("#sort");
const list = document.querySelector("#products");
const empty = document.querySelector("#empty");
const count = document.querySelector("#product-count");

function updateCatalog() {
  const query = search.value.trim().toLowerCase();
  const selectedCategory = category.value;
  const results = products.filter(product =>
    product.name.toLowerCase().includes(query) &&
    (!selectedCategory || product.category === selectedCategory)
  );

  if (sort.value === "asc") {
    results.sort((first, second) => first.price - second.price);
  } else if (sort.value === "desc") {
    results.sort((first, second) => second.price - first.price);
  }

  renderProducts(results, list, empty, count);
}

document.querySelector(".hero-image").src = imageSources.collection;
renderCategories(category, products);
search.addEventListener("input", updateCatalog);
category.addEventListener("change", updateCatalog);
sort.addEventListener("change", updateCatalog);
updateCatalog();
