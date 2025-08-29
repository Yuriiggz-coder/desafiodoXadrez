import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

interface Position {
  row: number;
  col: number;
}

interface ChessBoardProps {
  highlightedSquares?: Position[];
  piecePosition?: Position;
  pieceType?: 'bishop' | 'rook' | 'queen' | 'knight';
  animatedPath?: Position[];
  className?: string;
}

const pieceSymbols = {
  bishop: '♗',
  rook: '♖', 
  queen: '♕',
  knight: '♘'
};

export const ChessBoard = ({ 
  highlightedSquares = [], 
  piecePosition, 
  pieceType = 'bishop',
  animatedPath = [],
  className 
}: ChessBoardProps) => {
  const [currentPathIndex, setCurrentPathIndex] = useState(0);

  useEffect(() => {
    if (animatedPath.length > 0) {
      const interval = setInterval(() => {
        setCurrentPathIndex((prev) => 
          prev < animatedPath.length - 1 ? prev + 1 : 0
        );
      }, 800);

      return () => clearInterval(interval);
    }
  }, [animatedPath.length]);

  const isHighlighted = (row: number, col: number) => {
    return highlightedSquares.some(pos => pos.row === row && pos.col === col);
  };

  const isInAnimatedPath = (row: number, col: number, upToIndex: number) => {
    return animatedPath.slice(0, upToIndex + 1).some(pos => pos.row === row && pos.col === col);
  };

  const getCurrentPiecePosition = () => {
    if (animatedPath.length > 0) {
      return animatedPath[currentPathIndex];
    }
    return piecePosition;
  };

  const currentPiece = getCurrentPiecePosition();

  return (
    <div className={cn("inline-block p-4 bg-gradient-chess rounded-lg shadow-elegant", className)}>
      <div className="grid grid-cols-8 gap-0 border-2 border-border rounded-lg overflow-hidden">
        {Array.from({ length: 8 }, (_, row) =>
          Array.from({ length: 8 }, (_, col) => {
            const isLight = (row + col) % 2 === 0;
            const highlighted = isHighlighted(row, col);
            const inPath = isInAnimatedPath(row, col, currentPathIndex);
            const hasPiece = currentPiece && currentPiece.row === row && currentPiece.col === col;
            
            return (
              <div
                key={`${row}-${col}`}
                className={cn(
                  "w-12 h-12 flex items-center justify-center text-2xl font-bold transition-all duration-300",
                  isLight ? "bg-chess-board-light" : "bg-chess-board-dark",
                  highlighted && "ring-2 ring-primary ring-inset",
                  inPath && "bg-primary/30",
                  hasPiece && "ring-2 ring-accent animate-pulse"
                )}
              >
                {hasPiece && (
                  <span className="text-chess-piece-dark drop-shadow-lg">
                    {pieceSymbols[pieceType]}
                  </span>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};