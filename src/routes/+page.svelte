<script lang="ts">
  import { onMount } from 'svelte';
  import type { Game } from '$lib/db/schema';

  let games: Game[] = [];
  let loading = true;

  onMount(async () => {
    await fetchGames();
  });

  async function fetchGames() {
    try {
      const response = await fetch('/api/games');
      games = await response.json();
    } catch (error) {
      console.error('Failed to fetch games:', error);
    } finally {
      loading = false;
    }
  }
</script>

<main class="container">
  <h1>Game Library</h1>

  <a href="/games/new" class="add-button">Add New Game</a>

  {#if loading}
    <p>Loading games...</p>
  {:else if games.length === 0}
    <p>No games yet. <a href="/games/new">Add your first game!</a></p>
  {:else}
    <table class="games-table">
      <thead>
        <tr>
          <th>Game Name</th>
          <th>Original Release</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {#each games as game}
          <tr>
            <td>
              <a href="/games/{game.fi64gamekey}" class="game-link">{game.fstrgamename}</a>
            </td>
            <td>{game.fdtmoriginalrelease || 'Unknown'}</td>
            <td>
              <a href="/games/{game.fi64gamekey}/edit">Edit</a>
            </td>
          </tr>
        {/each}
      </tbody>
    </table>
  {/if}
</main>

<style>
  .container {
    max-width: 1000px;
    margin: 0 auto;
    padding: 2rem;
  }

  .add-button {
    display: inline-block;
    padding: 0.75rem 1.5rem;
    background: #007acc;
    color: white;
    text-decoration: none;
    border-radius: 4px;
    margin-bottom: 2rem;
  }

  .games-table {
    width: 100%;
    border-collapse: collapse;
    margin-top: 1rem;
  }

  .games-table th,
  .games-table td {
    padding: 1rem;
    text-align: left;
    border-bottom: 1px solid #ddd;
  }

  .games-table th {
    background: #f5f5f5;
    font-weight: bold;
  }

  .game-link {
    color: #007acc;
    text-decoration: none;
    font-weight: 500;
  }

  .game-link:hover {
    text-decoration: underline;
  }
</style>