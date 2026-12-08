import { imageSources } from "./assets.js";

const priceFormat = new Intl.NumberFormat("ru-RU", {
  style: "currency",
  currency: "RUB",
  maximumFractionDigits: 0
});

export function renderCategories(select, products) {
  const categories = new Set(products.map(product => product.category));
  for (const category of categories) {
    select.add(new Option(category, category));
  }
}

function createCard(product) {
  const card = document.createElement("li");
  card.className = "product";

  const image = document.createElement("img");
  image.src = imageSources[product.image];
  image.alt = "";
  image.loading = "lazy";
  image.width = 480;
  image.height = 480;

  const details = document.createElement("div");
  details.className = "product-details";

  const category = document.createElement("p");
  category.className = "product-category";
  category.textContent = product.category;

  const title = document.createElement("h3");
  title.textContent = product.name;

  const price = document.createElement("p");
  price.className = "price";
  price.textContent = priceFormat.format(product.price);

  details.append(category, title, price);
  card.append(image, details);
  return card;
}

export function renderProducts(products, list, empty, count) {
  list.replaceChildren(...products.map(createCard));
  empty.hidden = products.length > 0;
  count.textContent = "Найдено: " + products.length;
}
