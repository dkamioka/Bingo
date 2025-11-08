'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import BingoBoard from '@/components/BingoBoard';
import NumberInput from '@/components/NumberInput';
import PrizesList from '@/components/PrizesList';
import { Game } from '@/types/game';
import { Share2, Copy, Check, Home } from 'lucide-react';
import Link from 'next/link';

export default function GamePage() {
  const params = useParams();
  const gameId = params.gameId as string;

  const [game, setGame] = useState<Game | null>(null);
  const [isHost, setIsHost] = useState(false);
  const [hostToken, setHostToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  // Carrega o jogo
  const loadGame = async () => {
    try {
      const response = await fetch(`/api/games/${gameId}`);

      if (!response.ok) {
        if (response.status === 404) {
          setError('Jogo não encontrado');
        } else {
          setError('Erro ao carregar jogo');
        }
        return;
      }

      const data = await response.json();
      setGame(data);
    } catch (err) {
      console.error('Error loading game:', err);
      setError('Erro ao carregar jogo');
    } finally {
      setLoading(false);
    }
  };

  // Verifica se o usuário é o host
  useEffect(() => {
    const token = localStorage.getItem(`bingo-host-${gameId}`);
    if (token) {
      setHostToken(token);
      setIsHost(true);
    }
  }, [gameId]);

  // Carrega o jogo na inicialização
  useEffect(() => {
    loadGame();
  }, [gameId]);

  // Atualiza o jogo a cada 2 segundos (polling)
  useEffect(() => {
    const interval = setInterval(() => {
      loadGame();
    }, 2000);

    return () => clearInterval(interval);
  }, [gameId]);

  const handleDrawNumber = async (number: number) => {
    if (!isHost || !hostToken) return;

    try {
      const response = await fetch(`/api/games/${gameId}/draw`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ number, hostToken }),
      });

      if (!response.ok) {
        const error = await response.json();
        alert(error.error || 'Erro ao sortear número');
        return;
      }

      const updatedGame = await response.json();
      setGame(updatedGame);
    } catch (err) {
      console.error('Error drawing number:', err);
      alert('Erro ao sortear número');
    }
  };

  const handleUndrawNumber = async () => {
    if (!isHost || !hostToken) return;

    try {
      const response = await fetch(`/api/games/${gameId}/undraw`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ hostToken }),
      });

      if (!response.ok) {
        const error = await response.json();
        alert(error.error || 'Erro ao desfazer sorteio');
        return;
      }

      const updatedGame = await response.json();
      setGame(updatedGame);
    } catch (err) {
      console.error('Error undrawing number:', err);
      alert('Erro ao desfazer sorteio');
    }
  };

  const copyShareLink = () => {
    const shareUrl = window.location.href;
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-bingo-primary via-bingo-secondary to-bingo-accent flex items-center justify-center">
        <div className="text-white text-2xl">Carregando jogo...</div>
      </div>
    );
  }

  if (error || !game) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-bingo-primary via-bingo-secondary to-bingo-accent flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full text-center space-y-4">
          <div className="text-6xl">😕</div>
          <h1 className="text-2xl font-bold text-gray-800">
            {error || 'Jogo não encontrado'}
          </h1>
          <p className="text-gray-600">
            Verifique se o link está correto ou crie um novo jogo.
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-bingo-primary to-bingo-secondary text-white font-semibold rounded-lg hover:shadow-lg transition-all"
          >
            <Home className="w-5 h-5" />
            Voltar para o Início
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-bingo-primary via-bingo-secondary to-bingo-accent p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="bg-white rounded-xl shadow-lg p-4 md:p-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
                Jogo: {gameId}
              </h1>
              {isHost && (
                <span className="inline-block bg-bingo-accent text-white text-sm px-3 py-1 rounded-full">
                  Você é o Host
                </span>
              )}
            </div>

            <div className="flex gap-2">
              <button
                onClick={copyShareLink}
                className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-bingo-primary to-bingo-secondary text-white font-semibold rounded-lg hover:shadow-lg transition-all"
              >
                {copied ? (
                  <>
                    <Check className="w-5 h-5" />
                    Copiado!
                  </>
                ) : (
                  <>
                    <Share2 className="w-5 h-5" />
                    Compartilhar
                  </>
                )}
              </button>

              <Link
                href="/"
                className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors"
              >
                <Home className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Board */}
          <div className="lg:col-span-2 space-y-6">
            <BingoBoard
              drawnNumbers={game.drawnNumbers}
              lastDrawn={game.drawnNumbers[game.drawnNumbers.length - 1]}
            />
          </div>

          {/* Right Column - Controls & Info */}
          <div className="space-y-6">
            <NumberInput
              onDraw={handleDrawNumber}
              onUndraw={handleUndrawNumber}
              drawnNumbers={game.drawnNumbers}
              isHost={isHost}
            />

            {game.prizes.length > 0 && <PrizesList prizes={game.prizes} />}

            {/* Game Info */}
            <div className="bg-white rounded-xl shadow-lg p-4 md:p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Informações</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Números sorteados:</span>
                  <span className="font-semibold">{game.drawnNumbers.length}/75</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">ID do Jogo:</span>
                  <span className="font-mono text-xs">{game.id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Criado em:</span>
                  <span className="text-xs">
                    {new Date(game.createdAt).toLocaleDateString('pt-BR')}
                  </span>
                </div>
              </div>
            </div>

            {/* Instructions */}
            {!isHost && (
              <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-4">
                <h4 className="font-semibold text-gray-800 mb-2">Como jogar:</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Aguarde o host sortear os números</li>
                  <li>• Marque os números em sua cartela</li>
                  <li>• Grite "BINGO!" quando completar um prêmio</li>
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
