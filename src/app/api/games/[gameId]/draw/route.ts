import { NextRequest, NextResponse } from 'next/server';
import { getGame, updateGame } from '@/lib/storage';

export async function POST(
  request: NextRequest,
  { params }: { params: { gameId: string } }
) {
  try {
    const gameId = params.gameId;
    const { number, hostToken } = await request.json();

    if (typeof number !== 'number' || number < 1 || number > 75) {
      return NextResponse.json(
        { error: 'Número inválido. Deve ser entre 1 e 75' },
        { status: 400 }
      );
    }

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
        { error: 'Não autorizado. Apenas o host pode sortear números' },
        { status: 403 }
      );
    }

    // Verifica se o número já foi sorteado
    if (game.drawnNumbers.includes(number)) {
      return NextResponse.json(
        { error: 'Este número já foi sorteado' },
        { status: 400 }
      );
    }

    const updatedGame = updateGame(gameId, {
      drawnNumbers: [...game.drawnNumbers, number],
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
    console.error('Error drawing number:', error);
    return NextResponse.json(
      { error: 'Erro ao sortear número' },
      { status: 500 }
    );
  }
}
