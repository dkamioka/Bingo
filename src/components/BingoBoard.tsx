'use client';

interface BingoBoardProps {
  drawnNumbers: number[];
  lastDrawn?: number;
}

export default function BingoBoard({ drawnNumbers, lastDrawn }: BingoBoardProps) {
  const columns = {
    B: Array.from({ length: 15 }, (_, i) => i + 1),
    I: Array.from({ length: 15 }, (_, i) => i + 16),
    N: Array.from({ length: 15 }, (_, i) => i + 31),
    G: Array.from({ length: 15 }, (_, i) => i + 46),
    O: Array.from({ length: 15 }, (_, i) => i + 61),
  };

  const isDrawn = (num: number) => drawnNumbers.includes(num);
  const isLast = (num: number) => num === lastDrawn;

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Column Headers */}
      <div className="grid grid-cols-5 gap-1 md:gap-2 mb-2">
        {Object.keys(columns).map((letter) => (
          <div
            key={letter}
            className="text-center font-bold text-2xl md:text-4xl text-white bg-gradient-to-br from-bingo-primary to-bingo-secondary py-3 md:py-4 rounded-lg shadow-lg"
          >
            {letter}
          </div>
        ))}
      </div>

      {/* Number Grid */}
      <div className="grid grid-cols-5 gap-1 md:gap-2">
        {Object.entries(columns).map(([letter, numbers]) => (
          <div key={letter} className="space-y-1 md:space-y-2">
            {numbers.map((num) => (
              <div
                key={num}
                className={`
                  aspect-square flex items-center justify-center rounded-lg font-semibold text-sm md:text-lg transition-all
                  ${
                    isDrawn(num)
                      ? isLast(num)
                        ? 'bg-gradient-to-br from-bingo-accent to-pink-600 text-white shadow-lg scale-110 animate-pop'
                        : 'bg-gradient-to-br from-bingo-success to-emerald-600 text-white shadow-md'
                      : 'bg-white text-gray-400 border-2 border-gray-200'
                  }
                `}
              >
                {num}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
