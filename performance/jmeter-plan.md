# Plan de prueba JMeter (ejemplo)

- **Objetivo:** validar tiempos de respuesta y errores bajo carga.
- **Thread Group:** 10 usuarios, ramp-up 30 s, duración 2 min.
- **Sampler:** GET https://jsonplaceholder.typicode.com/posts/1
- **Assertions:** código 200, duración < 800 ms, contenido con `userId`.
- **Listeners:** Summary Report, Aggregate Report (p95), View Results Tree solo en depuración.
- **Criterios de salida:** error < 1%, p95 < 800 ms, sin degradación sostenida.
