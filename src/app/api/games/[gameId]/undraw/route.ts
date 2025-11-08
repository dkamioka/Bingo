import { NextRequest, NextResponse } from 'next/server';
import { getGame, updateGame } from '@/lib/storage';

export async function POST(
  request: NextRequest,
  { params }: { params: { gameId: string } }
) {
  try {
    const gameId = params.gameId;
    const { hostToken } = await request.json();

    const game = getGame(gameId);

    if (!game) {
      return NextResponse.json(
        { error: 'Jogo não encontrado' },
        { status: 404 }
      );
    }

    // Verifica se o usuário é o host
    if (game.hostToken !== hostToken) {
      return NextResponse.json(
        { error: 'Não autorizado. Apenas o host pode desfazer sorteios' },
        { status: 403 }
      );
    }

    if (game.drawnNumbers.length === 0) {
      return NextResponse.json(
        { error: 'Não há números para desfazer' },
        { status: 400 }
      );
    }

    // Remove o último número sorteado
    const newDrawnNumbers = game.drawnNumbers.slice(0, -1);

    const updatedGame = updateGame(gameId, {
      drawnNumbers: newDrawnNumbers,
    });

    if (!updatedGame) {
      return NextResponse.json(
        { error: 'Erro ao atualizar jogo' },
        { status: 500 }
      );
    }

    const { hostToken: _, password, ...publicGame } = updatedGame;

    return NextResponse.json(publicGame);
  } catch (error) {
    console.error('Error undrawing number:', error);
    return NextResponse.json(
      { error: 'Erro ao desfazer sorteio' },
      { status: 500 }
    );
  }
}
