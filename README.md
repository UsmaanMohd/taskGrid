# TaskGrid

A Trello-style project management app where work is organised into boards, lists and cards. Drag-and-drop changes are saved, and an AI summary reports on the board using its actual data.

## Features

- Registration, login and protected routes.
- Create, edit and delete boards, lists and cards, with per-user ownership checks.
- Priorities, descriptions, labels and due dates on cards.
- Drag cards between lists and reorder cards or lists, with order saved in PostgreSQL.
- AI summaries with server-calculated statistics, high-priority tasks and overdue tasks.
- Responsive React interface with loading, empty and error states.

## Technology

- Frontend: React, TypeScript, Vite, Tailwind CSS, React Router, dnd-kit.
- Backend: Node.js 22, Express, TypeScript, Zod.
- Database: Neon PostgreSQL through Prisma.
- Authentication: Argon2id password hashing, JWT access tokens, and rotating refresh tokens stored as hashes on the server.
- AI: Groq Chat Completions API, with the model set by `GROQ_MODEL`.

## Architecture

```text
Browser
  └── React + TypeScript (Vercel)
        └── HTTPS REST API (Express on Render)
              ├── Prisma ORM ── Neon PostgreSQL
              └── AI summary service ── Groq API
```

## Live demo

| | URL |
|---|---|
| **Frontend** | `https://tasksmrid-mdc7fxy16-usmaan3.vercel.app/` |
| **Backend API** | `https://taskboard-api-2glh.onrender.com/api/health` |
| **GitHub** | `https://github.com/UsmaanMohd/taskGrid.git` |

## Project layout

```text
apps/
  frontend/                 React client
    src/components/         Card modal and route guards
    src/context/            Login state
    src/pages/              Login, register, dashboard, board
    src/services/           API clients
  backend/                  Express server
    src/config/             Environment validation
    src/middleware/         Auth, validation, error handling
    src/modules/            Auth, boards, lists, cards, AI
    prisma/                 Schema and migrations
    tests/                  API and AI tests
docs/                       Project notes and demo script
render.yaml                 Render configuration
vercel.json                 Vercel configuration
```

## Local setup

You need Node.js `>=22.12 <23`, npm and a PostgreSQL database.

1. Install dependencies from the repository root:

   ```sh
   npm ci
   ```

2. Create the backend environment file and fill in the database URLs, JWT secret and Groq credentials:

   ```sh
   cp apps/backend/.env.example apps/backend/.env
   ```

3. Create the frontend environment file:

   ```sh
   cp apps/frontend/.env.example apps/frontend/.env
   ```

4. Apply migrations and generate the Prisma Client:

   ```sh
   npm run db:migrate:deploy
   npm run db:generate
   ```

   For schema changes, use `npm run db:migrate -- --name <migration_name>`.

5. Start both apps:

   ```sh
   npm run dev
   ```

   Frontend: `http://localhost:5173`  
   Health check: `http://localhost:4000/api/health`

## Environment variables

| Variable | App | Purpose |
| --- | --- | --- |
| `DATABASE_URL` | Backend | Pooled connection used at runtime. |
| `DIRECT_URL` | Backend | Direct connection used for migrations. |
| `JWT_ACCESS_SECRET` | Backend | Signing key of at least 32 characters. |
| `JWT_ACCESS_EXPIRES_IN` | Backend | Access token lifetime, default `15m`. |
| `REFRESH_TOKEN_EXPIRES_IN` | Backend | Refresh token lifetime, default `7d`. |
| `FRONTEND_URL` | Backend | Frontend origin for CORS, without a trailing slash. |
| `PORT` | Backend | Server port, set by the host in production. |
| `NODE_ENV` | Backend | `development`, `test` or `production`. |
| `GROQ_API_KEY` | Backend | Secret key for AI summaries. |
| `GROQ_MODEL` | Backend | Model ID, default `openai/gpt-oss-120b`. |
| `VITE_API_URL` | Frontend | API base URL including `/api`. |

Keep real credentials in ignored `.env` files or your host's secret settings.

## API overview

All endpoints start with `/api`. Board, list, card and summary endpoints need a Bearer access token.

| Method | Path | Purpose |
| --- | --- | --- |
| `GET` | `/health` | Check the server. |
| `POST` | `/auth/register` | Create an account. |
| `POST` | `/auth/login` | Sign in. |
| `POST` | `/auth/refresh` | Renew the session. |
| `POST` | `/auth/logout` | End the session. |
| `GET` | `/auth/me` | Current user. |
| `GET`, `POST` | `/boards` | List or create boards. |
| `GET`, `PATCH`, `DELETE` | `/boards/:boardId` | View, update or delete a board. |
| `POST`, `GET` | `/boards/:boardId/lists` | Create or view lists. |
| `PATCH`, `DELETE` | `/lists/:listId` | Update or delete a list. |
| `POST`, `GET` | `/lists/:listId/cards` | Create or view cards. |
| `GET`, `PATCH`, `DELETE` | `/cards/:cardId` | View, update or delete a card. |
| `PATCH` | `/boards/:boardId/cards/reorder` | Save card positions and moves. |
| `PATCH` | `/boards/:boardId/lists/reorder` | Save list positions. |
| `POST` | `/boards/:boardId/ai-summary` | Generate a summary. |

Zod validates request bodies, and the server checks ownership of boards, lists and cards.

## AI summary implementation

The server loads the board with its lists and cards, then works out task status from list names. It calculates totals and completion percentage and finds overdue and unfinished high-priority cards.

Groq writes the overview, bottlenecks and recommendations, and Zod validates its JSON response. All numbers and task lists come from the server, not the model.

## Testing and quality checks

```sh
npm run build
npm test
npm run lint
```

Integration tests use the configured database and remove their test users afterwards. They do not call Groq or test the deployed app in a browser.

## Deployment preparation

- **Frontend (Vercel):** `vercel.json` builds `apps/frontend` and handles SPA routing.
- **Backend (Render):** `render.yaml` defines a free Node service that runs migrations before starting.

Set `VITE_API_URL` in Vercel and the backend secrets in Render.

## Future improvements

- Add frontend and browser tests.
- Add rate limiting for login and AI endpoints.
- Keep refresh tokens only in HttpOnly cookies and tighten CORS.
- Replace list-name status rules with configurable statuses.
- Add board sharing and real-time updates.