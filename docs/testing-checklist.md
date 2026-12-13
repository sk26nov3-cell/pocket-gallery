# Break-it testing record

**Important:** This is a test plan and blank evidence log. It is not a claim that the tests have been executed. Run the tests on your own Android/iOS device and fill in the observed result, device, date and screenshot filename.

| ID | Test | Expected behaviour | Actual result | Evidence |
|---|---|---|---|---|
| T1 | Search a known subject, e.g. cat | Results show image, title and creator | Pending device test | Add screenshot |
| T2 | Search a nonsense word | Friendly empty state; no crash | Pending device test | Add screenshot |
| T3 | Search with airplane mode enabled | Friendly error and retry option | Pending device test | Add screenshot |
| T4 | Load more results | Next page is appended; no duplicates expected from offset | Pending device test | Add screenshot |
| T5 | Open an artwork with missing creator/date/location | Missing facts are hidden or clearly described | Pending device test | Add screenshot |
| T6 | Save an artwork, close and restart app | Saved item remains in SQLite | Pending device test | Add screenshot |
| T7 | Save artwork, airplane mode, open from Saved | Metadata opens offline; cached image appears if download succeeded | Pending device test | Add screenshot |
| T8 | Remove the last saved item | Empty state appears | Pending device test | Add screenshot |
| T9 | Set largest system font | Main content and controls remain readable | Pending device test | Add screenshot |
| T10 | Enable high contrast, restart | High contrast remains enabled | Pending device test | Add screenshot |
| T11 | Enable data saver | Search result images are not loaded automatically; tap loads one | Pending device test | Add screenshot |
| T12 | Tap Search / Save repeatedly | No crash; feedback remains understandable | Pending device test | Add screenshot |
| T13 | Use a very long artwork title | Text wraps without hiding controls | Pending device test | Add screenshot |
| T14 | Rapidly submit two searches | Older request is cancelled; latest query wins | Pending device test | Add screenshot |

## Test task success criteria

1. **Raili:** Search for “cat”, open a result and view its image and available facts. Success: title, image and available facts are readable; controls are announced by the screen reader.
2. **Raili:** Enable high contrast and use the largest system font. Success: text remains legible and actions remain operable without clipping.
3. **Mikko:** Save one artwork, enable airplane mode, restart the app and open Saved. Success: saved metadata opens without a network; cached image opens if the cache download succeeded.
