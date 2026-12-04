# Elevate

**Understand performance. Empower people.**

Elevate is an AI-powered workforce performance and coaching platform concept for customer-service and BPO teams.

> **Current stage:** Early application scaffold. The dashboard uses illustrative sample data. Authentication, database persistence, real KPI calculations, AI coaching, and reminders are not implemented yet.

## Current stack

- React + Vite
- Express
- Lucide icons
- CSS

PostgreSQL, Prisma, and an AI provider will be evaluated and added after the data model and feature requirements are designed.

## Run locally

Requirements: Node.js 20 or newer and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally http://localhost:5173).

## Production build

```bash
npm run build
npm start
```

Express serves the production build from `dist` and exposes `/api/health`. The server uses the `PORT` environment variable or defaults to port 10000.

## Product principles

- Organization-based multi-tenancy with server-enforced access boundaries.
- Clear roles for organization admins, team leaders, and agents.
- Transparent KPI definitions; missing data is not treated as failure.
- AI explains evidence and proposes coaching; it does not invent authoritative scores or make employment decisions.
- Individual schedules and rest days determine agent reminders.
- Never commit API keys, passwords, customer information, or confidential company policy documents.

See [PROJECT_LOG.txt](./PROJECT_LOG.txt) for decisions, implementation status, and next steps.

## Footer credit

Created with care by **Holden** ✦
