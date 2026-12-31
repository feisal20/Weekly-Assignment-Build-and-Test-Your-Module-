# Events Module — Testing Checklist

## Unit tests
- [x] Assign creator from authenticated user.
- [x] Start date must be in the future.
- [x] End date must be after start date.
- [x] List ordered by start time.
- [x] Unknown event returns not found.
- [x] Duplicate registration rejected.
- [x] Capacity cannot be exceeded.
- [x] Successful registration saves the current user.

## E2E tests
- [x] Public list endpoint works.
- [x] Anonymous create is rejected.
- [x] Invalid event payload is rejected.
- [x] Authenticated creation works.
- [x] Registration succeeds once and duplicate attempt returns conflict.
- [x] Unknown event returns 404.
- [ ] For a complete second-user capacity test, create/login a second account and assert the second user receives 400 after the first user fills capacity. The e2e spec marks this integration-specific step.

## Before opening the PR
- [ ] Confirm auth decorator import paths match your shared core.
- [ ] Confirm `apiFetch` accepts the shown generic signature and JSON body.
- [ ] Import `EventsModule` into `AppModule`.
- [ ] Register `EventsModule` in the frontend module catalogue.
- [ ] Run unit tests, e2e tests, and both builds.
- [ ] Add test output and screenshots to the pull request description.
