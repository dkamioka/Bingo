'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Prize, PrizeType, CreateGameResponse } from '@/types/game';
import { Dices, Lock, Gift, Share2 } from 'lucide-react';

const PRIZE_TYPES: { type: PrizeType; label: string; description: string }[] = [
  { type: 'full-card', label: 'Cartela Cheia', description: 'Todos os 24 números marcados' },
  { type: 'horizontal-line', label: 'Linha Horizontal', description: 'Uma linha horizontal completa' },
  { type: 'vertical-line', label: 'Linha Vertical', description: 'Uma linha vertical completa' },
  { type: 'diagonal-line', label: 'Linha Diagonal', description: 'Uma linha diagonal completa' },
  { type: 'four-corners', label: 'Quatro Cantos', description: 'Os 4 números dos cantos' },
  { type: 'four-middle', label: 'Quatro Meios', description: 'Os 4 números do meio' },
];

export default function Home() {
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [usePassword, setUsePassword] = useState(false);
  const [selectedPrizes, setSelectedPrizes] = useState<Set<PrizeType>>(new Set());
  const [prizeNames, setPrizeNames] = useState<Record<PrizeType, string>>({} as any);
  const [isCreating, setIsCreating] = useState(false);

  const togglePrize = (prizeType: PrizeType) => {
    const newSelected = new Set(selectedPrizes);
    if (newSelected.has(prizeType)) {
      newSelected.delete(prizeType);
      const newNames = { ...prizeNames };
      delete newNames[prizeType];
      setPrizeNames(newNames);
    } else {
      newSelected.add(prizeType);
    }
    setSelectedPrizes(newSelected);
  };

  const createGame = async () => {
    setIsCreating(true);

    try {
      const prizes: Prize[] = Array.from(selectedPrizes).map(type => ({
        type,
        name: prizeNames[type] || PRIZE_TYPES.find(p => p.type === type)!.label,
      }));

      const response = await fetch('/api/games', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          password: usePassword ? password : undefined,
          prizes,
        }),
      });

      if (!response.ok) {
        throw new Error('Erro ao criar jogo');
      }

      const data: CreateGameResponse = await response.json();

      // Salva o host token no localStorage
      localStorage.setItem(`bingo-host-${data.gameId}`, data.hostToken);

      // Redireciona para a página do jogo
      router.push(`/${data.gameId}`);
    } catch (error) {
      console.error('Error creating game:', error);
      alert('Erro ao criar jogo. Tente novamente.');
    } finally {
      setIsCreating(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-bingo-primary via-bingo-secondary to-bingo-accent p-4 md:p-8">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Dices className="w-12 h-12 text-white" />
            <h1 className="text-4xl md:text-5xl font-bold text-white">Bingo Online</h1>
          </div>
          <p className="text-white/90 text-lg">
            Crie um jogo e compartilhe com seus amigos!
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-2xl shadow-2xl p-6 md:p-8 space-y-6">
          {/* Password Section */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Lock className="w-5 h-5 text-gray-600" />
              <h2 className="text-xl font-semibold text-gray-800">Configuração do Jogo</h2>
            </div>

            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={usePassword}
                onChange={(e) => setUsePassword(e.target.checked)}
                className="w-4 h-4 text-bingo-primary rounded focus:ring-bingo-primary"
              />
              <span className="text-gray-700">Proteger jogo com senha</span>
            </label>

            {usePassword && (
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Digite a senha do jogo"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-bingo-primary focus:border-transparent"
              />
            )}
          </div>

          {/* Prizes Section */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Gift className="w-5 h-5 text-gray-600" />
              <h2 className="text-xl font-semibold text-gray-800">Prêmios (Opcional)</h2>
            </div>

            <p className="text-sm text-gray-600">
              Selecione os tipos de prêmios para este jogo:
            </p>

            <div className="space-y-2">
              {PRIZE_TYPES.map((prize) => (
                <div key={prize.type} className="space-y-2">
                  <label className="flex items-start gap-3 cursor-pointer p-3 rounded-lg hover:bg-gray-50 transition-colors">
                    <input
                      type="checkbox"
                      checked={selectedPrizes.has(prize.type)}
                      onChange={() => togglePrize(prize.type)}
                      className="mt-1 w-4 h-4 text-bingo-primary rounded focus:ring-bingo-primary"
                    />
                    <div className="flex-1">
                      <div className="font-medium text-gray-800">{prize.label}</div>
                      <div className="text-sm text-gray-500">{prize.description}</div>
                    </div>
                  </label>

                  {selectedPrizes.has(prize.type) && (
                    <input
                      type="text"
                      value={prizeNames[prize.type] || ''}
                      onChange={(e) => setPrizeNames({ ...prizeNames, [prize.type]: e.target.value })}
                      placeholder={`Nome do prêmio (ex: R$ 100,00)`}
                      className="ml-7 w-[calc(100%-1.75rem)] px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-bingo-primary focus:border-transparent"
                    />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Create Button */}
          <button
            onClick={createGame}
            disabled={isCreating || (usePassword && !password)}
            className="w-full bg-gradient-to-r from-bingo-primary to-bingo-secondary text-white font-semibold py-4 rounded-lg hover:shadow-lg transform hover:scale-[1.02] transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2"
          >
            {isCreating ? (
              <>Criando jogo...</>
            ) : (
              <>
                <Share2 className="w-5 h-5" />
                Criar Novo Jogo
              </>
            )}
          </button>
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-white/80 text-sm">
          <p>Após criar o jogo, você receberá um link para compartilhar com os jogadores</p>
        </div>
      </div>
    </div>
  );
}
