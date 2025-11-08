import { NextRequest, NextResponse } from 'next/server';
import { getGame } from '@/lib/storage';

export async function GET(
  request: NextRequest,
  { params }: { params: { gameId: string } }
) {
  try {
    const gameId = params.gameId;
    const game = getGame(gameId);

    if (!game) {
      return NextResponse.json(
        { error: 'Jogo não encontrado' },
        { status: 404 }
      );
    }

    // Remove informações sensíveis
    const { hostToken, password, ...publicGame } = game;

    return NextResponse.json(publicGame);
  } catch (error) {
    console.error('Error fetching game:', error);
    return NextResponse.json(
      { error: 'Erro ao buscar jogo' },
      { status: 500 }
    );
  }
}
