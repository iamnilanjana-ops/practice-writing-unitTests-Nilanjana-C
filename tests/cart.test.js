const { addItem, removeItem, getTotalItems } = require("../cart");

describe("Shopping Cart Tests", () => {

  // -------- addItem tests --------
  test("addItem: adds a new item with valid quantity", () => {
    const cart = {};
    addItem(cart, "apple", 2);

    expect(cart.apple).toBe(2);
  });

  test("addItem: does not add item with negative quantity", () => {
    const cart = {};
    addItem(cart, "banana", -1);

    expect(cart.banana).toBeUndefined();
  });

  test("addItem: quantity 0 does nothing", () => {
    const cart = {};
    addItem(cart, "orange", 0);

    expect(cart.orange).toBeUndefined();
  });

  // -------- removeItem tests --------
  test("removeItem: removes an existing item", () => {
    const cart = { apple: 2 };
    removeItem(cart, "apple");

    expect(cart.apple).toBeUndefined();
  });

  test("removeItem: removing non-existing item does nothing", () => {
    const cart = { apple: 2 };
    removeItem(cart, "banana");

    expect(cart.apple).toBe(2);
  });

  test("removeItem: remove last item from cart", () => {
    const cart = { apple: 1 };
    removeItem(cart, "apple");

    expect(Object.keys(cart).length).toBe(0);
  });

  // -------- getTotalItems tests --------
  test("getTotalItems: calculates total items correctly", () => {
    const cart = { apple: 2, banana: 3 };

    expect(getTotalItems(cart)).toBe(5);
  });

  test("getTotalItems: empty cart returns 0", () => {
    const cart = {};

    expect(getTotalItems(cart)).toBe(0);
  });

  test("getTotalItems: handles large quantities", () => {
    const cart = { rice: 1000, wheat: 2000 };

    expect(getTotalItems(cart)).toBe(3000);
  });

});
