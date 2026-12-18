# Matriz breve de casos

| ID | Caso | Tipo | Resultado esperado |
|---|---|---|---|
| TC-01 | Login válido | Funcional/E2E | Entra a inventario |
| TC-02 | Login inválido | Negativo | Muestra error, no entra |
| TC-03 | Agregar al carrito | Funcional/E2E | Contador = 1 y producto en carrito |
| TC-04 | GET /posts/1 | API | 200, campos completos, < 2000 ms |
| TC-05 | GET inexistente | API negativo | 404 |
| TC-06 | Carga 10 usuarios | Rendimiento | p95 < 800 ms, errores < 1% |
| TC-07 | Órdenes huérfanas | Datos/SQL | 0 registros |
