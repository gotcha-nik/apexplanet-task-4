const products = [
  { name: "Smartphone", category: "electronics", price: 599, rating: 4.5 },
  { name: "Laptop", category: "electronics", price: 899, rating: 4.7 },
  { name: "T-Shirt", category: "clothing", price: 29, rating: 4.0 },
  { name: "Novel Book", category: "books", price: 15, rating: 4.8 },
  { name: "Headphones", category: "electronics", price: 199, rating: 4.3 },
  { name: "Jeans", category: "clothing", price: 49, rating: 4.1 },
  { name: "Textbook", category: "books", price: 60, rating: 4.4 }
];

const productGrid = document.getElementById("productGrid");
const categoryFilter = document.getElementById("categoryFilter");
const sortOption = document.getElementById("sortOption");

function displayProducts(filteredProducts) {
  productGrid.innerHTML = "";

  filteredProducts.forEach(p => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <h3>${p.name}</h3>
      <p><strong>Category:</strong> ${p.category}</p>
      <p><strong>Price:</strong> ₹${p.price}</p>
      <p><strong>Rating:</strong> ${p.rating} ⭐</p>
    `;
    productGrid.appendChild(card);
  });
}

function filterAndSort() {
  let filtered = [...products];

  const selectedCategory = categoryFilter.value;
  if (selectedCategory !== "all") {
    filtered = filtered.filter(p => p.category === selectedCategory);
  }

  switch (sortOption.value) {
    case "priceLowHigh":
      filtered.sort((a, b) => a.price - b.price);
      break;
    case "priceHighLow":
      filtered.sort((a, b) => b.price - a.price);
      break;
    case "ratingHighLow":
      filtered.sort((a, b) => b.rating - a.rating);
      break;
  }

  displayProducts(filtered);
}

categoryFilter.addEventListener("change", filterAndSort);
sortOption.addEventListener("change", filterAndSort);

window.onload = () => {
  displayProducts(products);
};
