import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ResultCard } from './ResultCard';
import { ZODIAC_SIGNS } from '@/lib/astrology';

interface ResultsProps {
  solarSign: typeof ZODIAC_SIGNS[number];
  ascendant: typeof ZODIAC_SIGNS[number];
  descendant: typeof ZODIAC_SIGNS[number];
  onReset: () => void;
}

export function Results({ solarSign, ascendant, descendant, onReset }: ResultsProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="w-full max-w-3xl mx-auto"
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-10"
      >
        <h2 className="text-3xl md:text-4xl font-serif font-semibold mb-2">
          Seu Mapa Astral
        </h2>
        <p className="text-muted-foreground">
          Confira abaixo os três pilares do seu mapa
        </p>
      </motion.div>

      {/* Cards Grid */}
      <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-3 mb-10">
        <ResultCard type="solar" sign={solarSign} index={0} />
        <ResultCard type="ascendant" sign={ascendant} index={1} />
        <ResultCard type="descendant" sign={descendant} index={2} />
      </div>

      {/* Reset Button */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="text-center"
      >
        <Button
          onClick={onReset}
          variant="outline"
          className="border-border/50 hover:bg-secondary/50 hover:border-primary/30"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Calcular outro mapa
        </Button>
      </motion.div>
    </motion.div>
  );
}
