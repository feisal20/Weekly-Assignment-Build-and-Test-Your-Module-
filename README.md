# Umoja Community — Weekly Assignment: Build and Test Your Module

**Module:** Events  
**Path:** `events`  
**Stack:** NestJS + Mongoose + React + TypeScript

This package provides the Events module implementation, its manifest and schemas, an API contract, backend unit tests, backend e2e tests, frontend pages/components, and registration guidance.

## Included requirements
- `manifest.ts` declares the module, routes, permissions, and API contract.
- Mongoose schema validates event data and registration uniqueness.
- Backend service enforces event creation, capacity, duplicate registration, and event-date rules.
- Unit tests cover service rules.
- E2E tests cover the risky API rules: unauthenticated access, invalid event data, duplicate registration, capacity, and successful registration.
- Frontend pages provide event listing, event details, and registration.
- `events.module.ts` registers the backend module; `EventsModule.tsx` exports the frontend module registration.

## API contract

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/api/events` | Admin/member | Create an event; creator is taken from the signed-in user |
| GET | `/api/events` | Public | List upcoming events |
| GET | `/api/events/:id` | Public | Get one event |
| POST | `/api/events/:id/register` | Signed-in user | Register current user; no body userId is accepted |

Create event body:
```json
{
  "title": "Community clean-up",
  "description": "Clean the shared community space.",
  "startsAt": "2027-01-20T08:00:00.000Z",
  "endsAt": "2027-01-20T11:00:00.000Z",
  "location": "Dagahaley",
  "capacity": 30
}
```

Registration returns the event and registration count. The signed-in user is read from `@CurrentUser()`; never trust a client-supplied user ID.

## Integration steps

1. Copy `apps/api/src/modules/events` into the matching path in your shared repository.
2. Import `EventsModule` in the API root module.
3. Ensure the project already has the shared `JwtAuthGuard`, `@Public()`, and `@CurrentUser()` helpers. The controller uses those shared authentication conventions.
4. Copy `apps/web/src/modules/events` into your web app.
5. Add `EventsModule` to the module catalogue/feature-flag registry used by your Week 4 app shell.
6. Set `ENABLE_EVENTS=true` (or add `events` to your existing enabled-module list) when testing the frontend.
7. Run the tests and build commands below.

## Commands

From the repository root:
```bash
npm install
npm run test -- --runInBand
npm run test:e2e -- --runInBand
npm run build
```

If your scripts are named differently, use the equivalent Jest/Nest test, e2e, and build scripts already present in your starter repository.

## Git workflow

```bash
git checkout -b feature/events-module-tests
git add apps/api/src/modules/events apps/web/src/modules/events
git add docs/events-api.md
git commit -m "Build and test Events module"
git push -u origin feature/events-module-tests
```

Open a pull request into `main`. Do not merge directly to `main`.
