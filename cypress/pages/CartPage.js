class CartPage {
  assertLoaded() {
    cy.url().should('include', '/cart.html');
  }

  assertItemCount(expectedCount) {
    cy.get('.cart_item').should('have.length', expectedCount);
  }
}

export default CartPage;
