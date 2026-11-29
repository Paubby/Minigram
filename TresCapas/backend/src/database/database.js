import { Pool } from 'pg';

// Local (npm run dev): se usan los valores por defecto -> BD "postgres"
// Docker: docker-compose define las variables PG* y se usa la BD "monolito"
const db = new Pool({
    host: process.env.PGHOST || 'localhost',
    port: Number(process.env.PGPORT) || 5432,
    database: process.env.PGDATABASE || 'monolito',
    user: process.env.PGUSER || 'usuario',
    password: process.env.PGPASSWORD || '123456',
})

export default db;
