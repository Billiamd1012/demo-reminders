<script>
  import { addItem } from './stores.js'

  let { listId } = $props()

  let text = $state('')
  let inputEl = $state(null)

  function submit() {
    if (!text.trim()) return
    addItem(listId, text)
    text = ''
    inputEl?.focus()
  }

  function handleKeydown(e) {
    if (e.key === 'Enter') {
      e.preventDefault()
      submit()
    }
  }
</script>

<div class="add-item">
  <input
    bind:this={inputEl}
    bind:value={text}
    type="text"
    placeholder="New Reminder"
    onkeydown={handleKeydown}
  />
  <button class="add-btn" onclick={submit} aria-label="Add reminder">+</button>
</div>

<style>
  .add-item {
    display: flex;
    align-items: center;
    padding: 0 12px 0 20px;
    border-bottom: 1px solid #e5e5ea;
  }

  input {
    flex: 1;
    border: none;
    outline: none;
    padding: 14px 0;
    font-size: 16px;
    color: #1c1c1e;
    background: transparent;
  }

  input::placeholder {
    color: #c7c7cc;
  }

  .add-btn {
    width: 32px;
    height: 32px;
    border: none;
    border-radius: 50%;
    background: transparent;
    color: #007aff;
    font-size: 24px;
    line-height: 1;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: background 0.15s ease, transform 0.15s ease;
  }

  .add-btn:hover {
    background: rgba(0, 122, 255, 0.1);
  }

  .add-btn:active {
    transform: scale(0.92);
  }
</style>
