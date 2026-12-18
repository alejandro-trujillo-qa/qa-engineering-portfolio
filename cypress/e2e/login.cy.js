import LoginPage from '../pages/LoginPage';
import InventoryPage from '../pages/InventoryPage';

describe('Inicio de sesión en SauceDemo', () => {
  const login = new LoginPage();
  const inventory = new InventoryPage();

  beforeEach(() => {
    login.visit();
  });

  it('Inicia sesión con un usuario válido', () => {
    login.login('standard_user', 'secret_sauce');
    inventory.assertLoaded();
  });

  it('Muestra un error con credenciales incorrectas', () => {
    login.login('usuario_invalido', 'clave_invalida');

    login.errorMessage()
      .should('be.visible')
      .and('contain.text', 'Username and password do not match');
  });

  it('Valida los campos obligatorios', () => {
    login.submit();

    login.errorMessage()
      .should('be.visible')
      .and('contain.text', 'Username is required');
  });
});
