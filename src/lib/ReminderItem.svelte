<script>
  import { toggleItem, deleteItem } from './stores.js'

  let { listId, item, color } = $props()

  let offsetX = $state(0)
  let dragging = $state(false)
  let startX = $state(0)
  let startOffset = $state(0)
  let justSwiped = $state(false)

  const DELETE_WIDTH = 72
  const SWIPE_THRESHOLD = 40

  function handleToggle() {
    if (justSwiped) {
      justSwiped = false
      return
    }
    toggleItem(listId, item.id)
  }

  function onPointerDown(e) {
    if (e.button !== 0) return
    dragging = true
    startX = e.clientX
    startOffset = offsetX
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  function onPointerMove(e) {
    if (!dragging) return
    const delta = e.clientX - startX
    offsetX = Math.min(0, Math.max(-DELETE_WIDTH, startOffset + delta))
  }

  function onPointerUp() {
    if (!dragging) return
    dragging = false

    if (offsetX < -SWIPE_THRESHOLD) {
      offsetX = -DELETE_WIDTH
      justSwiped = true
    } else {
      offsetX = 0
    }
  }

  function handleDelete() {
    deleteItem(listId, item.id)
  }
</script>

<div class="item-wrapper">
  <div class="delete-bg">
    <button class="delete-btn" onclick={handleDelete}>Delete</button>
  </div>

  <div
    class="item-content"
    class:dragging
    role="listitem"
    style="transform: translateX({offsetX}px)"
    onpointerdown={onPointerDown}
    onpointermove={onPointerMove}
    onpointerup={onPointerUp}
    onpointercancel={onPointerUp}
  >
    <button
      class="checkbox"
      class:done={item.done}
      style:--accent={color}
      onclick={handleToggle}
      aria-label={item.done ? 'Mark incomplete' : 'Mark complete'}
    >
      {#if item.done}
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M6 12.5L10 16.5L18 8"
            stroke="white"
            stroke-width="2.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      {/if}
    </button>

    <span class="text" class:done={item.done}>{item.text}</span>
  </div>
</div>

<style>
  .item-wrapper {
    position: relative;
    overflow: hidden;
  }

  .delete-bg {
    position: absolute;
    inset: 0;
    display: flex;
    justify-content: flex-end;
    align-items: stretch;
    background: #ff3b30;
  }

  .delete-btn {
    width: 72px;
    border: none;
    background: transparent;
    color: #fff;
    font-size: 14px;
    font-weight: 500;
    cursor: pointer;
  }

  .item-content {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px 20px;
    background: #fff;
    touch-action: pan-y;
    transition: transform 0.2s ease;
    will-change: transform;
  }

  .item-content.dragging {
    transition: none;
  }

  .checkbox {
    width: 24px;
    height: 24px;
    border-radius: 50%;
    border: 2px solid #c7c7cc;
    background: transparent;
    flex-shrink: 0;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0;
    transition: border-color 0.2s ease, background 0.2s ease, transform 0.2s ease;
  }

  .checkbox svg {
    width: 14px;
    height: 14px;
  }

  .checkbox.done {
    background: var(--accent);
    border-color: var(--accent);
    animation: bounce 200ms ease;
  }

  @keyframes bounce {
    0% {
      transform: scale(0.8);
    }
    50% {
      transform: scale(1.1);
    }
    100% {
      transform: scale(1);
    }
  }

  .text {
    flex: 1;
    font-size: 16px;
    color: #1c1c1e;
    transition: color 0.2s ease, opacity 0.2s ease;
    user-select: none;
  }

  .text.done {
    color: #8e8e93;
    text-decoration: line-through;
  }
</style>
