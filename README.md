# Smart Meeting Inbox

A meeting management application that turns messy meeting notes and transcripts into a reliable system of action items, decisions, owners, and follow-ups — with AI-powered extraction, idempotent re-processing, and full provenance tracking.

> **Round 1 Screener — KHYATHI MEGHANA | July 2026**

---

## Table of Contents

- [Overview](#overview)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Backend Setup](#backend-setup)
  - [Frontend Setup](#frontend-setup)
  - [Database Setup](#database-setup)
- [Database Schema](#database-schema)
- [API Reference](#api-reference)
- [AI Usage & Extraction Strategy](#ai-usage--extraction-strategy)
- [Matching Strategy & Idempotency](#matching-strategy--idempotency)
- [Conflict Resolution](#conflict-resolution)
- [Provenance Tracking](#provenance-tracking)
- [Tradeoffs & Design Decisions](#tradeoffs--design-decisions)
- [External Libraries](#external-libraries)

---

## Overview

Smart Meeting Inbox solves the problem of losing action items and decisions in unstructured meeting notes. It provides:

- **Structured Extraction**: AI parses raw transcript text into typed entities (actions, decisions, risks).
- **Idempotent Re-processing**: Re-running extraction on edited notes updates existing items without creating duplicates.
- **Provenance**: Every extracted entity links back to the exact source span in the transcript.
- **Audit Trail**: Every change (AI or manual) is logged with before/after state.
- **Personal Inbox**: Filtered views of your assigned actions, overdue items, and follow-ups.

---

## Tech Stack

### Frontend
| Library | Version | Purpose |
|---|---|---|
| React | 18 | UI framework |
| TypeScript | 5 | Type safety |
| Vite | 5 | Build tool |
| Redux Toolkit | 2 | State management |
| Tailwind CSS | 3 | Utility-first styling |
| shadcn/ui | latest | Component library |
| React Router | 6 | Client-side routing |
| Axios | 1 | HTTP client |
| React Hook Form | 7 | Form management |
| Zod | 3 | Schema validation |
| TanStack Table | 8 | Headless table |
| Lucide React | latest | Icons |
| date-fns | 3 | Date utilities |

### Backend
| Library | Version | Purpose |
|---|---|---|
| Express | 4 | HTTP framework |
| TypeScript | 5 | Type safety |
| Prisma | 5 | ORM + migrations |
| MySQL2 | 3 | MySQL driver |
| Zod | 3 | Request/response validation |
| Winston | 3 | Structured logging |
| cors | 2 | CORS middleware |
| dotenv | 16 | Environment variable loading |

### Database
- **MySQL 8.0** — relational database

---

## Project Structure

```
smart-meeting-inbox/
├── frontend/               # React + Vite application
│   └── src/
│       ├── api/            # Axios client and endpoint definitions
│       ├── components/     # Shared + UI components
│       ├── features/       # Feature-based modules
│       ├── hooks/          # Global custom hooks
│       ├── layouts/        # App shell (Sidebar, TopNav)
│       ├── pages/          # Page-level components
│       ├── routes/         # React Router configuration
│       ├── store/          # Redux store + slices
│       ├── styles/         # Global CSS
│       ├── types/          # Shared TypeScript types
│       └── utils/          # Utility functions
└── backend/                # Express + Prisma API
    ├── prisma/             # Schema + migrations
    └── src/
        ├── ai/             # AI abstraction layer (stubs)
        ├── config/         # Env + database config
        ├── middleware/     # Express middleware
        ├── modules/        # Feature modules (meetings, actions, etc.)
        ├── routes/         # Versioned API router
        └── shared/         # Shared types + utilities
```

---

## Getting Started

### Prerequisites

- Node.js >= 18
- npm >= 9
- MySQL 8.0 (local or via Docker)

### Database Setup

**Option A — Docker (recommended)**
```bash
docker-compose up -d
```

**Option B — Local MySQL**
Create a database named `smart_meeting_inbox` and update the `DATABASE_URL` in `backend/.env`.

### Backend Setup

```bash
cd backend
cp .env.example .env
# Edit .env with your MySQL connection string
npm install
npx prisma migrate dev --name init
npm run dev
```

The backend will start at `http://localhost:3001`.

Verify: `GET http://localhost:3001/health` → `{ "status": "ok" }`

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The frontend will start at `http://localhost:5173`.

---

## Database Schema

### Core Tables

| Table | Purpose |
|---|---|
| `meetings` | Meeting metadata + raw transcript content |
| `extraction_runs` | Each AI extraction attempt on a meeting |
| `action_items` | Extracted tasks with status, owner, due date |
| `decisions` | Extracted decisions with participants |
| `risks` | Extracted risks/blockers with severity |
| `provenance` | Source span links for all extracted entities |
| `audit_logs` | Full change history for all entities |

See `backend/prisma/schema.prisma` for the full schema definition.

---

## API Reference

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Health check |
| GET | `/api/v1/meetings` | List all meetings |
| POST | `/api/v1/meetings` | Create a meeting |
| GET | `/api/v1/meetings/:id` | Get meeting details |
| PUT | `/api/v1/meetings/:id` | Update meeting |
| POST | `/api/v1/meetings/:id/extract` | Trigger AI extraction |
| PATCH | `/api/v1/actions/:id` | Update an action item |
| PATCH | `/api/v1/decisions/:id` | Update a decision |
| PATCH | `/api/v1/risks/:id` | Update a risk |
| GET | `/api/v1/inbox` | Get inbox items |
| GET | `/api/v1/history` | Get audit history |

---

## AI Usage & Extraction Strategy

> **Phase 1 Note:** The AI layer is scaffolded as a stub. Actual LLM integration is implemented in Phase 2.

The AI extraction pipeline follows this flow:

```
Transcript
    ↓
PromptBuilder      — Constructs structured prompt with instructions + transcript
    ↓
LLMClient          — Provider-agnostic interface (OpenAI / Gemini)
    ↓
ResponseValidator  — Validates JSON structure with Zod
    ↓
ExtractionPipeline — Runs matching + merge logic
    ↓
Database
```

The `LLMClient` interface is designed to be swapped between providers without changing the pipeline.

---

## Matching Strategy & Idempotency

To avoid duplicate extraction on re-runs, each extracted entity receives a **semantic key**:

1. **Normalize** the task text: lowercase, remove punctuation, collapse whitespace.
2. **Combine**: `meeting_id + normalized_owner + normalized_task_text`
3. **Hash**: SHA-256 of the combined string → stored as `semantic_key`

On re-extraction:
- If `semantic_key` exists → **UPDATE** (respecting lock flags)
- If `semantic_key` is new → **INSERT**
- If `semantic_key` is gone from new extraction → **flag as removed** (soft)

---

## Conflict Resolution

| Scenario | Behavior |
|---|---|
| User manually edits a field, then re-extracts | Lock flag (`owner_locked`, `due_locked`, `text_locked`) prevents AI overwrite |
| Participant name change ("Jon" → "Jonathan") | Semantic key uses normalized text; minor variations may create a new entity + conflict flag |
| Concurrent edits by two users | Last-write-wins with full audit log; versioned updates planned for Phase 3 |

Every edit (AI or manual) is recorded in `audit_logs` with `before` and `after` JSON snapshots.

---

## Provenance Tracking

Every extracted entity stores:
- `extraction_run_id` — which run produced it
- `source_text` — the exact snippet from the transcript
- `source_start` / `source_end` — character offsets for highlighting
- `confidence` — model confidence score (0.0–1.0)

The UI uses these offsets to highlight the relevant transcript span when a user clicks "View Source".

---

## Tradeoffs & Design Decisions

| Decision | Rationale |
|---|---|
| Express over FastAPI | Node.js monorepo avoids Python environment management; better ecosystem alignment with React tooling |
| Prisma over raw SQL | Type-safe queries, auto-generated migrations, excellent TypeScript integration |
| SHA-256 semantic key | Deterministic, fast, collision-resistant for practical meeting data volumes |
| Lock flags per field | Fine-grained control; user can lock just the owner without locking due date |
| Soft deletes for removed items | Preserves audit history; prevents data loss on accidental re-extraction |
| Feature-based frontend structure | Scales better than component-type organization as features grow independently |

---

## External Libraries

All libraries used are listed in the [Tech Stack](#tech-stack) section above. No proprietary or unlicensed code is used. All libraries are MIT or Apache 2.0 licensed.
