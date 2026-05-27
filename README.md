# todo-backend

Express 4 + Mongoose. REST API for IITC K8s course todo app.

## Env

| Var | Default | Purpose |
|-----|---------|---------|
| `PORT` | `8080` | HTTP port |
| `MONGO_URI` | `mongodb://localhost:27017/todos` | Mongo connection |
| `CORS_ORIGIN` | `*` | Allowed origin |

## Endpoints

- `GET  /healthz` — liveness
- `GET  /readyz` — readiness (Mongo connected)
- `GET  /todos`
- `POST /todos` `{ title }`
- `PATCH /todos/:id`
- `DELETE /todos/:id`

## Local

```bash
npm install
MONGO_URI=mongodb://localhost:27017/todos npm run dev
```

## Docker

```bash
docker build -t todo-backend .
docker run -p 8080:8080 -e MONGO_URI=... todo-backend
```
