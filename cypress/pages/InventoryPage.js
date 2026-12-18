
class InventoryPage {
  assertLoaded() {
    cy.url().should('include', '/inventory.html');

    cy.get('.inventory_item')
      .should('have.length.greaterThan', 0);
  }

  addFirstProductToCart() {
    cy.get('.inventory_item')
      .first()
      .find('button')
      .click();
  }

  assertCartCount(expectedCount) {
    cy.get('.shopping_cart_badge')
      .should('have.text', String(expectedCount));
  }

  openCart() {
    cy.get('.shopping_cart_link').click();
  }
}

export default InventoryPage;

