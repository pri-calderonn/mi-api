const { Pool, types } = require("pg");
require("dotenv").config();

/**
 * ✅ Convierte automáticamente los tipos NUMERIC / DECIMAL de Postgres
 * (OID 1700) a Number en JavaScript.
 * Esto evita que campos como `precio` lleguen como string ("29990.00")
 * y permite operaciones matemáticas correctas.
 */
types.setTypeParser(1700, (val) => (val === null ? null : parseFloat(val)));

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: Number(process.env.DB_PORT || 5432),
  ssl: { rejectUnauthorized: false }, // necesario para AWS RDS
});

module.exports = pool;
