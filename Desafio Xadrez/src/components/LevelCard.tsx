import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface LevelCardProps {
  level: 'novice' | 'adventurer' | 'master';
  title: string;
  description: string;
  pieces: string[];
  requirements: string[];
  isActive?: boolean;
  isCompleted?: boolean;
  onSelect: () => void;
}

const levelConfig = {
  novice: {
    emoji: '🏅',
    gradient: 'from-level-novice/20 to-level-novice/5',
    borderColor: 'border-level-novice/30',
    badgeColor: 'bg-level-novice text-background'
  },
  adventurer: {
    emoji: '🏅',
    gradient: 'from-level-adventurer/20 to-level-adventurer/5',
    borderColor: 'border-level-adventurer/30',
    badgeColor: 'bg-level-adventurer text-background'
  },
  master: {
    emoji: '🥇',
    gradient: 'from-level-master/20 to-level-master/5',
    borderColor: 'border-level-master/30',
    badgeColor: 'bg-level-master text-background'
  }
};

export const LevelCard = ({
  level,
  title,
  description,
  pieces,
  requirements,
  isActive = false,
  isCompleted = false,
  onSelect
}: LevelCardProps) => {
  const config = levelConfig[level];

  return (
    <Card className={cn(
      "transition-all duration-300 hover:shadow-glow cursor-pointer",
      `bg-gradient-to-br ${config.gradient}`,
      config.borderColor,
      isActive && "ring-2 ring-primary shadow-glow",
      isCompleted && "opacity-75"
    )}
    onClick={onSelect}
    >
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <span className="text-2xl">{config.emoji}</span>
            Nível {title}
          </CardTitle>
          <Badge className={config.badgeColor}>
            {isCompleted ? 'Completo' : isActive ? 'Ativo' : 'Bloqueado'}
          </Badge>
        </div>
        <CardDescription className="text-muted-foreground">
          {description}
        </CardDescription>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <div>
          <h4 className="font-semibold mb-2">Peças:</h4>
          <div className="flex flex-wrap gap-2">
            {pieces.map((piece, index) => (
              <Badge key={index} variant="outline">{piece}</Badge>
            ))}
          </div>
        </div>
        
        <div>
          <h4 className="font-semibold mb-2">Requisitos:</h4>
          <ul className="text-sm text-muted-foreground space-y-1">
            {requirements.map((req, index) => (
              <li key={index} className="flex items-start gap-2">
                <span className="text-primary">•</span>
                {req}
              </li>
            ))}
          </ul>
        </div>
        
        <Button 
          className="w-full" 
          variant={isActive ? "default" : "outline"}
          disabled={isCompleted}
        >
          {isCompleted ? 'Completo ✓' : isActive ? 'Continuar' : 'Começar Desafio'}
        </Button>
      </CardContent>
    </Card>
  );
};