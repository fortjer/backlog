import { json } from '@sveltejs/kit';
import { db } from '$lib/db';
import { tblgames } from '$lib/db/schema';
import { eq } from 'drizzle-orm';
import type { RequestHandler } from './$types';

// GET single game
export const GET: RequestHandler = async ({ params }) => {
  try {
    console.log('Looking for game with ID:', params.id);
    console.log('ID type:', typeof params.id);
    
    const gameId = parseInt(params.id!);
    console.log('Parsed ID:', gameId);
    
    const game = await db.select().from(tblgames).where(eq(tblgames.fi64gamekey, gameId));
    console.log('Query result:', game);
    
    if (game.length === 0) {
      return json({ error: 'Game not found' }, { status: 404 });
    }
    return json(game[0]);
  } catch (error) {
    console.error('Error fetching single game:', error);
    return json({ error: 'Failed to fetch game' }, { status: 500 });
  }
};

// PUT update game
export const PUT: RequestHandler = async ({ params, request }) => {
  try {
    console.log('PUT request for game ID:', params.id);
    const gameData = await request.json();
    console.log('Update data received:', gameData);
    
    const gameId = parseInt(params.id!);
    const updatedGame = await db
      .update(tblgames)
      .set(gameData)
      .where(eq(tblgames.fi64gamekey, gameId))  // Make sure this is fi64gamekey, not id
      .returning();
    
    console.log('Update result:', updatedGame);
    
    if (updatedGame.length === 0) {
      return json({ error: 'Game not found' }, { status: 404 });
    }
    return json(updatedGame[0]);
  } catch (error) {
    console.error('Error updating game:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    return json({ 
      error: 'Failed to update game', 
      details: errorMessage 
    }, { status: 500 });
  }
};

// DELETE game
export const DELETE: RequestHandler = async ({ params }) => {
  try {
    console.log('DELETE request for game ID:', params.id);
    const gameId = parseInt(params.id!);
    console.log('Parsed game ID:', gameId);
    
    const deletedGame = await db
      .delete(tblgames)
      .where(eq(tblgames.fi64gamekey, gameId))
      .returning();
    
    console.log('Delete result:', deletedGame);
    
    if (deletedGame.length === 0) {
      return json({ error: 'Game not found' }, { status: 404 });
    }
    return json({ message: 'Game deleted successfully' });
  } catch (error) {
    console.error('Error deleting game:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    return json({ 
      error: 'Failed to delete game', 
      details: errorMessage 
    }, { status: 500 });
  }
};