# Alejandro QA Engineering Portfolio

Portafolio técnico de Alejandro Trujillo Valdés, Ingeniero en Computación y QA Engineer.

**LinkedIn:** https://www.linkedin.com/in/edgar-alejandro-t-17ab07174 El objetivo es demostrar prácticas de aseguramiento de calidad mediante proyectos reproducibles, código legible, criterios verificables y resultados documentados.

> Los ejemplos ejecutables de este repositorio utilizan servicios y datos públicos de demostración. La experiencia profesional se describe de forma anonimizada: no se publican código, credenciales, datos de clientes ni información confidencial de empleadores.

## Proyectos

| Área | Herramientas | Evidencia técnica |
|---|---|---|
| Automatización UI | Cypress, JavaScript, Page Object Model | Login positivo/negativo, validaciones de formulario y carrito; páginas y comandos reutilizables. |
| API | Postman, Newman | Validación de contrato básico, códigos HTTP, datos y tiempos de respuesta. |
| Rendimiento | k6, JMeter | Pruebas parametrizables, carga escalonada, checks, umbrales y análisis de resultados. |
| Datos | SQL | Consultas para integridad, duplicados, relaciones y trazabilidad. |
| CI | GitHub Actions | Ejecución automatizada de pruebas UI, API y smoke de rendimiento en pipeline. |

## 1. Automatización UI: Cypress + Page Object Model

La suite utiliza SauceDemo como aplicación pública de demostración. La automatización está separada por responsabilidad:

- `cypress/pages/`: encapsula selectores y acciones de cada pantalla.
- `cypress/e2e/`: contiene escenarios y verificaciones de negocio.
- `cypress/support/commands.js`: concentra acciones reutilizables de Cypress.

### Escenarios incluidos

1. Inicio de sesión con credenciales válidas.
2. Rechazo de credenciales inválidas con mensaje visible.
3. Validación de campos obligatorios.
4. Agregar un producto y comprobar el contador y contenido del carrito.

### Ejecución

Requisitos: Node.js 20 o superior y npm.

```bash
npm install
npm run cypress:open
# Ejecución headless
npm run cypress:run
```

## 2. Pruebas API

```bash
npm run api:test
```

La colección y el environment de ejemplo están en `postman/`. Revisa las variables antes de ejecutar y no agregues tokens ni secretos al repositorio.

## 3. Pruebas de rendimiento

```bash
npm run perf:k6
```

El script de k6 es una demostración técnica. Para interpretar una ejecución se deben revisar, como mínimo, tasa de errores, checks, duración p90/p95 y umbrales definidos. No se deben presentar resultados no ejecutados como métricas reales.

La carpeta `performance/` también contiene una propuesta de plan para JMeter.

## 4. SQL

Las consultas de `sql/validaciones.sql` ilustran verificaciones de consistencia e integridad. Deben adaptarse al esquema de la base de datos de demostración antes de ejecutarse.

## 5. Integración continua

El workflow `.github/workflows/qa.yml` ejecuta pruebas UI con Cypress y un job de API/rendimiento con Newman y k6 ante push y pull request. Los servicios externos de demostración requieren conectividad durante el pipeline.

## Estructura

```text
.
├── .github/workflows/qa.yml
├── cypress/
│   ├── e2e/
│   ├── pages/
│   └── support/
├── docs/
├── performance/
├── postman/
├── sql/
├── cypress.config.js
└── package.json
```

## Perfil técnico

Pruebas funcionales, regresión, exploratorias, API, automatización UI, pruebas de rendimiento, análisis de resultados, SQL, gestión de defectos y coordinación de actividades de QA. Herramientas: Cypress, Postman/Newman, k6, JMeter, Jira, TestRail, Git y GitFlow.

**En desarrollo:** Playwright, Docker, Kubernetes y profundización en CI/CD.
