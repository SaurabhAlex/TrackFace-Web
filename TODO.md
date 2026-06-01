# TODO - GeoFace Attendance Frontend (Next.js)

## Milestone 1: Project foundation
- [x] Add required dependencies (axios, react-hot-toast)

- [x] Add `.env.local.example` and document `NEXT_PUBLIC_API_BASE_URL`

- [x] Create centralized API layer (axios client + services)

- [x] Add auth utilities (token storage + axios auth header)


## Milestone 2: App shell + layout
- [ ] Implement `AppShell` layout (sidebar + topbar)
- [ ] Implement reusable UI primitives (Button, Input, Table, Spinner, Skeleton)
- [ ] Implement toast notifications wrapper

## Milestone 3: Auth + protected routes
- [ ] Implement `RequireAuth` route guard for protected pages
- [ ] Implement `/login` page with validation + loading + error + toasts
- [ ] Update dashboard landing routing

## Milestone 4: Feature pages
- [ ] Implement `/dashboard`
- [ ] Implement `/employees` with employee table + loading/error/empty states
- [ ] Implement `/face-verification` with image preview + upload + success/failure messages

## Milestone 5: Quality checks
- [ ] Run `npm run dev` and manual route verification
- [ ] Run `npm run lint`
- [ ] Ensure TypeScript builds cleanly with `npm run build`

