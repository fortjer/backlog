<script lang="ts">
  import { page } from '$app/stores';
  import { onMount } from 'svelte';
  import { goto } from '$app/navigation';
  import type { Game } from '$lib/db/schema';

  let game: Game | null = null;
  let fstrgamename = '';
  let fdtmoriginalrelease = '';
  let title = '';
  let loading = true;
  let submitting = false;
  let error = '';

  onMount(async () => {
    await fetchGame();
  });

 async function fetchGame() {
    try {
      console.log('Fetching game with ID:', $page.params.id);
      const response = await fetch(`/api/games/${$page.params.id}`);
      console.log('Response status:', response.status);
      console.log('Response ok:', response.ok);
      
      if (response.ok) {
        game = await response.json();
        console.log('Game data:', game);
        fstrgamename = game.fstrgamename;
        fdtmoriginalrelease = game.fdtmoriginalrelease || '';
      } else {
        const errorData = await response.text();
        console.log('Error response:', errorData);
        error = 'Game not found';
      }
    } catch (err) {
      console.error('Fetch error:', err);
      error = 'Failed to load game';
    } finally {
      loading = false;
    }
  }

  async function updateGame() {
    if (!fstrgamename.trim() || !game) return;  // Change: title → fstrgamename
    
    submitting = true;
    try {
      const gameData: any = { 
        fstrgamename: fstrgamename.trim()  // Change: send correct field name
      };
      
      // Include release date if provided
      if (fdtmoriginalrelease) {
        gameData.fdtmoriginalrelease = fdtmoriginalrelease;
      }

      console.log('Sending game data:', gameData);

      const response = await fetch(`/api/games/${game.fi64gamekey}`, {  // Change: game.id → game.fi64gamekey
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(gameData)  // Change: send gameData object instead of title
      });
      
      if (response.ok) {
        goto(`/games/${game.fi64gamekey}`);  // Change: game.id → game.fi64gamekey
      } else {
        const errorData = await response.json();
        console.log('Error response:', errorData);
        alert('Failed to update game: ' + errorData.details);
      }
    } catch (error) {
      console.error('Update error:', error);
      alert('Failed to update game');
    } finally {
      submitting = false;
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
    <h1>Edit Game</h1>

    <form on:submit|preventDefault={updateGame} class="game-form">
      <div class="form-group">
        <label for="gamename">Game Name</label>
        <input 
          id="gamename"
          bind:value={fstrgamename}
          placeholder="Enter game name" 
          required 
          disabled={submitting}
        />
      </div>

      <div class="form-group">
        <label for="releasedate">Original Release Date</label>
        <input 
          id="releasedate"
          type="date"
          bind:value={fdtmoriginalrelease} 
          disabled={submitting}
        />
      </div>
      
      <div class="form-actions">
        <button type="submit" disabled={submitting || !fstrgamename.trim()}>
          {submitting ? 'Updating...' : 'Update Game'}
        </button>
        <a href="/games/{game.fi64gamekey}" class="cancel-link">Cancel</a>
      </div>
    </form>
  {/if}
</main>

<style>
  .container {
    max-width: 600px;
    margin: 0 auto;
    padding: 2rem;
  }

  .game-form {
    background: #f9f9f9;
    padding: 2rem;
    border-radius: 8px;
  }

  .form-group {
    margin-bottom: 1.5rem;
  }

  label {
    display: block;
    margin-bottom: 0.5rem;
    font-weight: bold;
  }

  input {
    width: 100%;
    padding: 0.75rem;
    border: 1px solid #ddd;
    border-radius: 4px;
    font-size: 1rem;
  }

  .form-actions {
    display: flex;
    gap: 1rem;
    align-items: center;
  }

  button {
    padding: 0.75rem 1.5rem;
    background: #007acc;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    font-size: 1rem;
  }

  button:disabled {
    background: #ccc;
    cursor: not-allowed;
  }

  .cancel-link {
    color: #666;
    text-decoration: none;
  }

  .error {
    color: #dc3545;
  }
</style>