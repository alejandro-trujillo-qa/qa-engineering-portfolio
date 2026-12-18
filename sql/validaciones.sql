-- Validaciones QA de integridad (esquema genérico de ejemplo: users / orders)

-- 1) Órdenes huérfanas: sin usuario válido
SELECT o.id, o.user_id
FROM orders o
LEFT JOIN users u ON u.id = o.user_id
WHERE u.id IS NULL;

-- 2) Correos duplicados
SELECT email, COUNT(*) AS total
FROM users
GROUP BY email
HAVING COUNT(*) > 1;

-- 3) Estados de orden fuera de catálogo
SELECT id, status
FROM orders
WHERE status NOT IN ('CREATED', 'ASSIGNED', 'IN_PROGRESS', 'DELIVERED', 'CANCELLED');

-- 4) Totales negativos o nulos
SELECT id, total
FROM orders
WHERE total IS NULL OR total < 0;

-- 5) Trazabilidad: conteo por estado
SELECT status, COUNT(*) AS total
FROM orders
GROUP BY status
ORDER BY total DESC;
