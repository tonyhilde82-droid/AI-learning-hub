# AI Learning Hub

An AI-powered learning platform for **primary school, secondary school, and university** learners, with tools for educators and administrators.

## Product direction

- **Access:** responsive web platform, designed for desktop and mobile.
- **Learning content:** AI-assisted notes generation with an automatic publishing workflow and moderation controls.
- **Assessments:** support both practice/self-paced assessments and teacher/admin-managed assessments.
- **Education levels:** primary, secondary, and university.
- **Core roles:** learner, educator, and administrator. Role permissions will be enforced by the API, not only by the UI.

## Initial technology foundation

- Frontend: React + Vite
- Backend: Node.js + Express
- Database: MongoDB with Mongoose
- API style: REST, versioned under `/api/v1`
- Configuration: environment variables; secrets are never committed

This is the initial foundation. Authentication, authorization, learning content, AI generation, and assessment workflows will be added in small, testable milestones.

## Repository layout

```text
AI-learning-hub/
├── backend/
│   └── src/
│       ├── config/
│       ├── middleware/
│       ├── routes/
│       └── server.js
├── frontend/
│   └── src/
├── docs/
├── .env.example
├── .gitignore
└── package.json
```

## Getting started

Requirements: Node.js 20+ and MongoDB (local instance or MongoDB Atlas).

1. Copy `.env.example` to `backend/.env` and fill in the values.
2. Install dependencies from the repository root with `npm install`.
3. Start the API and frontend in separate terminals using `npm run dev:backend` and `npm run dev:frontend`.

The API health endpoint is `GET /api/v1/health`.

## Development principles

- Keep secrets and real credentials out of Git.
- Validate input at API boundaries.
- Hash passwords; never store plaintext passwords.
- Enforce role permissions on the server.
- Treat AI-generated educational content as draft material until it passes the configured quality and safety checks.
- Keep learner data private and collect only what the platform needs.

## Project status

**Foundation initialized.** The next milestones are database connectivity, authentication and role-based access, learning-content management, AI note generation, and assessment delivery/grading.
