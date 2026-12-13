# Persona-specific decisions (E1–E3)

The assignment's report Grade 3 threshold requires D8–D13. These extra persona records are included as planning notes, but should be treated as fully evidenced only after the device tests are completed.

## E1 — Raili: comfort view
- **Need:** See an artwork clearly without surrounding result-list distractions.
- **Options:** (1) open a small preview; (2) open a dedicated detail view with a large image; (3) open an external museum webpage.
- **Choice:** Dedicated detail view with a large image and available facts.
- **Why:** Visual hierarchy and space prioritise the artwork; ISO 25010: accessibility / usability.
- **Cost:** Detail view requires navigation away from the results.
- **Code:** `screens/DetailScreen.tsx`.
- **Evidence:** Add screenshot on a phone with largest font enabled.

## E2 — Raili: high contrast
- **Need:** Distinguish text and controls more easily.
- **Options:** (1) rely on device theme; (2) offer a high-contrast in-app setting.
- **Choice:** High contrast switch selects a stronger palette and persists the setting.
- **Why:** Contrast and user control support inclusivity; ISO 25010: accessibility.
- **Cost:** The high-contrast palette is less subtle.
- **Code:** `theme/theme.ts`, `hooks/useSettings.ts`, `screens/SettingsScreen.tsx`.
- **Evidence:** Compare normal and high-contrast screenshots.

## E3 — Mikko: data saver and continuity
- **Need:** Reduce automatic image traffic and retain saved information between sessions.
- **Options:** (1) load all images automatically; (2) require a tap for result-list images; (3) disable images entirely.
- **Choice:** Data saver disables automatic result-list images; saved records and settings are local.
- **Why:** User control and resource use; ISO 25010: resource utilisation / reliability.
- **Cost:** One extra tap to load an image; image cache consumes device storage.
- **Code:** `components/ArtworkCard.tsx`, `db/imageCache.ts`, `db/repository.ts`.
- **Evidence:** Capture result list with data saver on and open a saved item offline.
