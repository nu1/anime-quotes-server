# Anime Quotes Server

Self-hosted Express + MongoDB REST API (`bare` backend) for the **Anime Quotes** mobile backend evaluation project.

> Companion mobile repository: **[nu1/anime-quotes-mobile](https://github.com/nu1/anime-quotes-mobile)**

This service provides cursor-paginated story retrieval and creation endpoints used to benchmark a custom Node.js + MongoDB REST backend against Firebase Realtime Database and AWS Amplify Gen 2 in the React Native client.

---

## Prerequisites

- [Docker](https://docs.docker.com/get-docker/) & Docker Compose (recommended for one-command local startup)
- **Or** Node.js 20+ and a local/remote MongoDB instance for hybrid local development

---

## Quick Start (Docker — Recommended)

Start both MongoDB and the Express API container:

```bash
npm run docker:up
# equivalent to: docker compose up -d --build
```

Check health and logs:

```bash
curl http://localhost:3000/test
# test ok

npm run docker:logs
# equivalent to: docker compose logs -f
```

Stop containers (data persists in the `mongo_data` Docker volume):

```bash
npm run docker:down
# equivalent to: docker compose down
```

---

## Hybrid Local Mode (Node on Host + MongoDB in Docker)

If you want auto-reload while editing the server code:

1. Start only MongoDB via Docker:
   ```bash
   npm run docker:db
   ```
2. Create `.env` from the example template:
   ```bash
   cp .env.example .env
   ```
3. Install dependencies and start the server in watch mode:
   ```bash
   npm install
   npm run dev
   ```

---

## Seeding Sample Data

From the companion mobile repository ([`anime-quotes-mobile`](https://github.com/nu1/anime-quotes-mobile)), run the seed script against your running server:

```bash
npm run seed -- 10
```

Or post a story manually via `curl` (see API Reference below).

---

## API Reference

### `GET /test`

Health check endpoint.

```bash
curl http://localhost:3000/test
# test ok
```

### `GET /story/fetch`

Fetches paginated stories sorted deterministically by MongoDB `_id` ascending (`_id: { $gt: cursor }`).

**Query Parameters:**

| Parameter | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `cursor` | `string` (ObjectId) | — | Last `_id` from the previous page |
| `limit` | `number` | `10` | Maximum number of stories to return |

```bash
# First page
curl "http://localhost:3000/story/fetch?limit=5"

# Next page using nextCursor from previous response
curl "http://localhost:3000/story/fetch?limit=5&cursor=<nextCursor>"
```

### `POST /story/add`

Creates a new story document in MongoDB.

```bash
curl -X POST http://localhost:3000/story/add \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Cowboy Bebop",
    "character": "Spike Spiegel",
    "quote": "Whatever happens, happens.",
    "synopsis": "A ragtag crew of bounty hunters chases criminals across the solar system.",
    "characterThumbnailUrl": "",
    "storyThumbnailUrl": ""
  }'
```

---

## Available Scripts

| Script | Description |
| :--- | :--- |
| `npm start` | Run server (`node index.js`) |
| `npm run dev` | Run server with file watching (`node --watch index.js`) |
| `npm run docker:up` | Build and start `mongo` + `api` containers in the background |
| `npm run docker:down` | Stop and remove Compose containers |
| `npm run docker:logs` | Follow Compose container logs |
| `npm run docker:db` | Start only the `mongo` container |

---

## Environment Variables

See [`.env.example`](./.env.example):

- `DB_STRING` — MongoDB connection string (defaults to `mongodb://127.0.0.1:27017/anime-quotes` locally, overridden to `mongodb://mongo:27017/anime-quotes` in `docker-compose.yml`)
- `PORT` — HTTP port for Express (default `3000`)

`.env` is gitignored and never committed.
