import { NextRequest, NextResponse } from 'next/server';
import { createGame, gameExists } from '@/lib/storage';
import { generateGameId, generateHostToken } from '@/lib/gameIdGenerator';
import { CreateGameRequest, CreateGameResponse, Game } from '@/types/game';

export async function POST(request: NextRequest) {
  try {
    const body: CreateGameRequest = await request.json();

    // Gera um ID único (tenta até 10 vezes para evitar colisões)
    let gameId = generateGameId();
    let attempts = 0;
    while (gameExists(gameId) && attempts < 10) {
      gameId = generateGameId();
      attempts++;
    }

    if (attempts >= 10) {
      return NextResponse.json(
        { error: 'Não foi possível gerar um ID único para o jogo' },
        { status: 500 }
      );
    }

    const hostToken = generateHostToken();

    const game: Game = {
      id: gameId,
      password: body.password,
      createdAt: new Date().toISOString(),
      drawnNumbers: [],
      prizes: body.prizes || [],
      hostToken,
    };

    createGame(game);

    const origin = request.headers.get('origin') || 'http://localhost:3000';
    const shareUrl = `${origin}/${gameId}`;

    const response: CreateGameResponse = {
      gameId,
      hostToken,
      shareUrl,
    };

    return NextResponse.json(response, { status: 201 });
  } catch (error) {
    console.error('Error creating game:', error);
    return NextResponse.json(
      { error: 'Erro ao criar jogo' },
      { status: 500 }
    );
  }
}
