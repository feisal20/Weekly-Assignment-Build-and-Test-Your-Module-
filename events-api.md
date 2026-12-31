# Events Module API Contract

Base path: `/api/events`

## Data model

**Event**
- `title`: required, 3–100 characters
- `description`: required, maximum 2000 characters
- `startsAt`: required ISO date; must be in the future when created
- `endsAt`: required ISO date; must be after `startsAt`
- `location`: required, 2–120 characters
- `capacity`: required integer from 1 to 5000
- `createdBy`: authenticated user's ID; server assigned
- `registrations`: list of user IDs; server managed

## Endpoints

| Method | Path | Request | Success | Important errors |
|---|---|---|---|---|
| POST | `/api/events` | CreateEventDto | 201 Event | 400 invalid data |
| GET | `/api/events` | — | 200 Event[] | — |
| GET | `/api/events/:id` | — | 200 Event | 404 not found |
| POST | `/api/events/:id/register` | — | 201 Event | 400 past/full; 404 missing; 409 already registered |

## Rules agreed with frontend
1. The API derives `createdBy` and registration user ID from the authenticated session.
2. The frontend must not send `userId` in the registration body.
3. The event end time must be later than its start time.
4. Event capacity cannot be exceeded.
5. A user can register only once for a given event.
6. Listing returns events ordered by start time, earliest first.
