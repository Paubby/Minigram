# minigram

Red social tipo Instagram ("minigram") con **4 versiones del mismo proyecto**, cada una con una arquitectura y una base de datos distintas. Sirve para comparar cómo evoluciona la app: de un monolito simple hasta una app de 3 capas con frontend propio.

Todas usan **Node + Express** y comparten la misma idea: usuarios, posts con imagen, likes y comentarios.

---

## Carpetas

### 📁 `monolito-sqlite/`
Versión más simple: un **monolito** (un solo proceso Express) que hace de servidor, sirve las vistas con **EJS** y guarda todo en **SQLite** (archivo `minigram.db`, sin servidor de BD).
- Ideal para arrancar rápido y sin dependencias externas.
- Incluye `docker-compose.yaml` para levantar 2 instancias.

### 📁 `monolito-postgres/`
Igual que la anterior, pero cambiando SQLite por **PostgreSQL** (conexión con `pg` y variables `PG*`).
- La lógica es la misma: vistas EJS + API en el mismo proceso.
- Se conecta a Postgres en local (`localhost:5432`) o al contenedor cuando corre en Docker.

### 📁 `DosCapas/`
Primer paso hacia la separación: **2 capas**.
- `backend/` → Express + EJS, toda la lógica (rutas, services, middlewares, subida de imágenes).
- `bbdd/` → `schema.sql` con el esquema de Postgres (se carga automáticamente al arrancar el contenedor).
- `docker-compose.yaml` → levanta `backend` + `bbdd` (Postgres 18) en la misma red.

### 📁 `TresCapas/`
Versión final: **3 capas** bien separadas.
- `frontend/` → aplicación **Angular** (componentes, vistas y un poco de lógica cliente).
- `backend/` → solo API: rutas, servicios, autenticación por tokens y subida de imágenes.
- `bbdd/` → Postgres con `schema.sql` (tablas vacías) + `seed.sql` (datos de ejemplo con joins para que la app no arranque vacía).
- `docker-compose.yaml` → levanta los 3 servicios: `frontend` (:4200), `backend` (:3000) y `bbdd`.

---

## Estructura común (backend)

```
src/
├── server.js        # punto de entrada: monta middlewares y routers
├── database/        # conexión a la BD + schema.sql + init
├── middlewares/     # auth (isAuth) y upload (multer)
├── routers/         # declaran las rutas (auth, posts, likes, comentarios)
├── services/        # la lógica y las queries SQL
└── views/           # plantillas EJS (en las versiones server-side)
uploads/             # imágenes subidas (nombres con UUID)
```

**Patrón:** el *router* define la URL y protege la ruta; el *service* contiene la lógica y el SQL.

---

## Cómo arrancar (por carpeta)

```bash
# Versión SQLite (sin dependencias externas)
cd monolito-sqlite && npm install && npm run dev

# Resto: Docker levanta todo (app + base de datos)
cd TresCapas && docker compose up --build
```

| Carpeta | Capas | Base de datos | Frontend |
|---|---|---|---|
| `monolito-sqlite` | 1 (monolito) | SQLite | EJS (servidor) |
| `monolito-postgres` | 1 (monolito) | PostgreSQL | EJS (servidor) |
| `DosCapas` | 2 (backend + BD) | PostgreSQL | EJS (servidor) |
| `TresCapas` | 3 (frontend + backend + BD) | PostgreSQL | Angular |
