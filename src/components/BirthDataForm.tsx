import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Clock, MapPin, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { searchCities, CITIES_DATABASE } from '@/lib/astrology';

interface BirthDataFormProps {
  onSubmit: (data: {
    birthDate: Date;
    birthTime: string;
    city: typeof CITIES_DATABASE[number];
  }) => void;
  isLoading?: boolean;
}

export function BirthDataForm({ onSubmit, isLoading }: BirthDataFormProps) {
  const [birthDate, setBirthDate] = useState('');
  const [birthTime, setBirthTime] = useState('');
  const [cityQuery, setCityQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState<typeof CITIES_DATABASE[number] | null>(null);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [suggestions, setSuggestions] = useState<typeof CITIES_DATABASE>([]);
  const cityInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (cityQuery.length >= 2 && !selectedCity) {
      const results = searchCities(cityQuery);
      setSuggestions(results);
      setShowSuggestions(results.length > 0);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  }, [cityQuery, selectedCity]);

  const handleCitySelect = (city: typeof CITIES_DATABASE[number]) => {
    setSelectedCity(city);
    setCityQuery(city.state ? `${city.city}, ${city.state} - ${city.country}` : `${city.city} - ${city.country}`);
    setShowSuggestions(false);
  };

  const handleCityInputChange = (value: string) => {
    setCityQuery(value);
    setSelectedCity(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!birthDate || !birthTime || !selectedCity) return;

    onSubmit({
      birthDate: new Date(birthDate),
      birthTime,
      city: selectedCity,
    });
  };

  const isValid = birthDate && birthTime && selectedCity;

  return (
    <motion.form
      onSubmit={handleSubmit}
      className="w-full max-w-md mx-auto"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <div className="glass-card rounded-2xl p-8 space-y-6">
        {/* Birth Date */}
        <div className="space-y-2">
          <Label htmlFor="birthDate" className="flex items-center gap-2 text-foreground/90">
            <Calendar className="w-4 h-4 text-mystic-lilac" />
            Data de nascimento
          </Label>
          <Input
            id="birthDate"
            type="date"
            value={birthDate}
            onChange={(e) => setBirthDate(e.target.value)}
            className="bg-secondary/50 border-border/50 focus:border-primary focus:ring-primary/20 h-12"
            required
          />
        </div>

        {/* Birth Time */}
        <div className="space-y-2">
          <Label htmlFor="birthTime" className="flex items-center gap-2 text-foreground/90">
            <Clock className="w-4 h-4 text-mystic-lilac" />
            Hora de nascimento
          </Label>
          <Input
            id="birthTime"
            type="time"
            value={birthTime}
            onChange={(e) => setBirthTime(e.target.value)}
            className="bg-secondary/50 border-border/50 focus:border-primary focus:ring-primary/20 h-12"
            required
          />
        </div>

        {/* City */}
        <div className="space-y-2 relative">
          <Label htmlFor="city" className="flex items-center gap-2 text-foreground/90">
            <MapPin className="w-4 h-4 text-mystic-lilac" />
            Cidade de nascimento
          </Label>
          <Input
            ref={cityInputRef}
            id="city"
            type="text"
            placeholder="Digite o nome da cidade..."
            value={cityQuery}
            onChange={(e) => handleCityInputChange(e.target.value)}
            onFocus={() => suggestions.length > 0 && setShowSuggestions(true)}
            onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
            className="bg-secondary/50 border-border/50 focus:border-primary focus:ring-primary/20 h-12"
            autoComplete="off"
            required
          />
          
          <AnimatePresence>
            {showSuggestions && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="absolute z-50 w-full mt-1 bg-card border border-border rounded-lg shadow-xl overflow-hidden"
              >
                {suggestions.map((city, index) => (
                  <button
                    key={`${city.city}-${city.country}-${index}`}
                    type="button"
                    onClick={() => handleCitySelect(city)}
                    className="w-full px-4 py-3 text-left hover:bg-secondary/50 transition-colors flex items-center gap-2 text-sm"
                  >
                    <MapPin className="w-3 h-3 text-muted-foreground" />
                    <span className="text-foreground">{city.city}</span>
                    {city.state && <span className="text-muted-foreground">{city.state}</span>}
                    <span className="text-muted-foreground">- {city.country}</span>
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Submit Button */}
        <Button
          type="submit"
          disabled={!isValid || isLoading}
          className="w-full h-14 text-lg font-medium bg-gradient-to-r from-mystic-purple to-accent hover:opacity-90 transition-opacity disabled:opacity-50 mystic-glow"
        >
          {isLoading ? (
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
            >
              <Sparkles className="w-5 h-5" />
            </motion.div>
          ) : (
            <>
              <Sparkles className="w-5 h-5 mr-2" />
              Calcular agora
            </>
          )}
        </Button>
      </div>
    </motion.form>
  );
}
