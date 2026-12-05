# Team Lead AI

**Understand performance. Empower people.**

Team Lead AI is a free-to-use workforce performance and coaching platform for customer-service and BPO teams. It is designed for organizations, team leaders, and agents, with no subscription fees or paid feature tiers.

> **Current stage:** Interactive frontend workspace and initial organization data model. Admin/Supervisor authentication, database migrations, production persistence, KPI calculations, AI coaching, and scheduled reminders are not yet implemented.

## Free-access promise

- No subscription or license fee for organizations, team leaders, or agents.
- No paid feature tiers or feature gating.
- Core application capabilities are intended to remain available without payment.
- Operating infrastructure and third-party AI services may have usage costs. We will prioritize free tiers and cost-efficient options, disclose unavoidable costs before provisioning paid resources, and never make users responsible for purchasing a subscription to access the app.

## Account and access direction

- Organization Admins and Team Leaders/Supervisors have secure accounts.
- Admins and Supervisors can register with email/password or Google sign-in; invitations control access to existing organizations.
- Agents are managed profiles, not login accounts. No agent password or PIN is required for the planned shared team directory and leaderboard experience.
- Agents can browse profiles and performance summaries within their team. The SKIMS community leaderboard is limited to participating organizations and approved public leaderboard fields.
- Optional 4-digit PIN protection may be added later for specific private views; it is not a mandatory agent credential.
- Organization and team access must be enforced on the server, not only hidden in the interface.

## Current stack

- React + Vite
- Express
- Prisma + PostgreSQL data model
- Lucide icons
- CSS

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

- Free access for all organizations and user roles; no subscription or paid feature tiers.
- Organization-based multi-tenancy with server-enforced access boundaries.
- Transparent KPI definitions; missing data is not treated as failure.
- AI explains evidence and proposes coaching; it does not invent authoritative scores or make employment decisions.
- Individual schedules and rest days determine agent reminders.
- Prefer free and open-source infrastructure where practical; discuss operating costs before creating paid resources.
- Never commit API keys, passwords, customer information, or confidential company policy documents.

See [PROJECT_LOG.txt](./PROJECT_LOG.txt) for decisions, implementation status, and next steps. See [Free Access and Operating Cost Policy](./docs/FREE_ACCESS_AND_OPERATING_COSTS.md) and [Authentication and Access Model](./docs/AUTHENTICATION_AND_ACCESS_MODEL.md).

## Footer credit

Created with care by **Holden** ✦
