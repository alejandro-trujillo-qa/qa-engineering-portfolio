import LoginPage from '../pages/LoginPage';
import InventoryPage from '../pages/InventoryPage';

describe('SauceDemo | Autenticación', () => {
  const loginPage = new LoginPage();
  const inventoryPage = new InventoryPage();

  beforeEach(() => {
    loginPage.visit();
  });

  it('permite iniciar sesión con credenciales válidas', () => {
    loginPage.login('standard_user', 'secret_sauce');
    inventoryPage.assertLoaded();
  });

  it('muestra un mensaje al enviar credenciales inválidas', () => {
    loginPage.login('usuario_invalido', 'clave_invalida');
    loginPage.errorMessage().should('be.visible').and('contain.text', 'Username and password do not match');
  });

  it('valida el usuario y contraseña obligatorios', () => {
    loginPage.submit();
    loginPage.errorMessage().should('be.visible').and('contain.text', 'Username is required');
  });
});
