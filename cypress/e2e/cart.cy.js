import InventoryPage from '../pages/InventoryPage';
import CartPage from '../pages/CartPage';

describe('SauceDemo | Carrito de compras', () => {
  const inventoryPage = new InventoryPage();
  const cartPage = new CartPage();

  beforeEach(() => {
    cy.loginAs('standard_user', 'secret_sauce');
    inventoryPage.assertLoaded();
  });

  it('agrega un producto y refleja la cantidad en el carrito', () => {
    inventoryPage.addFirstProductToCart();
    inventoryPage.assertCartCount(1);
    inventoryPage.openCart();
    cartPage.assertLoaded();
    cartPage.assertItemCount(1);
  });
});
