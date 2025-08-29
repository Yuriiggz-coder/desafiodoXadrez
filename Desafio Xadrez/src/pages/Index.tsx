import { useState } from 'react';
import { LevelCard } from '@/components/LevelCard';
import { PieceMovement } from '@/components/PieceMovement';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Trophy, Target, Code2 } from 'lucide-react';

const levels = [
  {
    id: 'novice',
    title: 'Novato',
    description: 'Aprenda movimentação básica com estruturas de repetição simples',
    pieces: ['Bispo', 'Torre', 'Rainha'],
    requirements: [
      'Usar estruturas de repetição (for, while, do-while)',
      'Movimentação em linha reta e diagonal',
      'Saída formatada com printf'
    ]
  },
  {
    id: 'adventurer', 
    title: 'Aventureiro',
    description: 'Domine o movimento em L do cavalo com loops aninhados',
    pieces: ['Cavalo'],
    requirements: [
      'Loops aninhados obrigatórios',
      'Pelo menos um for e um while/do-while',
      'Movimentação em L'
    ]
  },
  {
    id: 'master',
    title: 'Mestre',
    description: 'Implemente funções recursivas e controle avançado de loops',
    pieces: ['Bispo', 'Torre', 'Rainha', 'Cavalo'],
    requirements: [
      'Funções recursivas para Bispo, Torre e Rainha',
      'Loops com continue e break para o Cavalo',
      'Condições múltiplas e variáveis múltiplas'
    ]
  }
];

const movementExamples = {
  novice: {
    bishop: {
      start: { row: 3, col: 3 },
      movements: [
        { row: 2, col: 4 },
        { row: 1, col: 5 },
        { row: 0, col: 6 }
      ],
      code: `// Movimento do Bispo - 5 casas diagonal superior direita
#include <stdio.h>

int main() {
    int i;
    int startRow = 4, startCol = 4; // Posição inicial (1-indexado)
    
    printf("Movendo Bispo:\\n");
    printf("Posição inicial: (%d, %d)\\n", startRow, startCol);
    
    // Loop para mover 3 casas na diagonal superior direita
    for(i = 1; i <= 3; i++) {
        printf("Movimento %d: (%d, %d) - ", i, startRow - i, startCol + i);
        printf("Cima\\n");
        printf("Direita\\n");
    }
    
    return 0;
}`,
      description: 'Bispo move 3 casas na diagonal superior direita usando loop for'
    },
    rook: {
      start: { row: 4, col: 2 },
      movements: [
        { row: 4, col: 3 },
        { row: 4, col: 4 },
        { row: 4, col: 5 },
        { row: 4, col: 6 },
        { row: 4, col: 7 }
      ],
      code: `// Movimento da Torre - 5 casas para a direita
#include <stdio.h>

int main() {
    int i;
    int startRow = 5, startCol = 3; // Posição inicial
    
    printf("Movendo Torre:\\n");
    printf("Posição inicial: (%d, %d)\\n", startRow, startCol);
    
    // Loop para mover 5 casas para a direita
    for(i = 1; i <= 5; i++) {
        printf("Movimento %d: (%d, %d) - ", i, startRow, startCol + i);
        printf("Direita\\n");
    }
    
    return 0;
}`,
      description: 'Torre move 5 casas para a direita usando loop for'
    },
    queen: {
      start: { row: 4, col: 7 },
      movements: [
        { row: 4, col: 6 },
        { row: 4, col: 5 },
        { row: 4, col: 4 },
        { row: 4, col: 3 },
        { row: 4, col: 2 },
        { row: 4, col: 1 },
        { row: 4, col: 0 }
      ],
      code: `// Movimento da Rainha - 8 casas para a esquerda
#include <stdio.h>

int main() {
    int i = 1;
    int startRow = 5, startCol = 8; // Posição inicial
    
    printf("Movendo Rainha:\\n");
    printf("Posição inicial: (%d, %d)\\n", startRow, startCol);
    
    // Loop while para mover 7 casas para a esquerda
    while(i <= 7) {
        printf("Movimento %d: (%d, %d) - ", i, startRow, startCol - i);
        printf("Esquerda\\n");
        i++;
    }
    
    return 0;
}`,
      description: 'Rainha move 7 casas para a esquerda usando loop while'
    }
  }
};

const Index = () => {
  const [selectedLevel, setSelectedLevel] = useState<string | null>(null);
  const [selectedPiece, setSelectedPiece] = useState<string | null>(null);

  const handleLevelSelect = (levelId: string) => {
    setSelectedLevel(levelId);
    setSelectedPiece(null);
  };

  const handleBack = () => {
    if (selectedPiece) {
      setSelectedPiece(null);
    } else {
      setSelectedLevel(null);
    }
  };

  if (selectedLevel && selectedPiece) {
    const example = movementExamples.novice[selectedPiece as keyof typeof movementExamples.novice];
    
    return (
      <div className="min-h-screen bg-gradient-hero p-6">
        <div className="max-w-6xl mx-auto">
          <Button 
            variant="outline" 
            onClick={handleBack}
            className="mb-6"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar
          </Button>
          
          <PieceMovement
            piece={selectedPiece as any}
            startPosition={example.start}
            movements={example.movements}
            level={selectedLevel as any}
            codeExample={example.code}
            description={example.description}
          />
        </div>
      </div>
    );
  }

  if (selectedLevel) {
    const level = levels.find(l => l.id === selectedLevel);
    
    return (
      <div className="min-h-screen bg-gradient-hero p-6">
        <div className="max-w-4xl mx-auto">
          <Button 
            variant="outline" 
            onClick={handleBack}
            className="mb-6"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar aos Níveis
          </Button>
          
          <Card className="mb-8 bg-gradient-chess">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Trophy className="w-6 h-6 text-primary" />
                Nível {level?.title}
              </CardTitle>
              <CardDescription>{level?.description}</CardDescription>
            </CardHeader>
          </Card>

          {selectedLevel === 'novice' && (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <Card 
                className="cursor-pointer hover:shadow-glow transition-all bg-gradient-chess"
                onClick={() => setSelectedPiece('bishop')}
              >
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    ♗ Bispo
                    <Badge variant="outline">Diagonal</Badge>
                  </CardTitle>
                  <CardDescription>
                    3 casas na diagonal superior direita
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button className="w-full">Ver Movimento</Button>
                </CardContent>
              </Card>

              <Card 
                className="cursor-pointer hover:shadow-glow transition-all bg-gradient-chess"
                onClick={() => setSelectedPiece('rook')}
              >
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    ♖ Torre
                    <Badge variant="outline">Horizontal</Badge>
                  </CardTitle>
                  <CardDescription>
                    5 casas para a direita
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button className="w-full">Ver Movimento</Button>
                </CardContent>
              </Card>

              <Card 
                className="cursor-pointer hover:shadow-glow transition-all bg-gradient-chess"
                onClick={() => setSelectedPiece('queen')}
              >
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    ♕ Rainha
                    <Badge variant="outline">Horizontal</Badge>
                  </CardTitle>
                  <CardDescription>
                    7 casas para a esquerda
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button className="w-full">Ver Movimento</Button>
                </CardContent>
              </Card>
            </div>
          )}

          {selectedLevel !== 'novice' && (
            <Card className="bg-gradient-chess">
              <CardContent className="p-8 text-center">
                <Code2 className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                <h3 className="text-xl font-semibold mb-2">Em Desenvolvimento</h3>
                <p className="text-muted-foreground">
                  Este nível será implementado em breve. Por enquanto, explore o Nível Novato!
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-hero">
      {/* Hero Section */}
      <section className="relative py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8">
            <Badge className="mb-4 bg-primary text-primary-foreground">
              Desafio de Programação
            </Badge>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent">
              MateCheck
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8">
              Desafio interativo de xadrez para testar estruturas de repetição e funções avançadas
            </p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-8 mb-12">
            <div className="flex items-center gap-2">
              <Target className="w-5 h-5 text-primary" />
              <span>3 Níveis Progressivos</span>
            </div>
            <div className="flex items-center gap-2">
              <Code2 className="w-5 h-5 text-primary" />
              <span>Códigos em C</span>
            </div>
            <div className="flex items-center gap-2">
              <Trophy className="w-5 h-5 text-primary" />
              <span>Simulação Visual</span>
            </div>
          </div>
        </div>
      </section>

      {/* Levels Section */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Escolha seu Nível</h2>
          
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {levels.map((level, index) => (
              <LevelCard
                key={level.id}
                level={level.id as any}
                title={level.title}
                description={level.description}
                pieces={level.pieces}
                requirements={level.requirements}
                isActive={index === 0}
                isCompleted={false}
                onSelect={() => handleLevelSelect(level.id)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="py-16 px-6 bg-gradient-chess">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-8">Como Funciona</h2>
          
          <div className="grid gap-8 md:grid-cols-3">
            <Card className="bg-card/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-2xl">1️⃣</span>
                  Escolha o Nível
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Comece pelo Nível Novato e progrida através dos desafios
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-2xl">2️⃣</span>
                  Estude o Código
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Analise os exemplos de código em C com estruturas de repetição
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-2xl">3️⃣</span>
                  Visualize o Movimento
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Veja a simulação visual dos movimentos das peças no tabuleiro
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;