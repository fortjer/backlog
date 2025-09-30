<script lang="ts">
  import { goto } from '$app/navigation';

  let fstrgamename = '';  // This is what we're sending to the API
  let fdtmoriginalrelease = '';  // Declare this variable
  let submitting = false;

  async function addGame() {
    if (!fstrgamename.trim()) return;
    
    submitting = true;
    try {
      const gameData: any = { 
        fstrgamename: fstrgamename.trim() 
      };
      
      // Only include release date if provided
      if (fdtmoriginalrelease) {
        gameData.fdtmoriginalrelease = fdtmoriginalrelease;
      }

      console.log('Sending game data:', gameData);

      const response = await fetch('/api/games', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(gameData)
      });
      
      console.log('Response status:', response.status);
      
      if (response.ok) {
        const game = await response.json();
        console.log('Game created:', game);
        goto(`/games/${game.fi64gamekey}`);
      } else {
        const errorData = await response.json();
        console.log('Error response:', errorData);
        alert('Failed to add game: ' + errorData.details);
      }
    } catch (error) {
      console.error('Fetch error:', error);
      alert('Failed to add game');
    } finally {
      submitting = false;
    }
  }
</script>

<main class="container">
  <h1>Add New Game</h1>

  <form on:submit|preventDefault={addGame} class="game-form">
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
    
    <div class="form-actions">
      <button type="submit" disabled={submitting || !fstrgamename.trim()}>
        {submitting ? 'Adding...' : 'Add Game'}
      </button>
      <a href="/" class="cancel-link">Cancel</a>
    </div>
  </form>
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
</style>