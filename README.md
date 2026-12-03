# Community Forum

A Reddit-like discussion forum: users register, create communities, write posts, comment on them and vote on both posts and comments.

## Features

- **Accounts** – registration and login with scrypt-hashed passwords and JWT authentication
- **Communities** – create and browse communities; only the creator can delete one
- **Posts** – create posts inside a community; only the author can delete them
- **Comments** – comment on posts; only the author can delete a comment
- **Voting** – upvote or downvote posts and comments; one vote per user per item (a new vote replaces the old one)
- **Home feed** – posts from the last three days across all communities, with vote and comment counts

## Tech stack

| Layer      | Technology                                              |
| ---------- | ------------------------------------------------------- |
| Client     | SvelteKit (Svelte 5 runes), Tailwind CSS 4, Skeleton UI |
| API        | Deno, Hono, `postgres` (postgres.js), JWT, scrypt       |
| Database   | PostgreSQL 17, schema migrations with Flyway            |
| Testing    | Playwright end-to-end tests                             |
| Tooling    | Docker Compose, GitHub Actions                          |

## Project structure

```
.
├── client/                # SvelteKit front end (Vite dev server proxies /api to the API)
├── server/                # Deno + Hono REST API
│   ├── controllers/       # Request handling and validation
│   ├── repositories/      # SQL queries
│   └── database/          # Shared database connection
├── database-migrations/   # Flyway migrations (V1…V6)
├── e2e-tests/             # Playwright tests
├── compose.yaml
└── .env.example
```

## Database schema

```
users        (id, email UNIQUE, password_hash, created_at)
communities  (id, name UNIQUE, description, created_by → users, created_at)
posts        (id, community_id → communities, parent_post_id → posts,
              title, content, created_by → users, created_at)
votes        (id, user_id → users, post_id → posts,
              vote ∈ {'upvote','downvote'}, created_at,
              UNIQUE (user_id, post_id))
```

Comments are stored in `posts`: a row with a `parent_post_id` is a comment on that post. That lets posts and comments share the same voting logic. Deleting a user, community or post cascades to everything that depends on it.

## Running locally

Requirements: Docker with Docker Compose.

```bash
cp .env.example .env          # set your own JWT_SECRET for anything beyond local use
docker compose up --build
```

- Client: http://localhost:5173
- API: http://localhost:8000/api

Flyway applies the migrations automatically before the API starts, so the app works on an empty database.

### Running the tests

With the stack running:

```bash
docker compose --profile test run --rm e2e-tests
```

The tests cover the main user flow: register → log in → create a community → create a post → vote → comment → vote on the comment → see the post on the home feed. They also check that anonymous visitors don't see the create forms and that a wrong password is rejected. The same tests run in GitHub Actions on every push and pull request.

## API overview

| Method | Endpoint                                                          | Auth |
| ------ | ----------------------------------------------------------------- | ---- |
| POST   | `/api/auth/register`, `/api/auth/login`                           |      |
| GET    | `/api/homepage`                                                   |      |
| GET    | `/api/communities`, `/api/communities/:id`                        |      |
| POST   | `/api/communities`                                                | ✔    |
| DELETE | `/api/communities/:id`                                            | ✔    |
| GET    | `/api/communities/:id/posts`, `/api/communities/:id/posts/:postId`|      |
| POST   | `/api/communities/:id/posts`                                      | ✔    |
| DELETE | `/api/communities/:id/posts/:postId`                              | ✔    |
| POST   | `/api/communities/:id/posts/:postId/upvote` · `/downvote`         | ✔    |
| GET    | `/api/communities/:id/posts/:postId/comments`                     |      |
| POST   | `/api/communities/:id/posts/:postId/comments`                     | ✔    |
| DELETE | `/api/communities/:id/posts/:postId/comments/:commentId`          | ✔    |
| POST   | `/api/communities/:id/posts/:postId/comments/:commentId/upvote` · `/downvote` | ✔ |

Authenticated endpoints expect an `Authorization: Bearer <token>` header.

## Background

This project started as the course project for the **Web Software Development** course at **FITech**, built on top of the course's "walking skeleton" (Docker Compose setup with a Deno API, SvelteKit client, PostgreSQL and Flyway). After the course I extended and cleaned it up for this portfolio:

- added the missing migrations for users, votes and ownership columns, so the schema can be built from scratch
- moved the JWT secret to an environment variable and switched voting to a single `INSERT … ON CONFLICT` upsert
- added input validation and proper error status codes to the API
- moved the UI fully to Svelte 5 runes and fixed the Tailwind setup
- replaced the course's placeholder tests with end-to-end tests of the real user flow and added CI

## Possible improvements

- Pagination and sorting by score
- Editing posts and comments
- Removing a vote (currently a vote can only be switched)
- Production build with `adapter-node` and a reverse proxy instead of the Vite dev server
