# MUNUS — The Intelligent Service-Dispatch Network

MUNUS is being designed to help customers find suitable service providers, agree on a price, and coordinate service delivery.

## Project status

**Development scaffold — not a live service.**

The current repository contains the initial Next.js application shell and a responsive, informational landing page. No customer accounts, provider onboarding, payments, dispatch automation, or live integrations are connected.

## Technology baseline

- Next.js App Router
- React and TypeScript
- Tailwind CSS v4
- ESLint

## Local development

Requirements: Node.js 20.9 or later and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000 in your browser.

Quality checks:

```bash
npm run lint
npm run typecheck
npm run build
```

## Safety and development boundaries

- Do not commit API keys, passwords, access tokens, or private customer/provider data.
- Keep secrets in local environment files; only commit safe variable names in an `.env.example` file.
- Backend integrations and real-world pilot activity will be added only after their security, privacy, and operational requirements are reviewed.
- This project is not yet ready for production use.

## Brand foundation

- Cloudy White: `#F4F6F3`
- Midnight Teal: `#102B2A`
- Electric Lime: `#C7F36B`
- Mist Grey: `#E7ECE8`
- Graphite Sage: `#52615D`
