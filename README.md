# Pocket Gallery

A React Native + Expo application for searching and saving artworks from the Cleveland Museum of Art Open Access collection.

## Requirements

- Node.js LTS
- npm
- Expo Go on a compatible Android/iOS device, or an emulator
- Internet connection for artwork search and first-time image downloads

## Run the application

```bash
npm install
npx expo start
```

Scan the QR code with Expo Go. For an Android emulator, use:

```bash
npm run android
```

Check TypeScript:

```bash
npm run typecheck
```

## Expo / framework version

- Expo SDK: 54 (`expo ~54.0.0`)
- React Native: 0.81.5
- React: 19.1.0
- TypeScript: 5.9

Package versions may receive compatible patch updates when installed. If Expo reports a version mismatch, run `npx expo install --fix`.

## Main features

- Search artworks with a deliberate Search button (avoids sending a request for every keystroke).
- Paginated results (20 items per request).
- Artwork details and graceful handling of missing fields.
- Favourites stored in SQLite through Drizzle ORM.
- Saved artwork metadata remains available offline. When an image is available, the app attempts to cache it locally at save time.
- High-contrast theme and data-saver setting, persisted in SQLite.
- Loading, empty, error and success feedback with recovery actions.
- Accessible labels, large controls and scalable text.

## Project structure

```text
app/                 App entry point and application composition
api/                 Cleveland Museum API client and API types
components/          Reusable artwork cards, buttons and feedback UI
db/                  SQLite connection, Drizzle schema and repositories
design/              Three low-fidelity screen sketches
docs/                Decision records, diagrams and test checklist
hooks/               Search, saved works and settings state
screens/             Search, detail, saved and settings screens
theme/               Colours, spacing and typography
```

Screens do not call `fetch` and do not contain SQL. Network access is isolated in `api/`; persistence is isolated in `db/`.

## Data source and licence

Cleveland Museum of Art Open Access API:
https://openaccess-api.clevelandart.org/

The app requests records with `has_image=1` and `cc0=1`, uses a fixed page size, and displays the collection source in the interface. Follow the museum's current API terms and attribution guidance when publishing.

## Database

The database is created on first launch. The schema contains:
- `saved_artworks`: artwork ID, title, creator, dates, source image URL, cached image URI and saved timestamp.
- `settings`: key/value pairs for high contrast and data saver.

Drizzle ORM is used for typed database operations. The database module initializes the schema before repository operations.

## Important hand-in steps

This folder is a ready-to-open project, but it does not create your personal GitHub history. To meet the assignment's repository-history requirements yourself:

1. Create a public GitHub repository.
2. Commit an empty Expo project first (before copying in the application files).
3. Add these files and commit in small, understandable steps (at least eight commits).
4. Keep your three sketches in `design/`.
5. Add the tags `before-test` and `v1-final` at the appropriate points.
6. Replace the report's testing placeholders with screenshots and results from your own device.
7. Put your public repository URL on the report's first page.

## Testing note

The included test checklist is a plan, not proof that tests have already passed. Run it on a physical device and record actual outcomes before submission.
