// cart.js

function addItem(cart, item, quantity) {
  // Handle invalid quantity
  if (quantity <= 0 || typeof quantity !== "number") {
    return cart;
  }

  // If item already exists, increase quantity
  if (cart[item]) {
    cart[item] += quantity;
  } else {
    cart[item] = quantity;
  }

  return cart;
}

function removeItem(cart, item) {
  // Remove item only if it exists
  if (cart[item]) {
    delete cart[item];
  }

  return cart;
}

function getTotalItems(cart) {
  let total = 0;

  for (let item in cart) {
    total += cart[item];
  }

  return total;
}

// Export the functions
module.exports = {
  addItem,
  removeItem,
  getTotalItems
};
