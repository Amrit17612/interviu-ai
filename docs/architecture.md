# Interviu AI - Technical Architecture

This document describes the design decisions, patterns, and folder hierarchies that establish the architecture of **Interviu AI**.

---

## 1. Monorepo Strategy

Interviu AI is structured as a modular monorepo using **npm workspaces**. This setup houses both the client-side single-page application and the server-side REST API in a single repository, sharing a root dependency management layout and script registry.

### Key Benefits
- **Single Command Orchestration**: Run both the development API server and the front-end bundler side-by-side using `npm run dev`.
- **Shared Code Standards**: Run linting (`eslint`) and formatting (`prettier`) validations across both packages concurrently.
- **Isolated Deployments**: Because `client/` and `server/` maintain separate dependencies (`package.json`), they can be compiled and deployed to separate hosting services (e.g. Vercel for the client, Render/AWS ECS for the server) without code adjustments.

---

## 2. Directory Separation & Roles

Both components are isolated to their folders to keep clean structural domains.

```mermaid
graph TD
  Root[Interviu AI Monorepo]
  Root --> Client[client/ React 19]
  Root --> Server[server/ Node/Express]
  Root --> Docs[docs/]

  Client --> C_Src[src/]
  C_Src --> C_Styles[styles/]
  C_Src --> C_Pages[pages/]
  C_Src --> C_Comp[components/]
  C_Src --> C_Routes[routes/]
  C_Src --> C_Services[services/]

  Server --> S_Src[src/]
  S_Src --> S_Config[config/]
  S_Src --> S_Middle[middleware/]
  S_Src --> S_Routes[routes/]
  S_Src --> S_Controllers[controllers/]
  S_Src --> S_Uploads[uploads/]
```

### Client Domain (`client/src/`)
- **`styles/`**: Defines Tailwind v4 tokens, font-families, dynamic animations, and theme mappings.
- **`components/`**: Houses stateless and stateful interactive components (e.g., buttons, recording visualizers).
- **`layouts/`**: Outlines visual view-port frames (e.g. Main nav headers, dashboards, sidebar wrappers).
- **`pages/`**: Connects directly to routes to render individual view contents.
- **`routes/`**: Handles application entrypoints, path definitions, and custom Route guards.
- **`hooks/`**: Custom hooks encapsulate isolated behaviors like voice record timing, JWT auth lookups.
- **`context/`**: React Context providers (like AuthProvider) managing top-level shared states.
- **`services/`**: Central API callers. `services/api.js` exposes a pre-configured Axios instance.
- **`utils/`**: Shared functional tools (string conversions, date formatters).
- **`constants/`**: Holds configurations, lists, and path dictionaries.

### Server Domain (`server/src/`)
- **`config/`**: Connects environment services. Configures MongoDB Atlas using Mongoose (`db.js`).
- **`middleware/`**: Controls incoming request flow. Evaluates permissions, verifies JWT tokens, and intercepts system exceptions.
- **`routes/`**: Maps API endpoints to specific request-handlers (Controllers).
- **`controllers/`**: Receives requests, triggers validations, calls business logic, and returns formatted responses.
- **`models/`**: Defines Mongoose Schemas describing collection schemas.
- **`services/`**: Houses core business actions (e.g., executing AI prompts, converting voice streams to text).
- **`validators/`**: Executes schema validation rules (e.g., via Zod or Joi schemas) to guarantee inputs are clean.
- **`utils/`**: Core utilities such as custom logging formatters.
- **`uploads/`**: Local disk space to stage temporary binary streams (audio/video recording uploads) before sending them to AI pipelines.

---

## 3. Database Strategy (MongoDB Atlas)

To maintain absolute modularity and prevent environment leakage, the database configuration in `server/src/config/db.js` adheres to these design rules:
1. **Zero Hardcoded Strings**: No connection strings, usernames, or passwords are hardcoded in the codebase.
2. **Environment Variable Injection**: Connections are established solely through `process.env.MONGODB_URI`.
3. **Graceful Skip**: If `MONGODB_URI` is omitted during local development, the server logs a detailed warning and starts up without crashing, allowing developers to test front-end features and static mocks.
4. **Graceful Close**: On shutdown signals (`SIGINT`, `SIGTERM`), the connection is closed cleanly to prevent open database handles.

---

## 4. Security & Authentication Flow

### Stateless JWT Design
Authentication relies on JSON Web Tokens (JWT), removing the need for server-side sessions:

1. **Token Generation**: Upon successful authentication, the server signs a payload containing user identifier fields using `process.env.JWT_SECRET` and returning it to the user.
2. **Token Storage**: The client caches the token in `localStorage`.
3. **API Requests**: The client's Axios service (`api.js`) automatically appends an `Authorization: Bearer <token>` header to all outgoing server requests.
4. **Verification Middleware**: The server's `protect` middleware (`middleware/auth.js`) intercepts requests, verifies the JWT signature, and attaches the payload back to `req.user` for resource controllers.

### Security Layers
- **Helmet**: Injects security-focused headers, disabling common headers that leak framework signatures.
- **CORS**: Strictly restricts resource access to the client URL defined by `process.env.CLIENT_URL`.
- **Express Rate Limit**: Implements rate limits to prevent brute-force attacks on Auth and AI endpoints.
