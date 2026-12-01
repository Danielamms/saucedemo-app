import { login } from "../support/actions/auth.actions";

describe("Checkout - código postal", () => {
  beforeEach(() => {
    cy.visit("/");
    cy.fixture("users").then(({ standard }) => {
      login(standard);
    });

    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    cy.get('[data-test="shopping-cart-link"]').click();
    cy.get('[data-test="checkout"]').click();

    cy.get('[data-test="firstName"]').type("Daniela");
    cy.get('[data-test="lastName"]').type("Teste");
  });

  it("avança com o código postal vazio", () => {
    cy.get('[data-test="postalCode"]').should("have.value", "");
    cy.get('[data-test="continue"]').click();

    cy.location("pathname").should("eq", "/checkout-step-two.html");
  });

  it("avança com o código postal preenchido", () => {
    cy.get('[data-test="postalCode"]').type("12345");
    cy.get('[data-test="continue"]').click();

    cy.location("pathname").should("eq", "/checkout-step-two.html");
  });
});