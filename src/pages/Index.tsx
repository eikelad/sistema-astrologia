import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { StarField } from '@/components/StarField';
import { BirthDataForm } from '@/components/BirthDataForm';
import { Results } from '@/components/Results';
import {
  getSolarSign,
  calculateAscendant,
  calculateDescendant,
  ZODIAC_SIGNS,
  CITIES_DATABASE,
} from '@/lib/astrology';

type ResultsData = {
  solarSign: typeof ZODIAC_SIGNS[number];
  ascendant: typeof ZODIAC_SIGNS[number];
  descendant: typeof ZODIAC_SIGNS[number];
} | null;

const Index = () => {
  const [results, setResults] = useState<ResultsData>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (data: {
    birthDate: Date;
    birthTime: string;
    city: typeof CITIES_DATABASE[number];
  }) => {
    setIsLoading(true);

    // Simulate brief loading for UX
    await new Promise((resolve) => setTimeout(resolve, 800));

    const solarSign = getSolarSign(data.birthDate);
    const ascendant = calculateAscendant(
      data.birthDate,
      data.birthTime,
      data.city.lat,
      data.city.lng
    );
    const descendant = calculateDescendant(ascendant);

    setResults({ solarSign, ascendant, descendant });
    setIsLoading(false);
  };

  const handleReset = () => {
    setResults(null);
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background */}
      <div className="fixed inset-0 bg-gradient-to-b from-background via-mystic-deep to-background" />
      <StarField />

      {/* Content */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 py-12">
        <AnimatePresence mode="wait">
          {!results ? (
            <motion.div
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -20 }}
              className="w-full max-w-xl"
            >
              {/* Hero */}
              <div className="text-center mb-10">
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  <span className="text-4xl mb-4 block">✨</span>
                  <h1 className="text-4xl md:text-5xl font-serif font-semibold mb-4 text-gradient">
                    Descubra seu Mapa Astral
                  </h1>
                  <h1 className="text-4xl md:text-5xl font-serif font-semibold mb-6">
                    em minutos
                  </h1>
                </motion.div>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="text-muted-foreground text-lg max-w-md mx-auto"
                >
                  Signo solar, ascendente e descendente. Rápido e direto.
                </motion.p>
              </div>

              {/* Form */}
              <BirthDataForm onSubmit={handleSubmit} isLoading={isLoading} />
            </motion.div>
          ) : (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="w-full"
            >
              <Results
                solarSign={results.solarSign}
                ascendant={results.ascendant}
                descendant={results.descendant}
                onReset={handleReset}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="absolute bottom-4 text-center text-xs text-muted-foreground/50"
        >
          Mapa Astral Rápido • Cálculo baseado em algoritmos astronômicos
        </motion.footer>
      </div>
    </div>
  );
};

export default Index;
