# Public Properties

Guest-facing property pages, available without signing in. The module has a page for browsing all properties and a page for viewing an individual property's details.

## Structure

- `components/` — UI shared across public property browsing pages, split into `atoms`, `molecules`, and `organisms`.
- `browse/` — page-specific UI and logic for browsing all public properties.
- `details/` — page-specific UI and logic for viewing one property's details.
- `utils/` — helpers shared across public property browsing pages.

Each page's own UI and helpers belong in its page folder. Both pages follow the same component structure: `components/atoms`, `components/molecules`, `components/organisms`, and `utils/`.
