import { loginLocators } from "../locators/login.locators";

export const login = ({ username, password }) => {
  cy.get(loginLocators.username).type(username);
  cy.get(loginLocators.password).type(password);
  cy.get(loginLocators.submit).click();
};
