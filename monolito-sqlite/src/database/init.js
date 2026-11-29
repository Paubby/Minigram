import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import db from './database.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const schema = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8');

// CREATE TABLE IF NOT EXISTS -> se puede ejecutar todas las veces que haga falta
db.exec(schema);
console.log('Base de datos inicializada correctamente.');

// Si lo lanzamos a mano (npm run db:init) cerramos la conexion para que node salga.
// Si lo importa server.js, la conexion se queda abierta para la app.
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
    db.close();
}
