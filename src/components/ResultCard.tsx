import { motion } from 'framer-motion';
import { Sun, Moon, Scale } from 'lucide-react';
import { ZODIAC_SIGNS, SIGN_DESCRIPTIONS } from '@/lib/astrology';

type SignType = 'solar' | 'ascendant' | 'descendant';

interface ResultCardProps {
  type: SignType;
  sign: typeof ZODIAC_SIGNS[number];
  index: number;
}

const typeConfig = {
  solar: {
    icon: Sun,
    title: 'Signo Solar',
    emoji: '☀️',
    gradient: 'from-amber-500/20 to-orange-600/20',
    iconColor: 'text-amber-400',
  },
  ascendant: {
    icon: Moon,
    title: 'Ascendente',
    emoji: '🌙',
    gradient: 'from-mystic-purple/20 to-mystic-lilac/20',
    iconColor: 'text-mystic-lilac',
  },
  descendant: {
    icon: Scale,
    title: 'Descendente',
    emoji: '⚖️',
    gradient: 'from-blue-500/20 to-cyan-500/20',
    iconColor: 'text-cyan-400',
  },
};

export function ResultCard({ type, sign, index }: ResultCardProps) {
  const config = typeConfig[type];
  const Icon = config.icon;
  const description = SIGN_DESCRIPTIONS[sign.name]?.[type] || '';

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        duration: 0.5,
        delay: index * 0.15,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      className="group"
    >
      <div className={`glass-card rounded-2xl p-6 relative overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:border-primary/30`}>
        {/* Background gradient */}
        <div className={`absolute inset-0 bg-gradient-to-br ${config.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
        
        <div className="relative z-10">
          {/* Header */}
          <div className="flex items-center gap-3 mb-4">
            <div className={`p-2 rounded-xl bg-secondary/50 ${config.iconColor}`}>
              <Icon className="w-5 h-5" />
            </div>
            <span className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
              {config.title}
            </span>
          </div>

          {/* Sign Info */}
          <div className="flex items-center gap-4 mb-4">
            <motion.span
              className="text-5xl"
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: index * 0.15 + 0.3, type: 'spring', stiffness: 200 }}
            >
              {sign.symbol}
            </motion.span>
            <div>
              <h3 className="text-2xl font-serif font-semibold text-foreground">
                {sign.name}
              </h3>
              <span className="text-sm text-muted-foreground">
                Elemento: {sign.element}
              </span>
            </div>
          </div>

          {/* Description */}
          <p className="text-sm text-foreground/80 leading-relaxed">
            {description}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
