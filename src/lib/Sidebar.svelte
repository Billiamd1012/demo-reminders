<script>
  import { reminders, setActiveList, addList, COLORS } from './stores.js'

  let colorIndex = $state(0)

  function handleNewList() {
    const name = prompt('New list name')
    if (!name?.trim()) return

    const color = COLORS[colorIndex % COLORS.length].hex
    colorIndex++
    addList(name.trim(), color)
  }

  function remainingCount(items) {
    return items.filter((item) => !item.done).length
  }
</script>

<aside class="sidebar">
  <header class="sidebar-header">
    <h1>Lists</h1>
  </header>

  <nav class="list-nav">
    {#each $reminders.lists as list (list.id)}
      <button
        class="list-item"
        class:active={list.id === $reminders.activeListId}
        onclick={() => setActiveList(list.id)}
      >
        <span class="dot" style="background-color: {list.color}"></span>
        <span class="name">{list.name}</span>
        <span class="count">{remainingCount(list.items)}</span>
      </button>
    {/each}
  </nav>

  <footer class="sidebar-footer">
    <button class="new-list-btn" onclick={handleNewList}>+ New List</button>
  </footer>
</aside>

<style>
  .sidebar {
    width: 260px;
    flex-shrink: 0;
    display: flex;
    flex-direction: column;
    background: #f2f2f7;
    border-right: 1px solid #d1d1d6;
    height: 100vh;
    position: sticky;
    top: 0;
  }

  .sidebar-header {
    padding: 24px 20px 12px;
  }

  .sidebar-header h1 {
    margin: 0;
    font-size: 28px;
    font-weight: 700;
    color: #1c1c1e;
    letter-spacing: -0.5px;
  }

  .list-nav {
    flex: 1;
    overflow-y: auto;
    padding: 8px 12px;
  }

  .list-item {
    display: flex;
    align-items: center;
    gap: 10px;
    width: 100%;
    padding: 10px 12px;
    border: none;
    border-radius: 10px;
    background: transparent;
    cursor: pointer;
    text-align: left;
    font-size: 15px;
    color: #1c1c1e;
    transition: background 0.2s ease, transform 0.15s ease;
  }

  .list-item:hover {
    background: rgba(0, 0, 0, 0.04);
  }

  .list-item.active {
    background: rgba(0, 122, 255, 0.12);
    color: #007aff;
  }

  .list-item.active .name {
    font-weight: 600;
  }

  .dot {
    width: 12px;
    height: 12px;
    border-radius: 50%;
    flex-shrink: 0;
  }

  .name {
    flex: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .count {
    font-size: 13px;
    color: #8e8e93;
    min-width: 20px;
    text-align: right;
  }

  .list-item.active .count {
    color: #007aff;
    opacity: 0.8;
  }

  .sidebar-footer {
    border-top: 1px solid #d1d1d6;
    padding: 12px;
  }

  .new-list-btn {
    width: 100%;
    padding: 10px 12px;
    border: none;
    border-radius: 10px;
    background: transparent;
    color: #007aff;
    font-size: 15px;
    font-weight: 500;
    cursor: pointer;
    text-align: left;
    transition: background 0.2s ease;
  }

  .new-list-btn:hover {
    background: rgba(0, 122, 255, 0.08);
  }
</style>
