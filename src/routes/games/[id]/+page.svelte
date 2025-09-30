<script lang="ts">
  import { page } from '$app/stores';
  import { onMount } from 'svelte';
  import { goto } from '$app/navigation';
  import type { Game } from '$lib/db/schema';

  let game: Game | null = null;
  let loading = true;
  let error = '';

  onMount(async () => {
    await fetchGame();
  });

  async function fetchGame() {
    try {
      const response = await fetch(`/api/games/${$page.params.id}`);
      if (response.ok) {
        game = await response.json();
      } else {
        error = 'Game not found';
      }
    } catch (err) {
      error = 'Failed to load game';
    } finally {
      loading = false;
    }
  }

  async function deleteGame() {
    if (!confirm('Are you sure you want to delete this game?')) return;
    
    try {
      const response = await fetch(`/api/games/${$page.params.id}`, {
        method: 'DELETE'
      });
      
      if (response.ok) {
        goto('/');
      } else {
        alert('Failed to delete game');
      }
    } catch (err) {
      alert('Failed to delete game');
    }
  }
</script>

<main class="container">
  {#if loading}
    <p>Loading...</p>
  {:else if error}
    <p class="error">{error}</p>
    <a href="/">← Back to games</a>
  {:else if game}
    <div class="game-header">
      <h1>{game.fstrgamename}</h1>
      <div class="actions">
        <a href="/games/{game.fi64gamekey}/edit" class="edit-button">Edit</a>
        <button on:click={deleteGame} class="delete-button">Delete</button>
      </div>
    </div>
    
    <div class="game-details">
      <p><strong>Game Key:</strong> {game.fi64gamekey}</p>
      <p><strong>Original Release:</strong> {game.fdtmoriginalrelease || 'Unknown'}</p>
    </div>
    
    <a href="/" class="back-link">← Back to games</a>
  {/if}
</main>

<style>
  .container {
    max-width: 800px;
    margin: 0 auto;
    padding: 2rem;
  }

  .game-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 2rem;
  }

  .actions {
    display: flex;
    gap: 1rem;
  }

  .edit-button {
    padding: 0.5rem 1rem;
    background: #007acc;
    color: white;
    text-decoration: none;
    border-radius: 4px;
  }

  .delete-button {
    padding: 0.5rem 1rem;
    background: #dc3545;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
  }

  .game-details {
    background: #f9f9f9;
    padding: 1.5rem;
    border-radius: 8px;
    margin-bottom: 2rem;
  }

  .back-link {
    color: #007acc;
    text-decoration: none;
  }

  .error {
    color: #dc3545;
  }
</style>