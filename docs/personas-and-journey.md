# Users, scenarios and journey

## Persona 1 — Raili, 72
Raili is a retired teacher living in Kuopio who enjoys art. Reduced central vision means she uses the largest phone font and sometimes TalkBack. She browses calmly at home, usually with both hands. She needs a clear hierarchy, strong contrast, large images, text labels and controls that screen readers can explain. Tiny targets, low-contrast text and unexplained icons make the app difficult to use.

**Scenario:** Raili searches for “cat”, scans large artwork cards, opens one painting and views it in a comfortable full-screen-sized detail layout. She reads the title and available facts, then saves the artwork to revisit later.

## Persona 2 — Mikko, 19
Mikko is a first-year student who likes art and photography. He travels by bus between Siilinjärvi and Kuopio, where the network can drop. His older Android phone and small data plan make large automatic downloads undesirable. He needs predictable requests, pagination, data saver, local saved works and useful error feedback.

**Scenario:** Mikko searches for “landscape” while travelling. He chooses which images to load, saves a favourite while connected, and later opens its saved information when the network is unavailable.

## User journey — search and save

```mermaid
flowchart TD
  A[Open Pocket Gallery] --> B[Choose Search tab]
  B --> C[Enter a subject]
  C --> D[Press Search]
  D --> E{Network available?}
  E -- Yes --> F[View artwork results]
  E -- No --> G[Read error and retry]
  G --> D
  F --> H[Open an artwork]
  H --> I[Read image and available facts]
  I --> J[Save artwork]
  J --> K[Confirmation and local SQLite record]
  K --> L[Open Saved works later]
  L --> M[Read saved details offline]
```

**Persona differences:** Raili benefits most from large images, high contrast, readable type and accessible labels at steps F–I. Mikko benefits from limited page size, manually loaded images, clear network errors and local persistence at steps D–G and K–M.

## Test tasks

- **T1 — Raili:** Find an artwork about cats and open its details. Success: result card announces title and artist; the detail screen presents the artwork image and available facts.
- **T2 — Raili:** Enable high contrast and use the largest system font. Success: labels and controls remain readable and usable.
- **T3 — Mikko:** Save an artwork, enable airplane mode, restart and open it from Saved. Success: stored metadata opens offline; a locally cached image is displayed when image caching succeeded.
