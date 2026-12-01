import { login } from "../support/actions/auth.actions";
import { inventoryLocators } from "../support/locators/inventory.locators";
import { loginLocators } from "../support/locators/login.locators";

describe("Login", () => {
  beforeEach(() => {
    cy.visit("/");
  });

  it("allows a standard user to sign in", () => {
    cy.fixture("users").then(({ standard }) => {
      login(standard);
    });

    cy.get(inventoryLocators.heading).should("have.text", "Products");
    cy.location("pathname").should("include", "/inventory.html");
  });

  it("shows an error when a locked user tries to sign in", () => {
    cy.fixture("users").then(({ locked }) => {
      login(locked);
    });

    cy.get(loginLocators.error).should(
      "contain.text",
      "Sorry, this user has been locked out.",
    );
  });


it("shows the correct error message when the password is wrong", () => {
  cy.fixture("users").then(({ standard }) => {
    login({
      ...standard,
      password: "senha-incorreta",
    });
  });

  cy.get(loginLocators.error)
    .should("be.visible")
    .and("have.text", "Epic sadface: Username and password do not match");

  cy.location("pathname").should("eq", "/");
});






});
