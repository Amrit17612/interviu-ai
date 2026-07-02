# Interviu AI - Project Foundation

Welcome to **Interviu AI**, a production-grade AI-powered interview preparation platform. 

This repository houses the core project foundation, set up as a professional, scalable, and isolated monorepo designed for high-throughput SaaS evolution.

---

## 1. Project Vision

Interviu AI is built to bridge the gap between candidate practice and real-world interview success. Rather than providing simple question lists, Interviu AI simulates realistic interview environments:
- **Interactive Conversational AI**: Real-time audio and voice-driven interviews with simulated hiring managers.
- **Deep Tech-Stack Evaluation**: Role-play tailored to specific disciplines (Frontend, Backend, System Design, PM).
- **Automated Feedback & Metrics**: Quantitative scoring on communication, technical accuracy, and presentation, powered by LLM analytical reasoning.
- **Enterprise-Ready SaaS**: Built with security, modularity, and database performance as top priorities from Day 1.

---

## 2. Platform Architecture

The repository leverages a unified **npm workspaces monorepo** layout. The application is divided into two distinct domains:

```
Interviu AI Workspace
 ├── client/         [React 19 + Vite 6 + Tailwind CSS v4]
 ├── server/         [Node.js + Express.js + Mongoose]
 └── docs/           [Technical Architecture and design specifications]
```

### Key Technical Specs:
- **Client Bundling**: Powered by Vite 6 and React 19 for sub-millisecond hot module replacement (HMR) and optimized build chunks.
- **Tailwind CSS v4**: Integrates directly into Vite via the `@tailwindcss/vite` compiler plugin, removing the need for `tailwind.config.js` and compiling styles natively.
- **RESTful API Engine**: Built using Express.js. It features a security-hardened middleware chain (Helmet, CORS, Rate-limiting, Morgan logging, and global Error Interceptors).
- **Isolated MongoDB Atlas Setup**: Managed via `server/src/config/db.js`. It does not contain hardcoded connection strings, running dynamically through `.env` configurations. It allows server execution to start up gracefully even without an active DB string during mock/offline testing.
- **Stateless Authorization**: Built using JWT (JSON Web Tokens). Handled via a centralized `protect` middleware on the server and an automated Axios interceptor on the client.

For deep-dive architectural specifications, see [docs/architecture.md](file:///Users/a6203427868/Desktop/Interviu-AI/docs/architecture.md).

---

## 3. Directory & Folder Structure

Both directories follow a strict separation of concerns to allow clean scalability.

### Client Folder Structure (`client/src/`)

| Folder | Purpose |
| :--- | :--- |
| **`assets/`** | Contains static files such as brand logos, SVG icons, and mock vectors. |
| **`styles/`** | Manages style sheets. Houses `theme.css` (Tailwind CSS v4 mappings and custom animations) and `global.css` (base browser styles). |
| **`components/`** | Houses reusable presentation and interface blocks (Buttons, Inputs, Modals, Audio waves). |
| **`layouts/`** | Defines page shells (e.g. Navigation Header, sidebar, Dashboard wrapper). |
| **`pages/`** | Grid layouts representing endpoints corresponding to routes. |
| **`routes/`** | Handles routing configuration (React Router routes, Route Guard middleware). |
| **`hooks/`** | Custom React hooks (e.g. `useAuth` for context wrappers, `useVoiceRecorder` for mic streams). |
| **`context/`** | React Context providers managing shared global state (e.g. `AuthContext` user metadata). |
| **`services/`** | API request layer. Houses `api.js` which configures an Axios instance with automatic token injection. |
| **`utils/`** | Core helper libraries (formatting dates, cleaning strings, extracting API error details). |
| **`constants/`** | Static dictionaries, route paths, lists, and local configs. |

### Server Folder Structure (`server/src/`)

| Folder | Purpose |
| :--- | :--- |
| **`config/`** | Establishes connections with third-party systems. Houses `db.js` (isolated Mongoose DB connection). |
| **`middleware/`** | Controls request flow. Holds verification controllers (`auth.js` JWT validator) and global exception handlers (`errorHandler.js`). |
| **`routes/`** | Maps RESTful routes to specific endpoint controllers. |
| **`controllers/`** | Validates payloads and translates incoming requests to model and service calls. |
| **`models/`** | Houses Mongoose Schemas representing MongoDB Atlas data collections. |
| **`services/`** | Houses business rules and external pipeline connectors (AI transcriptions, email systems). |
| **`validators/`** | Defines structural payload checking rules (Zod/Joi schemas). |
| **`utils/`** | Logger utilities (`logger.js`) and formatting helpers. |
| **`uploads/`** | Dedicated directory to temporarily buffer audio files, speech records, and PDFs before staging them to storage layers. |

---

## 4. Development Workflow

### Getting Started

#### Prerequisites
- Node.js (v18 or higher recommended)
- npm (v9 or higher recommended)

#### Step 1: Install Dependencies
From the monorepo root directory, run the following command. The npm workspaces will automatically map and install dependencies inside both the `client/` and `server/` packages:
```bash
npm install
```

#### Step 2: Configure Environment Variables
Copy the `.env.example` templates to `.env` in both folders and adjust settings accordingly:
- For Frontend:
  ```bash
  cp client/.env.example client/.env
  ```
- For Backend:
  ```bash
  cp server/.env.example server/.env
  ```

#### Step 3: Run the Application in Development
Launch both the Vite frontend server and Nodemon backend API server concurrently with a single command from the root folder:
```bash
npm run dev
```
Once run:
- Frontend will be active on [http://localhost:3000](http://localhost:3000)
- Backend API will be active on [http://localhost:5001](http://localhost:5001)
- The Client's Vite proxy is configured to automatically route `/api/*` endpoints to the server.

### Maintenance Commands

- **Run Linting**: Validates both frontend and backend against standards.
  ```bash
  npm run lint
  ```
- **Run Formatting**: Automatically formats all JS, JSX, and CSS files using Prettier.
  ```bash
  npm run format
  ```
- **Production Build (Frontend)**: Compiles static production assets for deployment.
  ```bash
  npm run build:client
  ```

---

## 5. Future Development Roadmap

As we transition from foundation setup to active feature development, we will build out the application in these phases:

```mermaid
timeline
    title Interviu AI Future Roadmap
    Phase 1 : Auth & Profiles : MongoDB Schemas : JWT Authentication Endpoints : Auth Context Integration
    Phase 2 : Core AI Engines : LLM Prompting Scaffolds : Speech-to-Text Integration : Audio Staging Stores
    Phase 3 : Voice & Interaction : Realtime Voice Processing : Dynamic Recording Monitors : Feedback Report UI
    Phase 4 : Production Scale : CI/CD Pipelines : Database Aggregation Indexes : Cache Optimization (Redis)
```

1. **Authentication & Profile Management (Phase 1)**:
   - Create User and Session schemas inside `server/src/models/`.
   - Implement authorization endpoints (Sign up, login, profile retrieval).
   - Integrate client screens (`Login`, `Register`) with `AuthContext` to update authentication status.
2. **AI Pipelines & Mock Services (Phase 2)**:
   - Construct LLM prompting helper scripts in `server/src/services/`.
   - Setup STT (Speech-to-Text) processing. Transcode candidate audio files uploaded to `server/src/uploads/` using external APIs.
   - Configure session state storage representing mock interview timelines.
3. **Voice UI & Reporting dashboards (Phase 3)**:
   - Build client recording visualizers under `client/src/components/`.
   - Formulate detailed analytical feedback widgets (category-by-category bar charts, syntax highlighters).
4. **DevOps & Production Scaling (Phase 4)**:
   - Integrate CI/CD verification workflows checking lint and test commands.
   - Optimize MongoDB queries with indexing policies on user session results.
   - Introduce Redis caching layers for quick static questionnaire retrieval.
