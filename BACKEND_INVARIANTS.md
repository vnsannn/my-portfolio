# Backend Architecture & Security Invariants

## 1. Strict 3-Layer Separation
- **Routes / Controllers:** Thin HTTP adapters ONLY. Parse inputs, validate schemas, run auth guards, call a Service, and return DTOs. **Zero database queries or business math allowed here.**
- **Services (`src/services/`):** Pure domain/business logic unaware of HTTP `req`/`res`. Reusable across routes, webhooks, and cron jobs.
- **Repositories (`src/repositories/`):** All database/ORM queries live here, always scoped by `ownerId` / `userId` / `tenantId`.

## 2. Security & Data Invariants (Never Break These)
- **Deny-by-Default Auth:** Every non-public route must run a centralized authorization guard before touching data. Never scatter ad-hoc role checks inside business logic.
- **Strict Input Whitelisting:** Validate all incoming bodies, params, and queries with `.strict()` schemas (Zod/Pydantic) to reject unknown keys and block mass-assignment attacks.
- **Server-Side Source of Truth:** Never trust prices, totals, roles, or user IDs sent from the client—derive user identity from the verified session and re-fetch prices/rates inside the Service layer.
- **Atomic Mutations & Safe Outputs:** Wrap multi-step writes in database transactions (`$transaction`). Never return raw database models directly—strip sensitive fields via response DTOs.

## 3. Mandatory Negative Tests
Every new or modified endpoint must include automated tests verifying:
- `401 Unauthorized` when unauthenticated
- `403 Forbidden` (or `404`) when User A accesses/mutates User B's resource (IDOR check)
- `400 Bad Request` when extra/unknown JSON fields or invalid types are sent
