# Task API

A REST API for managing tasks with Node.js, Express, and PostgreSQL. Each task has a numeric `id`, a `title`, and a boolean `done` flag.

## Run locally

Use Node.js 24 and a PostgreSQL database you can connect to with `psql`.

1. Install the dependencies with `npm ci`.
2. Set `DATABASE_URL` to the connection URL for an empty development database in your terminal. Replace the sample values with your local PostgreSQL settings.

   ```bash
   export DATABASE_URL='postgresql://USER:PASSWORD@localhost:5432/tasks'
   ```

   In PowerShell, use `$env:DATABASE_URL = 'postgresql://USER:PASSWORD@localhost:5432/tasks'`.

3. Initialize the schema and sample tasks once, then start the server.

   ```bash
   psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -f init.sql
   node server.js
   ```

   In PowerShell, pass `$env:DATABASE_URL` to `psql` in place of `"$DATABASE_URL"`.

The API listens on `http://localhost:3000` by default. Set `PORT` to override it. The server also supports loading configuration from a local `.env.local` file.

## API reference

| Method | Path | Purpose | Success |
| --- | --- | --- | --- |
| `GET` | `/` | Show API information | `200` |
| `GET` | `/health` | Check whether the HTTP server is listening | `200` |
| `GET` | `/tasks` | List tasks ordered by ID | `200` |
| `GET` | `/tasks/:id` | Get a task by ID | `200` |
| `POST` | `/tasks` | Create a task with a non-empty `title`. `done` starts as `false`. | `201` |
| `PUT` | `/tasks/:id` | Replace a task's `title` and `done`. Both fields are required. | `200` |
| `PATCH` | `/tasks/:id` | Update `title`, `done`, or both | `200` |
| `DELETE` | `/tasks/:id` | Delete a task | `204` |

Send JSON with `Content-Type: application/json` for `POST`, `PUT`, and `PATCH`. Invalid input returns `400`, and a missing task returns `404`. Errors use the shape `{"error":"message"}`.

```bash
curl -i http://localhost:3000/health
curl -i -X POST http://localhost:3000/tasks \
  -H 'Content-Type: application/json' \
  -d '{"title":"Write the README"}'
```

## Run with Docker

Initialize PostgreSQL with `init.sql` first and set `DATABASE_URL` in the shell. Use a database hostname reachable from inside the container. For PostgreSQL on the Docker Desktop host, use `host.docker.internal`.

```bash
docker build -t task-api .
docker run --rm -p 3000:3000 -e DATABASE_URL task-api
```

## Repository smoke test

Run `node testRepository.js` against your development database to exercise listing, creating, reading, updating, and deleting a task. The script prints each result.

## Project layout

| File | Role |
| --- | --- |
| `server.js` | Express routes and HTTP error handling |
| `taskService.js` | Task validation and update rules |
| `postgresRepository.js` | PostgreSQL queries and response mapping |
| `db.js` | PostgreSQL connection pool |
| `init.sql` | Schema and sample data |
| `testRepository.js` | Manual repository smoke test |
