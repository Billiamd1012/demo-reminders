# iOS Reminders Demo — Implementation Plan

## Build a polished iOS Reminders clone as a single-page Svelte app with localStorage persistence.

**Tech Stack:** Svelte 5 (runes syntax) + Vite, vanilla CSS, localStorage, no backend
**Output:** Static build in `dist/` served by nginx

### Component Tree
```
App.svelte
├── Sidebar.svelte (list selector + new list button)
│   └── ListItem (colored dot + name + item count)
└── MainPanel.svelte
    ├── ListHeader (title + color bar)
    ├── AddItem.svelte (input + button)
    └── ReminderItem.svelte (circle checkbox + text + swipe-to-delete)
```

### Data Model (lib/stores.js)
```js
// Svelte writable store synced to localStorage
// { lists: [{ id, name, color, items: [{ id, text, done }] }] }
```

### Tasks

---

### Task 1: Scaffold Svelte project
```bash
npm create vite@latest . -- --template svelte
npm install
```
Strip boilerplate, clear App.svelte to empty shell.

---

### Task 2: Create store (lib/stores.js)
- Svelte writable store with initial data: 2 default lists ("Reminders" blue, "Groceries" green) each with 2 sample items
- `subscribe` to auto-sync to `localStorage.setItem('reminders-data', ...)`
- Export helper: `addList(name, color)`, `deleteList(id)`, `addItem(listId, text)`, `toggleItem(listId, itemId)`, `deleteItem(listId, itemId)`

---

### Task 3: App.svelte layout shell
- Flexbox row: Sidebar (260px, fixed) | MainPanel (flex-1)
- System font stack: `-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif`
- Background: `#f2f2f7` (iOS system gray)

---

### Task 4: Sidebar.svelte
- "Lists" header at top
- Scrollable list of user lists showing: colored circle (12px, filled), name, item count badge
- "+ New List" button at bottom with subtle border-top separator
- Active list highlighted with iOS-style blue tint
- Click switches active list in store

---

### Task 5: MainPanel.svelte
- White card container with rounded corners (12px), subtle shadow
- ListHeader: list name + thin color bar at top of card
- Renders AddItem + mapped ReminderItem components for active list
- Empty state: "No items" in gray italic text

---

### Task 6: ReminderItem.svelte
- Circular checkbox (24px): border 2px #c7c7cc, empty. On done → filled with accent color + white checkmark (SVG). Scale bounce animation (0.8→1.1→1.0, 200ms)
- Item text: strike-through + gray when done, smooth color transition
- Swipe left to reveal red "Delete" button (touch + mouse via pointer events)
- Click checkbox toggles done state

---

### Task 7: AddItem.svelte
- Text input with placeholder "New Reminder"
- On Enter or "+" button click: add item, clear input, focus back
- Subtle bottom border on the input

---

### Task 8: Polish
- Smooth transitions on list switch (crossfade)
- iOS-style segmented control feel for list selection
- Favicon (iOS Reminders icon or generic list icon)
- Title: "Reminders" in browser tab

---

### Task 9: Build & verify
```bash
npm run build
```
Output should be a clean `dist/` directory. Test with `npx serve dist` locally.

### Colors (iOS Reminders palette)
```js
const COLORS = [
  { name: 'Red',    hex: '#FF3B30' },
  { name: 'Orange', hex: '#FF9500' },
  { name: 'Yellow', hex: '#FFCC00' },
  { name: 'Green',  hex: '#34C759' },
  { name: 'Blue',   hex: '#007AFF' },
  { name: 'Purple', hex: '#AF52DE' },
  { name: 'Gray',   hex: '#8E8E93' },
]
```
