# El Anticuario

Aplicación Full Stack de comercio electrónico y subastas temporales.

## Tecnologías

- React y Vite
- Node.js y Express
- PostgreSQL y Sequelize
- Docker y Docker Compose
- JWT y bcrypt
- Vitest y ESLint

## Requisitos previos

- Node.js 24 LTS
- npm
- Git
- Docker con Docker Compose

## Instalación

Clonar el repositorio y acceder a su carpeta.

### 1. Configurar las variables de entorno

```bash
cp client/.env.example client/.env
cp server/.env.example server/.env
```

Configurar la contraseña local de PostgreSQL en `server/.env`.

### 2. Arrancar el backend y PostgreSQL

Desde la raíz del proyecto:

```bash
docker compose --env-file server/.env up --build -d
```

### 3. Arrancar el frontend

```bash
cd client
npm ci
npm run dev
```

## Direcciones locales

| Servicio | Dirección |
|---|---|
| Frontend | http://localhost:5173 |
| API REST | http://localhost:3001/api |
| PostgreSQL | 127.0.0.1:5433 |

## Desarrollo del backend sin Docker

Para trabajar con nodemon, detener únicamente el
contenedor de la API y mantener PostgreSQL activo:

```bash
docker compose --env-file server/.env stop api
docker compose --env-file server/.env up -d postgres

cd server
npm ci
npm run dev
```

## Comprobar la API

```bash
curl http://localhost:3001/api/health
```

## Detener los contenedores

Desde la raíz del proyecto:

```bash
docker compose --env-file server/.env down
```

## Estructura

- `client/`: aplicación frontend.
- `server/`: API REST.
- `docker-compose.yml`: configuración de los contenedores.

## Estado

Proyecto en fase de desarrollo.