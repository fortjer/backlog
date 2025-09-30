import { json } from '@sveltejs/kit';
import { db } from '$lib/db';
import { tblgames } from '$lib/db/schema';
import type { RequestHandler } from './$types';

// GET all games
export const GET: RequestHandler = async () => {
  try {
    const allGames = await db.select().from(tblgames);
    return json(allGames);
  } catch (error) {
    return json({ error: 'Failed to fetch games' }, { status: 500 });
  }
};

// POST new game
export const POST: RequestHandler = async ({ request }) => {
  try {
    console.log('Received POST request to add game');
    const gameData = await request.json();
    console.log('Game data received:', gameData);
    
    const newGame = await db.insert(tblgames).values(gameData).returning();
    console.log('Game inserted successfully:', newGame[0]);
    
    return json(newGame[0], { status: 201 });
  } catch (error) {
    console.error('Detailed insert error:', error);
    
    // Safe way to access error properties
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    const errorCode = (error as any)?.code || 'Unknown code';
    
    return json({ 
      error: 'Failed to create game', 
      details: errorMessage,
      sqlError: errorCode 
    }, { status: 500 });
  }
};