<script>
  import Sidebar from './lib/Sidebar.svelte'
  import MainPanel from './lib/MainPanel.svelte'
</script>

<div class="app">
  <Sidebar />
  <MainPanel />
</div>

<style>
  .app {
    display: flex;
    flex-direction: row;
    min-height: 100vh;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    background: #f2f2f7;
  }
</style>
