import { Character, Expression } from '@/lib/types';

interface CharacterSpriteProps {
  character: Character;
  expression: Expression;
  className?: string;
}

export default function CharacterSprite({ character, expression, className = "" }: CharacterSpriteProps) {
  const getImagePath = () => {
    return `/images/characters/${character}/${expression}.png`;
  };

  return (
    <div className={`inline-block ${className} relative z-50 bg-gradient-to-br from-violet-100 to-purple-200 rounded-lg p-2 undertale-border`}>
      <img 
        src={getImagePath()} 
        alt={`${character} ${expression}`}
        className="w-full h-full object-contain"
        onError={(e) => {
          const target = e.target as HTMLImageElement;
          target.style.display = 'none';
        }}
      />
    </div>
  );
}