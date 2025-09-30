import { json } from '@sveltejs/kit';
import { db } from '$lib/db';
import { tblgames } from '$lib/db/schema';
import { eq } from 'drizzle-orm';
import type { RequestHandler } from './$types';

// GET single game
export const GET: RequestHandler = async ({ params }) => {
  try {
    const game = await db.select().from(tblgames).where(eq(tblgames.fi64gamekey, parseInt(params.id!)));
    if (game.length === 0) {
      return json({ error: 'Game not found' }, { status: 404 });
    }
    return json(game[0]);
  } catch (error) {
    return json({ error: 'Failed to fetch game' }, { status: 500 });
  }
};

// PUT update game
export const PUT: RequestHandler = async ({ params, request }) => {
  try {
    const gameData = await request.json();
    const updatedGame = await db
      .update(tblgames)
      .set(gameData)
      .where(eq(tblgames.fi64gamekey, parseInt(params.id!)))
      .returning();
    
    if (updatedGame.length === 0) {
      return json({ error: 'Game not found' }, { status: 404 });
    }
    return json(updatedGame[0]);
  } catch (error) {
    return json({ error: 'Failed to update game' }, { status: 500 });
  }
};

// DELETE game
export const DELETE: RequestHandler = async ({ params }) => {
  try {
    const deletedGame = await db
      .delete(tblgames)
      .where(eq(tblgames.fi64gamekey, parseInt(params.id!)))
      .returning();
    
    if (deletedGame.length === 0) {
      return json({ error: 'Game not found' }, { status: 404 });
    }
    return json({ message: 'Game deleted successfully' });
  } catch (error) {
    return json({ error: 'Failed to delete game' }, { status: 500 });
  }
};