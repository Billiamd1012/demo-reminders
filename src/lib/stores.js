import { writable } from 'svelte/store'

export const COLORS = [
  { name: 'Red', hex: '#FF3B30' },
  { name: 'Orange', hex: '#FF9500' },
  { name: 'Yellow', hex: '#FFCC00' },
  { name: 'Green', hex: '#34C759' },
  { name: 'Blue', hex: '#007AFF' },
  { name: 'Purple', hex: '#AF52DE' },
  { name: 'Gray', hex: '#8E8E93' },
]

const STORAGE_KEY = 'reminders-data'

const DEFAULT_DATA = {
  activeListId: 'list-reminders',
  lists: [
    {
      id: 'list-reminders',
      name: 'Reminders',
      color: '#007AFF',
      items: [
        { id: 'item-1', text: 'Buy milk', done: false },
        { id: 'item-2', text: 'Call mom', done: true },
      ],
    },
    {
      id: 'list-groceries',
      name: 'Groceries',
      color: '#34C759',
      items: [
        { id: 'item-3', text: 'Eggs', done: false },
        { id: 'item-4', text: 'Bread', done: false },
      ],
    },
  ],
}

function loadFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw)
  } catch {
    /* ignore corrupt storage */
  }
  return DEFAULT_DATA
}

function generateId() {
  return crypto.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`
}

export const reminders = writable(loadFromStorage())

reminders.subscribe((value) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(value))
})

export function setActiveList(id) {
  reminders.update((state) => ({ ...state, activeListId: id }))
}

export function addList(name, color) {
  const id = generateId()
  reminders.update((state) => ({
    ...state,
    activeListId: id,
    lists: [...state.lists, { id, name, color, items: [] }],
  }))
  return id
}

export function deleteList(id) {
  reminders.update((state) => {
    const lists = state.lists.filter((l) => l.id !== id)
    let activeListId = state.activeListId
    if (activeListId === id) {
      activeListId = lists[0]?.id ?? null
    }
    return { ...state, lists, activeListId }
  })
}

export function addItem(listId, text) {
  const trimmed = text.trim()
  if (!trimmed) return

  const id = generateId()
  reminders.update((state) => ({
    ...state,
    lists: state.lists.map((list) =>
      list.id === listId
        ? { ...list, items: [...list.items, { id, text: trimmed, done: false }] }
        : list,
    ),
  }))
}

export function toggleItem(listId, itemId) {
  reminders.update((state) => ({
    ...state,
    lists: state.lists.map((list) =>
      list.id === listId
        ? {
            ...list,
            items: list.items.map((item) =>
              item.id === itemId ? { ...item, done: !item.done } : item,
            ),
          }
        : list,
    ),
  }))
}

export function deleteItem(listId, itemId) {
  reminders.update((state) => ({
    ...state,
    lists: state.lists.map((list) =>
      list.id === listId
        ? { ...list, items: list.items.filter((item) => item.id !== itemId) }
        : list,
    ),
  }))
}
