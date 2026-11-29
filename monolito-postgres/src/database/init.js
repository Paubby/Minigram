import fs from 'node:fs';
import db from './database.js'

// Usuario con el que corre la app (mismo criterio que database.js)
const appUser = process.env.PGUSER || 'usuario';

const schema = fs.readFileSync(
    new URL('./schema.sql', import.meta.url),
    'utf8'
);

let schemaOk = false;

try {
    await db.query(schema);
    console.log('Base de datos iniciada correctamente');
    schemaOk = true;
} catch (error) {
    console.log('Error al iniziar la base de datos', error);
}

// Concesión de permisos (mejor esfuerzo): si las tablas acaba de crearlas este
// mismo usuario (caso Docker) funciona; si las creó otro usuario, solo avisamos
// y seguimos, para no romper el arranque.
if (schemaOk && /^[a-z_][a-z0-9_$]*$/i.test(appUser)) {
    try {
        await db.query(`GRANT USAGE ON SCHEMA public TO "${appUser}"`);
        await db.query(`ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON TABLES TO "${appUser}"`);
        await db.query(`ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON SEQUENCES TO "${appUser}"`);
        await db.query(`GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO "${appUser}"`);
        await db.query(`GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO "${appUser}"`);
        console.log(`Permisos concedidos al usuario "${appUser}"`);
    } catch (error) {
        console.log(`Aviso: no se pudieron conceder permisos a "${appUser}" (si las tablas las creó otro usuario, hay que darlos desde ese usuario):`, error.message);
    }
}

await db.end();
