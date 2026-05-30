<script>
  import { fade } from 'svelte/transition'
  import { reminders } from './stores.js'
  import AddItem from './AddItem.svelte'
  import ReminderItem from './ReminderItem.svelte'

  let activeList = $derived(
    $reminders.lists.find((l) => l.id === $reminders.activeListId) ?? null,
  )
</script>

<main class="main-panel">
  {#if activeList}
    {#key activeList.id}
      <div class="card" in:fade={{ duration: 200 }} out:fade={{ duration: 150 }}>
        <div class="color-bar" style="background-color: {activeList.color}"></div>

        <header class="list-header">
          <h2>{activeList.name}</h2>
        </header>

        <AddItem listId={activeList.id} />

        <div class="items">
          {#if activeList.items.length === 0}
            <p class="empty">No items</p>
          {:else}
            {#each activeList.items as item (item.id)}
              <ReminderItem
                listId={activeList.id}
                {item}
                color={activeList.color}
              />
            {/each}
          {/if}
        </div>
      </div>
    {/key}
  {:else}
    <div class="card empty-card">
      <p class="empty">Select or create a list</p>
    </div>
  {/if}
</main>

<style>
  .main-panel {
    flex: 1;
    padding: 32px 40px;
    overflow-y: auto;
    min-height: 100vh;
  }

  .card {
    background: #fff;
    border-radius: 12px;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08), 0 4px 12px rgba(0, 0, 0, 0.04);
    overflow: hidden;
    max-width: 680px;
  }

  .color-bar {
    height: 4px;
    width: 100%;
  }

  .list-header {
    padding: 20px 20px 8px;
  }

  .list-header h2 {
    margin: 0;
    font-size: 22px;
    font-weight: 700;
    color: #1c1c1e;
    letter-spacing: -0.3px;
  }

  .items {
    padding-bottom: 8px;
  }

  .empty {
    margin: 0;
    padding: 24px 20px;
    color: #8e8e93;
    font-style: italic;
    font-size: 15px;
  }

  .empty-card {
    padding: 40px 20px;
    text-align: center;
  }
</style>
