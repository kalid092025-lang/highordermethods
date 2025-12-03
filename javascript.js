// Product list
const products = [
  { name: "Smartphone", price: 800, category: "electronics" },
  { name: "Headphones", price: 150, category: "electronics" },
  { name: "Coffee Maker", price: 100, category: "home appliances" },
  { name: "Blender", price: 250, category: "home appliances" },
  { name: "Laptop", price: 1200, category: "electronics" },
  { name: "T-shirt", price: 50, category: "clothing" },
  { name: "Sneakers", price: 300, category: "clothing" }
];

// Filtering all products under 200
const cheapProducts = products.filter(p => p.price < 200);
console.log(cheapProducts);

// Mapping all product names
const productNames = products.map(p => p.name);
console.log(productNames);

// Getting all electronics product names
const electronicsNames = products
  .filter(p => p.category === "electronics")
  .map(p => p.name);
console.log(electronicsNames);

// Checking if any product costs 1000 or more
const hasExpensiveProduct = products.some(p => p.price >= 1000);
console.log(hasExpensiveProduct);

// Summing all product prices
const totalPrice = products.reduce((sum, p) => sum + p.price, 0);
console.log(totalPrice);
