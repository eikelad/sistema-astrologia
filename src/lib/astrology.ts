// Zodiac signs data with symbols and date ranges
export const ZODIAC_SIGNS = [
  { name: 'Áries', symbol: '♈', startMonth: 3, startDay: 21, endMonth: 4, endDay: 19, element: 'Fogo' },
  { name: 'Touro', symbol: '♉', startMonth: 4, startDay: 20, endMonth: 5, endDay: 20, element: 'Terra' },
  { name: 'Gêmeos', symbol: '♊', startMonth: 5, startDay: 21, endMonth: 6, endDay: 20, element: 'Ar' },
  { name: 'Câncer', symbol: '♋', startMonth: 6, startDay: 21, endMonth: 7, endDay: 22, element: 'Água' },
  { name: 'Leão', symbol: '♌', startMonth: 7, startDay: 23, endMonth: 8, endDay: 22, element: 'Fogo' },
  { name: 'Virgem', symbol: '♍', startMonth: 8, startDay: 23, endMonth: 9, endDay: 22, element: 'Terra' },
  { name: 'Libra', symbol: '♎', startMonth: 9, startDay: 23, endMonth: 10, endDay: 22, element: 'Ar' },
  { name: 'Escorpião', symbol: '♏', startMonth: 10, startDay: 23, endMonth: 11, endDay: 21, element: 'Água' },
  { name: 'Sagitário', symbol: '♐', startMonth: 11, startDay: 22, endMonth: 12, endDay: 21, element: 'Fogo' },
  { name: 'Capricórnio', symbol: '♑', startMonth: 12, startDay: 22, endMonth: 1, endDay: 19, element: 'Terra' },
  { name: 'Aquário', symbol: '♒', startMonth: 1, startDay: 20, endMonth: 2, endDay: 18, element: 'Ar' },
  { name: 'Peixes', symbol: '♓', startMonth: 2, startDay: 19, endMonth: 3, endDay: 20, element: 'Água' },
] as const;

// Sign descriptions - brief and direct
export const SIGN_DESCRIPTIONS: Record<string, { solar: string; ascendant: string; descendant: string }> = {
  'Áries': {
    solar: 'Energia iniciadora, coragem e impulso para liderar. Você age primeiro e pensa depois, com uma força vital que inspira outros a seguir.',
    ascendant: 'Você se apresenta ao mundo com energia direta e assertiva. Primeira impressão: alguém que vai direto ao ponto e não tem medo de confronto.',
    descendant: 'Você busca parceiros diplomáticos e equilibrados que complementem sua natureza impulsiva com harmonia e consideração pelo outro.',
  },
  'Touro': {
    solar: 'Estabilidade, prazer sensorial e determinação inabalável. Você constrói com paciência e valoriza o que é tangível e duradouro.',
    ascendant: 'Você transmite calma e confiabilidade. As pessoas te veem como alguém estável, com bom gosto e pés no chão.',
    descendant: 'Você atrai parceiros intensos e transformadores que desafiam sua zona de conforto e trazem profundidade emocional.',
  },
  'Gêmeos': {
    solar: 'Mente ágil, curiosidade infinita e comunicação fluida. Você conecta ideias e pessoas com facilidade, sempre buscando aprender algo novo.',
    ascendant: 'Você aparece como alguém versátil e comunicativo. Primeira impressão: pessoa interessante, falante e mentalmente rápida.',
    descendant: 'Você busca parceiros com visão ampla e filosofia de vida, que expandam seus horizontes além do superficial.',
  },
  'Câncer': {
    solar: 'Profundidade emocional, intuição e instinto protetor. Você nutre e cuida, criando vínculos que atravessam o tempo.',
    ascendant: 'Você se apresenta como alguém acolhedor e sensível. As pessoas sentem que podem se abrir com você.',
    descendant: 'Você atrai parceiros ambiciosos e estruturados que trazem segurança material e direção prática para sua vida.',
  },
  'Leão': {
    solar: 'Expressão criativa, generosidade e presença magnética. Você brilha naturalmente e inspira outros com sua autenticidade.',
    ascendant: 'Você entra em ambientes com presença marcante. Primeira impressão: alguém confiante, caloroso e que atrai atenção.',
    descendant: 'Você busca parceiros independentes e originais que valorizem sua individualidade e tragam ideias inovadoras.',
  },
  'Virgem': {
    solar: 'Precisão analítica, senso de serviço e busca por melhoria contínua. Você encontra satisfação em refinar e aperfeiçoar.',
    ascendant: 'Você aparece como alguém organizado e atento aos detalhes. Primeira impressão: pessoa prática, útil e inteligente.',
    descendant: 'Você atrai parceiros intuitivos e compassivos que trazem fluidez emocional e aceitação incondicional.',
  },
  'Libra': {
    solar: 'Harmonia, senso estético e habilidade diplomática. Você busca equilíbrio em tudo e cria beleza nas relações.',
    ascendant: 'Você se apresenta com charme e elegância. As pessoas te veem como alguém agradável, justo e socialmente habilidoso.',
    descendant: 'Você busca parceiros diretos e assertivos que tomem iniciativa e tragam energia decisiva para a relação.',
  },
  'Escorpião': {
    solar: 'Intensidade transformadora, percepção profunda e poder de regeneração. Você vai além da superfície em tudo que faz.',
    ascendant: 'Você transmite intensidade e mistério. Primeira impressão: alguém magnético, reservado e difícil de decifrar.',
    descendant: 'Você atrai parceiros estáveis e sensoriais que trazem praticidade e prazer concreto para equilibrar sua intensidade.',
  },
  'Sagitário': {
    solar: 'Expansão, otimismo e busca por significado. Você vive como uma jornada e inspira outros com sua fé no possível.',
    ascendant: 'Você aparece como alguém entusiasmado e aventureiro. Primeira impressão: pessoa otimista, franca e filosófica.',
    descendant: 'Você busca parceiros versáteis e comunicativos que estimulem sua mente e compartilhem seu amor por aprender.',
  },
  'Capricórnio': {
    solar: 'Ambição estruturada, responsabilidade e sabedoria prática. Você constrói legados com disciplina e visão de longo prazo.',
    ascendant: 'Você se apresenta como alguém sério e competente. As pessoas te veem como confiável, maduro e focado em resultados.',
    descendant: 'Você atrai parceiros sensíveis e nurturadores que trazem calor emocional e cuidado para sua vida orientada a metas.',
  },
  'Aquário': {
    solar: 'Visão progressista, originalidade e consciência coletiva. Você pensa no futuro e desafia convenções com ideias únicas.',
    ascendant: 'Você aparece como alguém único e intelectual. Primeira impressão: pessoa interessante, um pouco distante, mas fascinante.',
    descendant: 'Você busca parceiros expressivos e calorosos que tragam drama criativo e reconhecimento pessoal para sua vida.',
  },
  'Peixes': {
    solar: 'Sensibilidade transcendente, compaixão universal e imaginação sem limites. Você dissolve barreiras e sente além do visível.',
    ascendant: 'Você transmite gentileza e mistério etéreo. As pessoas sentem que você está conectado a algo além do comum.',
    descendant: 'Você atrai parceiros práticos e analíticos que trazem estrutura e organização para seus sonhos se materializarem.',
  },
};

// Calculate solar sign based on birth date
export function getSolarSign(birthDate: Date): typeof ZODIAC_SIGNS[number] {
  const month = birthDate.getMonth() + 1;
  const day = birthDate.getDate();

  for (const sign of ZODIAC_SIGNS) {
    if (sign.name === 'Capricórnio') {
      if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) {
        return sign;
      }
    } else {
      if (
        (month === sign.startMonth && day >= sign.startDay) ||
        (month === sign.endMonth && day <= sign.endDay)
      ) {
        return sign;
      }
    }
  }

  return ZODIAC_SIGNS[0]; // fallback
}

// Calculate Julian Day Number
function getJulianDay(date: Date): number {
  const year = date.getUTCFullYear();
  const month = date.getUTCMonth() + 1;
  const day = date.getUTCDate();
  const hour = date.getUTCHours() + date.getUTCMinutes() / 60 + date.getUTCSeconds() / 3600;

  let y = year;
  let m = month;

  if (m <= 2) {
    y -= 1;
    m += 12;
  }

  const A = Math.floor(y / 100);
  const B = 2 - A + Math.floor(A / 4);

  return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + day + hour / 24 + B - 1524.5;
}

// Calculate Local Sidereal Time
function getLocalSiderealTime(jd: number, longitude: number): number {
  const T = (jd - 2451545.0) / 36525;
  
  // Greenwich Mean Sidereal Time in degrees
  let GMST = 280.46061837 + 360.98564736629 * (jd - 2451545.0) + 0.000387933 * T * T - T * T * T / 38710000;
  
  // Normalize to 0-360
  GMST = ((GMST % 360) + 360) % 360;
  
  // Local Sidereal Time
  let LST = GMST + longitude;
  LST = ((LST % 360) + 360) % 360;
  
  return LST;
}

// Calculate Ascendant using proper astronomical formula
export function calculateAscendant(
  birthDate: Date,
  birthTime: string,
  latitude: number,
  longitude: number
): typeof ZODIAC_SIGNS[number] {
  const [hours, minutes] = birthTime.split(':').map(Number);
  
  // Create UTC date from local time (simplified - assumes local time input)
  const date = new Date(birthDate);
  date.setHours(hours, minutes, 0, 0);
  
  // Approximate timezone offset from longitude (1 hour per 15 degrees)
  const timezoneOffset = Math.round(longitude / 15);
  const utcDate = new Date(date.getTime() - timezoneOffset * 60 * 60 * 1000);
  
  const jd = getJulianDay(utcDate);
  const LST = getLocalSiderealTime(jd, longitude);
  
  // Convert to radians
  const latRad = (latitude * Math.PI) / 180;
  const lstRad = (LST * Math.PI) / 180;
  
  // Obliquity of the ecliptic (approximate for J2000)
  const obliquity = 23.4393;
  const oblRad = (obliquity * Math.PI) / 180;
  
  // Calculate Ascendant using the formula
  // ASC = atan2(-cos(LST), sin(LST) * cos(obliquity) + tan(latitude) * sin(obliquity))
  const y = -Math.cos(lstRad);
  const x = Math.sin(lstRad) * Math.cos(oblRad) + Math.tan(latRad) * Math.sin(oblRad);
  
  let ascendantDegrees = Math.atan2(y, x) * (180 / Math.PI);
  
  // Normalize to 0-360
  ascendantDegrees = ((ascendantDegrees % 360) + 360) % 360;
  
  // Convert degrees to zodiac sign (30 degrees per sign)
  const signIndex = Math.floor(ascendantDegrees / 30);
  
  return ZODIAC_SIGNS[signIndex];
}

// Calculate Descendant (opposite of Ascendant)
export function calculateDescendant(ascendant: typeof ZODIAC_SIGNS[number]): typeof ZODIAC_SIGNS[number] {
  const ascIndex = ZODIAC_SIGNS.findIndex(s => s.name === ascendant.name);
  const descIndex = (ascIndex + 6) % 12;
  return ZODIAC_SIGNS[descIndex];
}

// Major cities database with coordinates
export const CITIES_DATABASE: { city: string; state?: string; country: string; lat: number; lng: number }[] = [
  // Brazil
  { city: 'São Paulo', state: 'SP', country: 'Brasil', lat: -23.5505, lng: -46.6333 },
  { city: 'Rio de Janeiro', state: 'RJ', country: 'Brasil', lat: -22.9068, lng: -43.1729 },
  { city: 'Belo Horizonte', state: 'MG', country: 'Brasil', lat: -19.9167, lng: -43.9345 },
  { city: 'Brasília', state: 'DF', country: 'Brasil', lat: -15.7801, lng: -47.9292 },
  { city: 'Salvador', state: 'BA', country: 'Brasil', lat: -12.9714, lng: -38.5014 },
  { city: 'Fortaleza', state: 'CE', country: 'Brasil', lat: -3.7172, lng: -38.5433 },
  { city: 'Curitiba', state: 'PR', country: 'Brasil', lat: -25.4284, lng: -49.2733 },
  { city: 'Recife', state: 'PE', country: 'Brasil', lat: -8.0476, lng: -34.8770 },
  { city: 'Porto Alegre', state: 'RS', country: 'Brasil', lat: -30.0346, lng: -51.2177 },
  { city: 'Manaus', state: 'AM', country: 'Brasil', lat: -3.1190, lng: -60.0217 },
  { city: 'Belém', state: 'PA', country: 'Brasil', lat: -1.4558, lng: -48.4902 },
  { city: 'Goiânia', state: 'GO', country: 'Brasil', lat: -16.6869, lng: -49.2648 },
  { city: 'Campinas', state: 'SP', country: 'Brasil', lat: -22.9099, lng: -47.0626 },
  { city: 'Florianópolis', state: 'SC', country: 'Brasil', lat: -27.5954, lng: -48.5480 },
  { city: 'Natal', state: 'RN', country: 'Brasil', lat: -5.7945, lng: -35.2110 },
  { city: 'Vitória', state: 'ES', country: 'Brasil', lat: -20.3155, lng: -40.3128 },
  { city: 'Campo Grande', state: 'MS', country: 'Brasil', lat: -20.4697, lng: -54.6201 },
  { city: 'João Pessoa', state: 'PB', country: 'Brasil', lat: -7.1195, lng: -34.8450 },
  { city: 'Maceió', state: 'AL', country: 'Brasil', lat: -9.6658, lng: -35.7350 },
  { city: 'Cuiabá', state: 'MT', country: 'Brasil', lat: -15.6014, lng: -56.0979 },
  // International
  { city: 'Lisboa', country: 'Portugal', lat: 38.7223, lng: -9.1393 },
  { city: 'Porto', country: 'Portugal', lat: 41.1579, lng: -8.6291 },
  { city: 'New York', state: 'NY', country: 'EUA', lat: 40.7128, lng: -74.0060 },
  { city: 'Los Angeles', state: 'CA', country: 'EUA', lat: 34.0522, lng: -118.2437 },
  { city: 'Miami', state: 'FL', country: 'EUA', lat: 25.7617, lng: -80.1918 },
  { city: 'Londres', country: 'Reino Unido', lat: 51.5074, lng: -0.1278 },
  { city: 'Paris', country: 'França', lat: 48.8566, lng: 2.3522 },
  { city: 'Madri', country: 'Espanha', lat: 40.4168, lng: -3.7038 },
  { city: 'Barcelona', country: 'Espanha', lat: 41.3851, lng: 2.1734 },
  { city: 'Roma', country: 'Itália', lat: 41.9028, lng: 12.4964 },
  { city: 'Milão', country: 'Itália', lat: 45.4642, lng: 9.1900 },
  { city: 'Berlim', country: 'Alemanha', lat: 52.5200, lng: 13.4050 },
  { city: 'Buenos Aires', country: 'Argentina', lat: -34.6037, lng: -58.3816 },
  { city: 'Santiago', country: 'Chile', lat: -33.4489, lng: -70.6693 },
  { city: 'Lima', country: 'Peru', lat: -12.0464, lng: -77.0428 },
  { city: 'Bogotá', country: 'Colômbia', lat: 4.7110, lng: -74.0721 },
  { city: 'Cidade do México', country: 'México', lat: 19.4326, lng: -99.1332 },
  { city: 'Tóquio', country: 'Japão', lat: 35.6762, lng: 139.6503 },
  { city: 'Sydney', country: 'Austrália', lat: -33.8688, lng: 151.2093 },
];

export function searchCities(query: string): typeof CITIES_DATABASE {
  if (!query || query.length < 2) return [];
  
  const normalizedQuery = query.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  
  return CITIES_DATABASE.filter(city => {
    const normalizedCity = city.city.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    const normalizedState = city.state?.toLowerCase() || '';
    const normalizedCountry = city.country.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    
    return (
      normalizedCity.includes(normalizedQuery) ||
      normalizedState.includes(normalizedQuery) ||
      normalizedCountry.includes(normalizedQuery)
    );
  }).slice(0, 8);
}
