import { inventoryLocators } from "../locators/inventory.locators";

export const addProductToCart = (addButtonTestId) => {
  cy.get(`[data-test="${addButtonTestId}"]`).click();
};

export const openCart = () => {
  cy.get(inventoryLocators.cartLink).click();
};
