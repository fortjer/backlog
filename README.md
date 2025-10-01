# Backlog

Backlog is a simple CRUD web app for cataloging video games you own, have finished, or want to play. It uses SvelteKit on the front end and Drizzle ORM to talk to a PostgreSQL database running in Docker.

## Features

- List every game in your collection with release dates
- Add new titles straight from the UI
- Edit and delete existing entries
- Type-safe data access via Drizzle and PostgreSQL

## Tech Stack

- SvelteKit 2.x + Svelte 5
- TypeScript
- Drizzle ORM with postgres-js driver
- PostgreSQL 15 (Dockerized)
- Playwright and Vitest for testing

## Prerequisites

- Node.js 18+
- npm 9+
- Docker Desktop (or Docker Engine)

## Local Setup

1. Clone the repo and install dependencies:
   ```sh
   git clone git@github.com:fortjer/backlog.git
   cd backlog
   npm install
   ```
2. Create a `.env` file (copy `.env` if present) and point `DATABASE_URL` at your local database. The default `.env` expects a Postgres instance listening on `localhost:5432` with user `postgres` and password `password`.
3. Start Postgres (and SvelteKit if you want) with Docker Compose:
   ```sh
   docker compose up -d postgres
   ```
4. Apply database migrations (if any):
   ```sh
   npm run db:generate
   npm run db:migrate
   ```
5. Start the dev server:
   ```sh
   npm run dev
   ```
   The app serves at http://localhost:5173 by default.

## Scripts

| Command | Purpose |
| ------- | ------- |
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Build the production bundle |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run Prettier and ESLint |
| `npm run test` | Run unit and end-to-end tests |
| `npm run db:generate` | Generate Drizzle SQL migrations |
| `npm run db:migrate` | Apply migrations from the `drizzle` folder |
| `npm run db:studio` | Open Drizzle Studio for manual DB exploration |

## Docker

To run the full stack in Docker (app plus database):
```sh
docker compose up --build
```
This spins up the SvelteKit server at http://localhost:3000 and a PostgreSQL container with credentials defined in `docker-compose.yml`.

## Contributing

1. Create a feature branch from `dev`
2. Make your changes and add tests where relevant
3. Run `npm run lint` and `npm run test`
4. Open a pull request against `dev`

## Roadmap

- Authentication for multi-user tracking
- Additional metadata (platform, completion status, notes)
- Filtering, search, and bulk import/export

---

Built by fortjer.

