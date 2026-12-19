# Properties Module

Property management features for signed-in users, including the add-property flow and its shared UI, types, and helpers.

## Structure

- `add/` — components and logic specific to creating a property.
- `components/` — property-management UI shared across property flows.
- `layout/` — layout components used by property-management pages.
- `types/` — TypeScript types for property-management data.
- `utils/` — property-management helpers.

Page-specific UI follows the guest module's component structure: `components/atoms`, `components/molecules`, and `components/organisms`. Page-specific helpers live in that feature's `utils/` folder.
