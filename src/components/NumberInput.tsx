'use client';

import { useState } from 'react';
import { Trash2, Undo2 } from 'lucide-react';

interface NumberInputProps {
  onDraw: (number: number) => void;
  onUndraw: () => void;
  drawnNumbers: number[];
  isHost: boolean;
}

export default function NumberInput({ onDraw, onUndraw, drawnNumbers, isHost }: NumberInputProps) {
  const [inputValue, setInputValue] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const num = parseInt(inputValue);

    if (isNaN(num) || num < 1 || num > 75) {
      alert('Por favor, digite um número entre 1 e 75');
      return;
    }

    if (drawnNumbers.includes(num)) {
      alert('Este número já foi sorteado!');
      return;
    }

    onDraw(num);
    setInputValue('');
  };

  if (!isHost) {
    return null;
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-4 md:p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg md:text-xl font-semibold text-gray-800">Painel do Host</h3>
        <span className="text-xs md:text-sm bg-bingo-primary text-white px-3 py-1 rounded-full">
          {drawnNumbers.length}/75 números
        </span>
      </div>

      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="number"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Digite o número (1-75)"
          min="1"
          max="75"
          className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-bingo-primary focus:border-transparent text-lg"
        />
        <button
          type="submit"
          className="px-6 py-3 bg-gradient-to-r from-bingo-primary to-bingo-secondary text-white font-semibold rounded-lg hover:shadow-lg transition-all"
        >
          Sortear
        </button>
      </form>

      {drawnNumbers.length > 0 && (
        <button
          onClick={onUndraw}
          className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors"
        >
          <Undo2 className="w-4 h-4" />
          Desfazer último ({drawnNumbers[drawnNumbers.length - 1]})
        </button>
      )}

      {/* Last drawn numbers */}
      {drawnNumbers.length > 0 && (
        <div className="pt-4 border-t border-gray-200">
          <h4 className="text-sm font-semibold text-gray-600 mb-2">Últimos números sorteados:</h4>
          <div className="flex flex-wrap gap-2">
            {drawnNumbers.slice(-10).reverse().map((num, idx) => (
              <div
                key={`${num}-${idx}`}
                className={`
                  w-10 h-10 flex items-center justify-center rounded-lg font-semibold
                  ${idx === 0 ? 'bg-bingo-accent text-white' : 'bg-gray-100 text-gray-700'}
                `}
              >
                {num}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
