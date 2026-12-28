# Agora

Anonymous idea box for 42 Paris students. A simplified version of [Agora](https://github.com/RubenKraan/agora-42) by RubenKraan.

One question, one text field, no account.

## Stack

React, TypeScript, Tailwind CSS, Express, PostgreSQL, Drizzle ORM.

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000. The page works without a database.

## Structure

- `src/App.tsx`: the page
- `src/db/schema.ts`: the `ideas` table
- `src/lib/rate-limit.ts`: anti-spam limiter
- `server.ts`: the Express server

## Status

Work in progress: ideas are not sent or saved yet.
