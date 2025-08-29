import { useState } from 'react';
import { ChessBoard } from './ChessBoard';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Play, RotateCcw, Code } from 'lucide-react';

interface Position {
  row: number;
  col: number;
}

interface PieceMovementProps {
  piece: 'bishop' | 'rook' | 'queen' | 'knight';
  startPosition: Position;
  movements: Position[];
  level: 'novice' | 'adventurer' | 'master';
  codeExample: string;
  description: string;
}

const pieceNames = {
  bishop: 'Bispo',
  rook: 'Torre', 
  queen: 'Rainha',
  knight: 'Cavalo'
};

export const PieceMovement = ({
  piece,
  startPosition,
  movements,
  level,
  codeExample,
  description
}: PieceMovementProps) => {
  const [isAnimating, setIsAnimating] = useState(false);
  const [showCode, setShowCode] = useState(false);

  const handlePlay = () => {
    setIsAnimating(true);
    setTimeout(() => setIsAnimating(false), movements.length * 800 + 1000);
  };

  const handleReset = () => {
    setIsAnimating(false);
  };

  const animationPath = [startPosition, ...movements];

  return (
    <div className="space-y-6">
      <Card className="bg-gradient-chess">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              {pieceNames[piece]}
              <Badge variant="outline">{level}</Badge>
            </CardTitle>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowCode(!showCode)}
              >
                <Code className="w-4 h-4 mr-1" />
                {showCode ? 'Ocultar' : 'Ver'} Código
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={handleReset}
                disabled={!isAnimating}
              >
                <RotateCcw className="w-4 h-4 mr-1" />
                Reset
              </Button>
              <Button
                size="sm"
                onClick={handlePlay}
                disabled={isAnimating}
              >
                <Play className="w-4 h-4 mr-1" />
                Simular
              </Button>
            </div>
          </div>
          <CardDescription>{description}</CardDescription>
        </CardHeader>
        
        <CardContent>
          <div className="flex flex-col lg:flex-row gap-6 items-start">
            <ChessBoard
              piecePosition={startPosition}
              pieceType={piece}
              highlightedSquares={movements}
              animatedPath={isAnimating ? animationPath : []}
              className="flex-shrink-0"
            />
            
            {showCode && (
              <div className="flex-1 min-w-0">
                <div className="bg-muted/50 rounded-lg p-4 font-mono text-sm overflow-x-auto">
                  <pre className="whitespace-pre-wrap">{codeExample}</pre>
                </div>
              </div>
            )}
          </div>
          
          <div className="mt-6 space-y-2">
            <h4 className="font-semibold">Movimentos:</h4>
            <div className="flex flex-wrap gap-2">
              {movements.map((pos, index) => (
                <Badge key={index} variant="outline">
                  ({pos.row + 1}, {pos.col + 1})
                </Badge>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};