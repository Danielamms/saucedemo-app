import { addProductToCart, openCart } from "../support/actions/cart.actions";
import { login } from "../support/actions/auth.actions";
import { cartLocators } from "../support/locators/cart.locators";

describe("Shopping cart", () => {
  beforeEach(() => {
    cy.visit("/");
    cy.fixture("users").then(({ standard }) => {
      login(standard);
    });
  });

  it("adds a product and displays it in the cart", () => {
    cy.fixture("products").then(({ backpack }) => {
      addProductToCart(backpack.addButton);
      openCart();
      cy.get(cartLocators.contents).should("contain.text", backpack.name);
    });
  });
});
