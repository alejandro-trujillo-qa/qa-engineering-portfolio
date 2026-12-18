# Automatización UI – Diseño y criterios

## Objetivo
Demostrar automatización E2E mantenible con Cypress y Page Object Model sobre SauceDemo, una aplicación pública de demostración.

## Diseño

| Componente | Responsabilidad |
|---|---|
| `LoginPage` | Navegación al login, captura de credenciales, envío y lectura del error. |
| `InventoryPage` | Verificación del inventario, agregar producto, validar contador y abrir carrito. |
| `CartPage` | Verificar la pantalla del carrito y la cantidad de productos. |
| `commands.js` | Reutilizar el flujo de autenticación desde los escenarios. |
| `e2e/` | Expresar escenarios y resultados esperados sin duplicar la interacción de bajo nivel. |

## Cobertura inicial

| ID | Escenario | Resultado esperado |
|---|---|---|
| UI-001 | Login con usuario válido | Se muestra el inventario. |
| UI-002 | Login con credenciales inválidas | Se muestra un mensaje de autenticación. |
| UI-003 | Envío sin usuario ni contraseña | Se informa que el usuario es obligatorio. |
| UI-004 | Agregar un producto al carrito | El contador indica 1 y el carrito contiene un artículo. |

## Criterios de calidad
- Los selectores priorizan atributos `data-test` cuando están disponibles.
- Las contraseñas no se muestran en el log de Cypress.
- Las pruebas verifican resultados observables, no solo que la acción se haya ejecutado.
- Las acciones repetidas se encapsulan en Page Objects o comandos.
- La ejecución real debe confirmarse localmente y en GitHub Actions antes de declarar la suite exitosa.

## Alcance y limitaciones
Esta suite es una muestra técnica para portafolio. No representa una prueba ejecutada contra sistemas de empleadores ni acredita por sí sola cobertura productiva.
