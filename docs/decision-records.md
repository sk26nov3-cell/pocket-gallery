# Pocket Gallery — Design decision records D1–D13

These records describe the current implementation. Confirm each record against the running app and add your own screenshots / measurements before submission. The ISO 25010 characteristics are named as design goals, not a claim of formal certification.

## D1 — Navigation
- **Need:** Raili must not get lost; Mikko needs quick access to saved works.
- **Options:** (1) nested menu; (2) three persistent bottom tabs; (3) separate home screen.
- **Choice:** Search, Saved and Settings remain visible in a bottom tab bar; detail has a clear Back action.
- **Why:** Familiar mobile conventions, recognition rather than recall, and consistent navigation support learnability. ISO 25010: operability / usability.
- **Cost:** The tab bar consumes vertical space.
- **Code:** `App.tsx`, tab bar and `DetailScreen.tsx`.
- **Evidence:** Add screenshot showing all tabs and detail Back control; test navigation with one hand.

## D2 — Search activation
- **Need:** Avoid accidental requests and let users formulate a search.
- **Options:** (1) request on every keystroke; (2) debounce; (3) explicit Search button.
- **Choice:** Search starts from a button or keyboard Search action.
- **Why:** Gives clear control and predictable feedback; avoids unnecessary network requests. ISO 25010: resource utilisation and operability.
- **Cost:** One extra action before results appear.
- **Code:** `screens/SearchScreen.tsx`, `hooks/useArtworkSearch.ts`.
- **Evidence:** Record number of requests while typing and after tapping Search.

## D3 — Results layout
- **Need:** Raili needs readable artwork titles; Mikko needs useful scanning on a phone.
- **Options:** (1) dense grid; (2) compact text list; (3) image-led vertical cards.
- **Choice:** Vertical cards show a large image, title and creator.
- **Why:** Alignment, repetition, proximity and hierarchy make records easy to scan. ISO 25010: usability.
- **Cost:** Fewer results fit on one screen.
- **Code:** `components/ArtworkCard.tsx`, `screens/SearchScreen.tsx`.
- **Evidence:** Add a screenshot of results and inspect at the largest device font setting.

## D4 — Page size and pagination
- **Need:** Mikko has a limited data plan; the app must not download an unbounded result set.
- **Options:** (1) request all results; (2) small fixed pages; (3) infinite scroll with no limit.
- **Choice:** Request 20 results and offer a Load more button.
- **Why:** A bounded page limits response size and gives the user control. ISO 25010: resource utilisation and capacity.
- **Cost:** The user must request the next page.
- **Code:** `api/museum.ts` (`PAGE_SIZE`), `hooks/useArtworkSearch.ts`.
- **Evidence:** Inspect requests and verify the `limit=20` and increasing `skip` values.

## D5 — Detail hierarchy and missing data
- **Need:** Raili wants a large image and legible facts; incomplete museum records must not look broken.
- **Options:** (1) show empty labels; (2) hide missing facts; (3) invent fallback facts.
- **Choice:** Show the image first, then title, creator and only facts that exist. Use clear fallback text for absent creator/image.
- **Why:** Hierarchy and proximity group related facts; correctness means not fabricating data. ISO 25010: usability and functional correctness.
- **Cost:** Some detail screens contain fewer facts.
- **Code:** `screens/DetailScreen.tsx`, `api/types.ts`.
- **Evidence:** Screenshot one complete and one incomplete artwork record.

## D6 — Save and remove
- **Need:** Saving must be obvious and easy to reach.
- **Options:** (1) unlabeled heart icon; (2) text button; (3) swipe gesture.
- **Choice:** Full-width labelled Save artwork / Remove from saved works button.
- **Why:** Strong contrast, large target and explicit wording support error prevention and inclusivity. ISO 25010: accessibility / usability.
- **Cost:** The control takes more screen space.
- **Code:** `screens/DetailScreen.tsx`, `components/ActionButton.tsx`, `hooks/useSavedArtworks.ts`.
- **Evidence:** Add screenshot and measure target dimensions on device.

## D7 — Visual style
- **Need:** Raili needs calm, high contrast and clear type; the app needs consistent patterns.
- **Options:** (1) many accent colours; (2) one restrained palette; (3) dark-only theme.
- **Choice:** Warm neutral surfaces, dark text, one green action colour, repeated spacing and typography; optional high contrast palette.
- **Why:** Contrast, repetition, balance and space establish a stable hierarchy. ISO 25010: usability / accessibility.
- **Cost:** A restrained palette is less decorative.
- **Code:** `theme/theme.ts`, all screen and component styles.
- **Evidence:** Capture normal and high-contrast screens and test text scaling.

## D8 — Feedback for actions
- **Need:** Both personas need to know whether a search, save, removal or database read is happening or finished.
- **Options:** (1) silent changes; (2) generic spinner only; (3) action-specific loading, empty, error and success feedback.
- **Choice:** Search and saved screens display loading, empty and error states; save/remove use confirmation alerts; recovery actions retry or reload.
- **Why:** Feedback makes system status visible and reduces uncertainty. ISO 25010: usability and reliability.
- **Cost:** More UI states and code paths must be maintained.
- **Code:** `components/Feedback.tsx`, `hooks/useArtworkSearch.ts`, `hooks/useSavedArtworks.ts`, `App.tsx`.
- **Evidence:** Complete the state table and add screenshots for every state.

### D8 state table

| Action | Loading | Success | Empty | Error / recovery |
|---|---|---|---|---|
| Search | Searching the collection | Result cards and total | No artworks found; change query | Friendly message; Try again |
| Load more | Loading more artworks | Additional cards appended | No more button when total reached | Error message; press Load more again |
| Read saved | Loading saved works | Saved cards | No saved artworks yet | Reload action |
| Save | Button loading | “Artwork saved” confirmation | Not applicable | Friendly alert; retry |
| Remove | Database operation | “Artwork removed” confirmation | List becomes empty if last item | Friendly alert; retry |
| Settings | Initial settings read | Switch reflects stored value | Defaults false | Defaults used if setting read fails |

### D8 state diagram (Mermaid)

```mermaid
stateDiagram-v2
  [*] --> Idle
  Idle --> Loading: user starts action
  Loading --> Success: operation completes
  Loading --> Empty: no records
  Loading --> Error: request or database fails
  Error --> Loading: retry / reload
  Success --> Loading: next action
  Empty --> Loading: new search
```

## D9 — Error messages and recovery
- **Need:** Mikko may lose connectivity; users should not see raw exceptions.
- **Options:** (1) expose technical error; (2) show generic failure with no next step; (3) plain-language message and retry.
- **Choice:** API errors are translated to short messages and retry is available for search; saved list has reload.
- **Why:** Errors are handled by the system and recovery is visible. ISO 25010: fault tolerance / recoverability.
- **Cost:** Messages are less detailed for technical troubleshooting.
- **Code:** `api/museum.ts`, `hooks/useArtworkSearch.ts`, `screens/SearchScreen.tsx`, `screens/SavedScreen.tsx`.
- **Evidence:** Turn on airplane mode and capture the message and retry action.

## D10 — Accessibility
- **Need:** Raili uses the largest font and sometimes a screen reader.
- **Options:** (1) icons without labels; (2) small fixed text; (3) labelled controls, scalable text and large targets.
- **Choice:** Controls have accessible labels/roles, artwork cards describe their content, buttons have a 52-point minimum height and text uses `allowFontScaling`.
- **Why:** Inclusivity, contrast and recognition support accessible operation. ISO 25010: accessibility / usability.
- **Cost:** Larger controls reduce visible content density.
- **Code:** `components/ActionButton.tsx`, `components/ArtworkCard.tsx`, screen files.
- **Evidence:** Test TalkBack / VoiceOver and largest font size; add screenshots.

## D11 — Settings and defaults
- **Need:** Raili wants stronger contrast; Mikko wants to control image data use.
- **Options:** (1) automatic settings; (2) settings hidden in a menu; (3) visible switches with clear descriptions.
- **Choice:** Settings tab contains High contrast and Data saver switches, defaulting off and persisting their values in SQLite.
- **Why:** Explicit controls support learnability and user control. Control → state → style. ISO 25010: operability / adaptability.
- **Cost:** Settings add another screen and persisted state.
- **Code:** `screens/SettingsScreen.tsx`, `hooks/useSettings.ts`, `db/repository.ts`, `theme/theme.ts`.
- **Evidence:** Toggle each setting, restart the app and confirm the values persist.

## D12 — Data storage and offline behaviour
- **Need:** Mikko must reopen saved works without a connection.
- **Options:** (1) keep favourites only in memory; (2) store IDs and fetch again; (3) store artwork metadata and cache the image locally where possible.
- **Choice:** Store artwork fields in SQLite and attempt to cache its image in the app document directory when saving. Settings are stored in SQLite too.
- **Why:** Local persistence supports continuity and availability; network data remains separate from local user data. ISO 25010: reliability / fault tolerance.
- **Cost:** Local storage use increases; image caching can fail or consume space.
- **Code:** `db/schema.ts`, `db/client.ts`, `db/repository.ts`, `db/imageCache.ts`.
- **Evidence:** Save a work, enable airplane mode, restart, and open the saved record. Record whether its cached image is available.

### D12 ER diagram

```mermaid
erDiagram
  SAVED_ARTWORKS {
    integer id PK
    text title
    text creator
    text creation_date
    text current_location
    text tombstone
    text image_url
    text cached_image_uri
    text museum_url
    text saved_at
  }
  SETTINGS {
    text key PK
    text value
  }
```

## D13 — Code structure
- **Need:** The app should be understandable and maintainable; screens should not mix network, persistence and presentation.
- **Options:** (1) all logic in App.tsx; (2) separate files by screen only; (3) separate screens, components, hooks, API, database and theme.
- **Choice:** Layered folders with hooks coordinating state, API functions handling network calls and repositories handling SQLite.
- **Why:** Separation of concerns and a clear model/view boundary make changes easier to reason about. ISO 25010: maintainability / modifiability.
- **Cost:** More files and imports.
- **Code:** `app` (root `App.tsx`), `screens/`, `components/`, `hooks/`, `api/`, `db/`, `theme/`.
- **Evidence:** Review that screen files contain neither `fetch` nor SQL statements.
