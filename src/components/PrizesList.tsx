'use client';

import { Prize, PrizeType } from '@/types/game';
import { Gift, Square, Minus, Slash, Maximize2, Grid2x2 } from 'lucide-react';

interface PrizesListProps {
  prizes: Prize[];
}

const PRIZE_ICONS: Record<PrizeType, React.ReactNode> = {
  'full-card': <Square className="w-5 h-5" />,
  'horizontal-line': <Minus className="w-5 h-5" />,
  'vertical-line': <Minus className="w-5 h-5 rotate-90" />,
  'diagonal-line': <Slash className="w-5 h-5" />,
  'four-corners': <Maximize2 className="w-5 h-5" />,
  'four-middle': <Grid2x2 className="w-5 h-5" />,
};

const PRIZE_LABELS: Record<PrizeType, string> = {
  'full-card': 'Cartela Cheia',
  'horizontal-line': 'Linha Horizontal',
  'vertical-line': 'Linha Vertical',
  'diagonal-line': 'Linha Diagonal',
  'four-corners': 'Quatro Cantos',
  'four-middle': 'Quatro Meios',
};

export default function PrizesList({ prizes }: PrizesListProps) {
  if (prizes.length === 0) {
    return null;
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-4 md:p-6">
      <div className="flex items-center gap-2 mb-4">
        <Gift className="w-6 h-6 text-bingo-accent" />
        <h3 className="text-lg md:text-xl font-semibold text-gray-800">Prêmios</h3>
      </div>

      <div className="space-y-3">
        {prizes.map((prize, idx) => (
          <div
            key={`${prize.type}-${idx}`}
            className="flex items-start gap-3 p-3 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg"
          >
            <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center bg-white rounded-lg text-bingo-primary">
              {PRIZE_ICONS[prize.type]}
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-semibold text-gray-800">
                {PRIZE_LABELS[prize.type]}
              </div>
              {prize.name && prize.name !== PRIZE_LABELS[prize.type] && (
                <div className="text-sm text-bingo-accent font-medium">
                  {prize.name}
                </div>
              )}
              {prize.description && (
                <div className="text-xs text-gray-600 mt-1">
                  {prize.description}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
