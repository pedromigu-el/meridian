// MERIDIAN World — Base Local de Países, Capitais, Coordenadas e Fusos IANA (9 regiões)
import { getLocale } from '../core/i18n.js';

export const WORLD_REGIONS = [
  'América do Norte',
  'América Central',
  'América do Sul',
  'Caribe',
  'Europa',
  'África',
  'Ásia',
  'Oceania',
  'Antártida'
];

export const WORLD_LOCATIONS = [
  // América do Norte
  { region: 'América do Norte', country: 'Canadá', capital: 'Ottawa', city: 'Vancouver', tz: 'America/Vancouver', lat: 49.28, lon: -123.12 },
  { region: 'América do Norte', country: 'Canadá', capital: 'Ottawa', city: 'Toronto', tz: 'America/Toronto', lat: 43.65, lon: -79.38 },
  { region: 'América do Norte', country: 'Canadá', capital: 'Ottawa', city: 'Halifax', tz: 'America/Halifax', lat: 44.65, lon: -63.57 },
  { region: 'América do Norte', country: 'Estados Unidos', capital: 'Washington, D.C.', city: 'Honolulu', tz: 'Pacific/Honolulu', lat: 21.31, lon: -157.86 },
  { region: 'América do Norte', country: 'Estados Unidos', capital: 'Washington, D.C.', city: 'Los Angeles', tz: 'America/Los_Angeles', lat: 34.05, lon: -118.24 },
  { region: 'América do Norte', country: 'Estados Unidos', capital: 'Washington, D.C.', city: 'Denver', tz: 'America/Denver', lat: 39.74, lon: -104.99 },
  { region: 'América do Norte', country: 'Estados Unidos', capital: 'Washington, D.C.', city: 'Chicago', tz: 'America/Chicago', lat: 41.88, lon: -87.63 },
  { region: 'América do Norte', country: 'Estados Unidos', capital: 'Washington, D.C.', city: 'Nova York', tz: 'America/New_York', lat: 40.71, lon: -74.01 },
  { region: 'América do Norte', country: 'México', capital: 'Cidade do México', city: 'Tijuana', tz: 'America/Tijuana', lat: 32.51, lon: -117.04 },
  { region: 'América do Norte', country: 'México', capital: 'Cidade do México', city: 'Cidade do México', tz: 'America/Mexico_City', lat: 19.43, lon: -99.13 },

  // América Central
  { region: 'América Central', country: 'Costa Rica', capital: 'San José', city: 'San José', tz: 'America/Costa_Rica', lat: 9.93, lon: -84.09 },
  { region: 'América Central', country: 'Guatemala', capital: 'Cidade da Guatemala', city: 'Cidade da Guatemala', tz: 'America/Guatemala', lat: 14.63, lon: -90.51 },
  { region: 'América Central', country: 'Panamá', capital: 'Cidade do Panamá', city: 'Cidade do Panamá', tz: 'America/Panama', lat: 8.98, lon: -79.52 },

  // América do Sul
  { region: 'América do Sul', country: 'Argentina', capital: 'Buenos Aires', city: 'Buenos Aires', tz: 'America/Argentina/Buenos_Aires', lat: -34.60, lon: -58.38 },
  { region: 'América do Sul', country: 'Brasil', capital: 'Brasília', city: 'Rio Branco', tz: 'America/Rio_Branco', lat: -9.97, lon: -67.81 },
  { region: 'América do Sul', country: 'Brasil', capital: 'Brasília', city: 'Manaus', tz: 'America/Manaus', lat: -3.12, lon: -60.02 },
  { region: 'América do Sul', country: 'Brasil', capital: 'Brasília', city: 'São Paulo', tz: 'America/Sao_Paulo', lat: -23.55, lon: -46.63 },
  { region: 'América do Sul', country: 'Brasil', capital: 'Brasília', city: 'Fernando de Noronha', tz: 'America/Noronha', lat: -3.85, lon: -32.42 },
  { region: 'América do Sul', country: 'Chile', capital: 'Santiago', city: 'Santiago', tz: 'America/Santiago', lat: -33.45, lon: -70.67 },
  { region: 'América do Sul', country: 'Colômbia', capital: 'Bogotá', city: 'Bogotá', tz: 'America/Bogota', lat: 4.71, lon: -74.07 },
  { region: 'América do Sul', country: 'Peru', capital: 'Lima', city: 'Lima', tz: 'America/Lima', lat: -12.05, lon: -77.04 },
  { region: 'América do Sul', country: 'Uruguai', capital: 'Montevidéu', city: 'Montevidéu', tz: 'America/Montevideo', lat: -34.90, lon: -56.16 },

  // Caribe
  { region: 'Caribe', country: 'Cuba', capital: 'Havana', city: 'Havana', tz: 'America/Havana', lat: 23.11, lon: -82.37 },
  { region: 'Caribe', country: 'Jamaica', capital: 'Kingston', city: 'Kingston', tz: 'America/Jamaica', lat: 18.01, lon: -76.80 },
  { region: 'Caribe', country: 'República Dominicana', capital: 'Santo Domingo', city: 'Santo Domingo', tz: 'America/Santo_Domingo', lat: 18.49, lon: -69.93 },

  // Europa
  { region: 'Europa', country: 'Alemanha', capital: 'Berlim', city: 'Berlim', tz: 'Europe/Berlin', lat: 52.52, lon: 13.40 },
  { region: 'Europa', country: 'Espanha', capital: 'Madri', city: 'Madri', tz: 'Europe/Madrid', lat: 40.42, lon: -3.70 },
  { region: 'Europa', country: 'França', capital: 'Paris', city: 'Paris', tz: 'Europe/Paris', lat: 48.86, lon: 2.35 },
  { region: 'Europa', country: 'Itália', capital: 'Roma', city: 'Roma', tz: 'Europe/Rome', lat: 41.90, lon: 12.50 },
  { region: 'Europa', country: 'Portugal', capital: 'Lisboa', city: 'Ponta Delgada (Açores)', tz: 'Atlantic/Azores', lat: 37.74, lon: -25.67 },
  { region: 'Europa', country: 'Portugal', capital: 'Lisboa', city: 'Lisboa', tz: 'Europe/Lisbon', lat: 38.72, lon: -9.14 },
  { region: 'Europa', country: 'Reino Unido', capital: 'Londres', city: 'Londres', tz: 'Europe/London', lat: 51.51, lon: -0.13 },
  { region: 'Europa', country: 'Rússia', capital: 'Moscou', city: 'Moscou', tz: 'Europe/Moscow', lat: 55.76, lon: 37.62 },
  { region: 'Europa', country: 'Rússia', capital: 'Moscou', city: 'Vladivostok', tz: 'Asia/Vladivostok', lat: 43.12, lon: 131.89 },

  // África
  { region: 'África', country: 'África do Sul', capital: 'Pretória', city: 'Joanesburgo', tz: 'Africa/Johannesburg', lat: -26.20, lon: 28.05 },
  { region: 'África', country: 'Angola', capital: 'Luanda', city: 'Luanda', tz: 'Africa/Luanda', lat: -8.84, lon: 13.23 },
  { region: 'África', country: 'Egito', capital: 'Cairo', city: 'Cairo', tz: 'Africa/Cairo', lat: 30.04, lon: 31.24 },
  { region: 'África', country: 'Nigéria', capital: 'Abuja', city: 'Lagos', tz: 'Africa/Lagos', lat: 6.52, lon: 3.38 },
  { region: 'África', country: 'Quênia', capital: 'Nairóbi', city: 'Nairóbi', tz: 'Africa/Nairobi', lat: -1.29, lon: 36.82 },

  // Ásia
  { region: 'Ásia', country: 'China', capital: 'Pequim', city: 'Xangai', tz: 'Asia/Shanghai', lat: 31.23, lon: 121.47 },
  { region: 'Ásia', country: 'Coreia do Sul', capital: 'Seul', city: 'Seul', tz: 'Asia/Seoul', lat: 37.57, lon: 126.98 },
  { region: 'Ásia', country: 'Emirados Árabes Unidos', capital: 'Abu Dhabi', city: 'Dubai', tz: 'Asia/Dubai', lat: 25.20, lon: 55.27 },
  { region: 'Ásia', country: 'Índia', capital: 'Nova Déli', city: 'Calcutá / Nova Déli', tz: 'Asia/Kolkata', lat: 28.61, lon: 77.21 },
  { region: 'Ásia', country: 'Japão', capital: 'Tóquio', city: 'Tóquio', tz: 'Asia/Tokyo', lat: 35.68, lon: 139.69 },
  { region: 'Ásia', country: 'Singapura', capital: 'Singapura', city: 'Singapura', tz: 'Asia/Singapore', lat: 1.35, lon: 103.82 },

  // Oceania
  { region: 'Oceania', country: 'Austrália', capital: 'Camberra', city: 'Perth', tz: 'Australia/Perth', lat: -31.95, lon: 115.86 },
  { region: 'Oceania', country: 'Austrália', capital: 'Camberra', city: 'Adelaide', tz: 'Australia/Adelaide', lat: -34.93, lon: 138.60 },
  { region: 'Oceania', country: 'Austrália', capital: 'Camberra', city: 'Sydney', tz: 'Australia/Sydney', lat: -33.87, lon: 151.21 },
  { region: 'Oceania', country: 'Nova Zelândia', capital: 'Wellington', city: 'Auckland', tz: 'Pacific/Auckland', lat: -36.85, lon: 174.76 },

  // Antártida
  { region: 'Antártida', country: 'Antártida (Estações)', capital: 'N/A', city: 'Estação Palmer', tz: 'Antarctica/Palmer', lat: -64.77, lon: -64.05 },
  { region: 'Antártida', country: 'Antártida (Estações)', capital: 'N/A', city: 'Estação McMurdo', tz: 'Antarctica/McMurdo', lat: -77.85, lon: 166.67 }
];

// Dicionários trilíngues completos (pt-BR canônico, en-US, es-ES)
const REGION_NAMES = {
  'América do Norte': { 'en-US': 'North America', 'es-ES': 'América del Norte' },
  'América Central': { 'en-US': 'Central America', 'es-ES': 'América Central' },
  'América do Sul': { 'en-US': 'South America', 'es-ES': 'América del Sur' },
  'Caribe': { 'en-US': 'Caribbean', 'es-ES': 'Caribe' },
  'Europa': { 'en-US': 'Europe', 'es-ES': 'Europa' },
  'África': { 'en-US': 'Africa', 'es-ES': 'África' },
  'Ásia': { 'en-US': 'Asia', 'es-ES': 'Asia' },
  'Oceania': { 'en-US': 'Oceania', 'es-ES': 'Oceanía' },
  'Antártida': { 'en-US': 'Antarctica', 'es-ES': 'Antártida' }
};

const CONTINENT_NAMES = {
  'North America': { 'pt-BR': 'América do Norte', 'en-US': 'North America', 'es-ES': 'América del Norte' },
  'South America': { 'pt-BR': 'América do Sul', 'en-US': 'South America', 'es-ES': 'América del Sur' },
  'Europe': { 'pt-BR': 'Europa', 'en-US': 'Europe', 'es-ES': 'Europa' },
  'Africa': { 'pt-BR': 'África', 'en-US': 'Africa', 'es-ES': 'África' },
  'Asia': { 'pt-BR': 'Ásia', 'en-US': 'Asia', 'es-ES': 'Asia' },
  'Oceania': { 'pt-BR': 'Oceania', 'en-US': 'Oceania', 'es-ES': 'Oceanía' },
  'Antarctica': { 'pt-BR': 'Antártida', 'en-US': 'Antarctica', 'es-ES': 'Antártida' },
  'Seven seas (open ocean)': {
    'pt-BR': 'Sete mares (oceano aberto)',
    'en-US': 'Seven seas (open ocean)',
    'es-ES': 'Siete mares (océano abierto)'
  }
};

const COUNTRY_NAMES = {
  'Canadá': { 'en-US': 'Canada', 'es-ES': 'Canadá' },
  'Estados Unidos': { 'en-US': 'United States', 'es-ES': 'Estados Unidos' },
  'México': { 'en-US': 'Mexico', 'es-ES': 'México' },
  'Costa Rica': { 'en-US': 'Costa Rica', 'es-ES': 'Costa Rica' },
  'Guatemala': { 'en-US': 'Guatemala', 'es-ES': 'Guatemala' },
  'Panamá': { 'en-US': 'Panama', 'es-ES': 'Panamá' },
  'Argentina': { 'en-US': 'Argentina', 'es-ES': 'Argentina' },
  'Brasil': { 'en-US': 'Brazil', 'es-ES': 'Brasil' },
  'Chile': { 'en-US': 'Chile', 'es-ES': 'Chile' },
  'Colômbia': { 'en-US': 'Colombia', 'es-ES': 'Colombia' },
  'Peru': { 'en-US': 'Peru', 'es-ES': 'Perú' },
  'Uruguai': { 'en-US': 'Uruguay', 'es-ES': 'Uruguay' },
  'Cuba': { 'en-US': 'Cuba', 'es-ES': 'Cuba' },
  'Jamaica': { 'en-US': 'Jamaica', 'es-ES': 'Jamaica' },
  'República Dominicana': { 'en-US': 'Dominican Republic', 'es-ES': 'República Dominicana' },
  'Alemanha': { 'en-US': 'Germany', 'es-ES': 'Alemania' },
  'Espanha': { 'en-US': 'Spain', 'es-ES': 'España' },
  'França': { 'en-US': 'France', 'es-ES': 'Francia' },
  'Itália': { 'en-US': 'Italy', 'es-ES': 'Italia' },
  'Portugal': { 'en-US': 'Portugal', 'es-ES': 'Portugal' },
  'Reino Unido': { 'en-US': 'United Kingdom', 'es-ES': 'Reino Unido' },
  'Rússia': { 'en-US': 'Russia', 'es-ES': 'Rusia' },
  'África do Sul': { 'en-US': 'South Africa', 'es-ES': 'Sudáfrica' },
  'Angola': { 'en-US': 'Angola', 'es-ES': 'Angola' },
  'Egito': { 'en-US': 'Egypt', 'es-ES': 'Egipto' },
  'Nigéria': { 'en-US': 'Nigeria', 'es-ES': 'Nigeria' },
  'Quênia': { 'en-US': 'Kenya', 'es-ES': 'Kenia' },
  'China': { 'en-US': 'China', 'es-ES': 'China' },
  'Coreia do Sul': { 'en-US': 'South Korea', 'es-ES': 'Corea del Sur' },
  'Emirados Árabes Unidos': { 'en-US': 'United Arab Emirates', 'es-ES': 'Emiratos Árabes Unidos' },
  'Índia': { 'en-US': 'India', 'es-ES': 'India' },
  'Japão': { 'en-US': 'Japan', 'es-ES': 'Japón' },
  'Singapura': { 'en-US': 'Singapore', 'es-ES': 'Singapur' },
  'Austrália': { 'en-US': 'Australia', 'es-ES': 'Australia' },
  'Nova Zelândia': { 'en-US': 'New Zealand', 'es-ES': 'Nueva Zelanda' },
  'Antártida (Estações)': { 'en-US': 'Antarctica (Stations)', 'es-ES': 'Antártida (Estaciones)' }
};

const CITY_NAMES = {
  // WORLD_LOCATIONS capitals & cities
  'Ottawa': { 'en-US': 'Ottawa', 'es-ES': 'Ottawa' },
  'Vancouver': { 'en-US': 'Vancouver', 'es-ES': 'Vancouver' },
  'Toronto': { 'en-US': 'Toronto', 'es-ES': 'Toronto' },
  'Halifax': { 'en-US': 'Halifax', 'es-ES': 'Halifax' },
  'Washington, D.C.': { 'en-US': 'Washington, D.C.', 'es-ES': 'Washington D. C.' },
  'Honolulu': { 'en-US': 'Honolulu', 'es-ES': 'Honolulu' },
  'Los Angeles': { 'en-US': 'Los Angeles', 'es-ES': 'Los Ángeles' },
  'Denver': { 'en-US': 'Denver', 'es-ES': 'Denver' },
  'Chicago': { 'en-US': 'Chicago', 'es-ES': 'Chicago' },
  'Nova York': { 'en-US': 'New York', 'es-ES': 'Nueva York' },
  'Cidade do México': { 'en-US': 'Mexico City', 'es-ES': 'Ciudad de México' },
  'Tijuana': { 'en-US': 'Tijuana', 'es-ES': 'Tijuana' },
  'San José': { 'en-US': 'San José', 'es-ES': 'San José' },
  'Cidade da Guatemala': { 'en-US': 'Guatemala City', 'es-ES': 'Ciudad de Guatemala' },
  'Cidade do Panamá': { 'en-US': 'Panama City', 'es-ES': 'Ciudad de Panamá' },
  'Buenos Aires': { 'en-US': 'Buenos Aires', 'es-ES': 'Buenos Aires' },
  'Brasília': { 'en-US': 'Brasília', 'es-ES': 'Brasilia' },
  'Rio Branco': { 'en-US': 'Rio Branco', 'es-ES': 'Rio Branco' },
  'Manaus': { 'en-US': 'Manaus', 'es-ES': 'Manaos' },
  'São Paulo': { 'en-US': 'São Paulo', 'es-ES': 'São Paulo' },
  'Fernando de Noronha': { 'en-US': 'Fernando de Noronha', 'es-ES': 'Fernando de Noronha' },
  'Santiago': { 'en-US': 'Santiago', 'es-ES': 'Santiago' },
  'Bogotá': { 'en-US': 'Bogotá', 'es-ES': 'Bogotá' },
  'Lima': { 'en-US': 'Lima', 'es-ES': 'Lima' },
  'Montevidéu': { 'en-US': 'Montevideo', 'es-ES': 'Montevideo' },
  'Havana': { 'en-US': 'Havana', 'es-ES': 'La Habana' },
  'Kingston': { 'en-US': 'Kingston', 'es-ES': 'Kingston' },
  'Santo Domingo': { 'en-US': 'Santo Domingo', 'es-ES': 'Santo Domingo' },
  'Berlim': { 'en-US': 'Berlin', 'es-ES': 'Berlín' },
  'Madri': { 'en-US': 'Madrid', 'es-ES': 'Madrid' },
  'Paris': { 'en-US': 'Paris', 'es-ES': 'París' },
  'Roma': { 'en-US': 'Rome', 'es-ES': 'Roma' },
  'Lisboa': { 'en-US': 'Lisbon', 'es-ES': 'Lisboa' },
  'Ponta Delgada (Açores)': { 'en-US': 'Ponta Delgada (Azores)', 'es-ES': 'Ponta Delgada (Azores)' },
  'Londres': { 'en-US': 'London', 'es-ES': 'Londres' },
  'Moscou': { 'en-US': 'Moscow', 'es-ES': 'Moscú' },
  'Vladivostok': { 'en-US': 'Vladivostok', 'es-ES': 'Vladivostok' },
  'Pretória': { 'en-US': 'Pretoria', 'es-ES': 'Pretoria' },
  'Joanesburgo': { 'en-US': 'Johannesburg', 'es-ES': 'Johannesburgo' },
  'Luanda': { 'en-US': 'Luanda', 'es-ES': 'Luanda' },
  'Cairo': { 'en-US': 'Cairo', 'es-ES': 'El Cairo' },
  'Abuja': { 'en-US': 'Abuja', 'es-ES': 'Abuya' },
  'Lagos': { 'en-US': 'Lagos', 'es-ES': 'Lagos' },
  'Nairóbi': { 'en-US': 'Nairobi', 'es-ES': 'Nairobi' },
  'Pequim': { 'en-US': 'Beijing', 'es-ES': 'Pekín' },
  'Xangai': { 'en-US': 'Shanghai', 'es-ES': 'Shanghái' },
  'Seul': { 'en-US': 'Seoul', 'es-ES': 'Seúl' },
  'Abu Dhabi': { 'en-US': 'Abu Dhabi', 'es-ES': 'Abu Dabi' },
  'Dubai': { 'en-US': 'Dubai', 'es-ES': 'Dubái' },
  'Nova Déli': { 'en-US': 'New Delhi', 'es-ES': 'Nueva Delhi' },
  'Calcutá / Nova Déli': { 'en-US': 'Kolkata / New Delhi', 'es-ES': 'Calcuta / Nueva Delhi' },
  'Tóquio': { 'en-US': 'Tokyo', 'es-ES': 'Tokio' },
  'Singapura': { 'en-US': 'Singapore', 'es-ES': 'Singapur' },
  'Camberra': { 'en-US': 'Canberra', 'es-ES': 'Canberra' },
  'Perth': { 'en-US': 'Perth', 'es-ES': 'Perth' },
  'Adelaide': { 'en-US': 'Adelaide', 'es-ES': 'Adelaida' },
  'Sydney': { 'en-US': 'Sydney', 'es-ES': 'Sídney' },
  'Wellington': { 'en-US': 'Wellington', 'es-ES': 'Wellington' },
  'Auckland': { 'en-US': 'Auckland', 'es-ES': 'Auckland' },
  'N/A': { 'en-US': 'N/A', 'es-ES': 'N/D' },
  'Estação Palmer': { 'en-US': 'Palmer Station', 'es-ES': 'Base Palmer' },
  'Estação McMurdo': { 'en-US': 'McMurdo Station', 'es-ES': 'Base McMurdo' },
  // Additional WORLD_AIRPORTS cities
  'Rio de Janeiro': { 'en-US': 'Rio de Janeiro', 'es-ES': 'Río de Janeiro' },
  'Belo Horizonte': { 'en-US': 'Belo Horizonte', 'es-ES': 'Belo Horizonte' },
  'Recife': { 'en-US': 'Recife', 'es-ES': 'Recife' },
  'Córdoba': { 'en-US': 'Córdoba', 'es-ES': 'Córdoba' },
  'Mendoza': { 'en-US': 'Mendoza', 'es-ES': 'Mendoza' },
  'Rosário': { 'en-US': 'Rosario', 'es-ES': 'Rosario' },
  'San Carlos de Bariloche': { 'en-US': 'San Carlos de Bariloche', 'es-ES': 'San Carlos de Bariloche' },
  'Atlanta': { 'en-US': 'Atlanta', 'es-ES': 'Atlanta' },
  'Montreal': { 'en-US': 'Montreal', 'es-ES': 'Montreal' },
  'Calgary': { 'en-US': 'Calgary', 'es-ES': 'Calgary' },
  'Porto': { 'en-US': 'Porto', 'es-ES': 'Oporto' },
  'Faro': { 'en-US': 'Faro', 'es-ES': 'Faro' },
  'Funchal': { 'en-US': 'Funchal', 'es-ES': 'Funchal' },
  'Ponta Delgada': { 'en-US': 'Ponta Delgada', 'es-ES': 'Ponta Delgada' },
  'Manchester': { 'en-US': 'Manchester', 'es-ES': 'Mánchester' },
  'Edimburgo': { 'en-US': 'Edinburgh', 'es-ES': 'Edimburgo' },
  'Birmingham': { 'en-US': 'Birmingham', 'es-ES': 'Birmingham' },
  'Bristol': { 'en-US': 'Bristol', 'es-ES': 'Bristol' },
  'Frankfurt': { 'en-US': 'Frankfurt', 'es-ES': 'Fráncfort' },
  'Munique': { 'en-US': 'Munich', 'es-ES': 'Múnich' },
  'Düsseldorf': { 'en-US': 'Düsseldorf', 'es-ES': 'Düsseldorf' },
  'Hamburgo': { 'en-US': 'Hamburg', 'es-ES': 'Hamburgo' },
  'Nice': { 'en-US': 'Nice', 'es-ES': 'Niza' },
  'Lyon': { 'en-US': 'Lyon', 'es-ES': 'Lyon' },
  'Marselha': { 'en-US': 'Marseille', 'es-ES': 'Marsella' },
  'Toulouse': { 'en-US': 'Toulouse', 'es-ES': 'Toulouse' },
  'Osaka': { 'en-US': 'Osaka', 'es-ES': 'Osaka' },
  'Fukuoka': { 'en-US': 'Fukuoka', 'es-ES': 'Fukuoka' },
  'Sapporo': { 'en-US': 'Sapporo', 'es-ES': 'Sapporo' },
  'Nagoia': { 'en-US': 'Nagoya', 'es-ES': 'Nagoya' },
  'Melbourne': { 'en-US': 'Melbourne', 'es-ES': 'Melbourne' },
  'Brisbane': { 'en-US': 'Brisbane', 'es-ES': 'Brisbane' }
};

// Mapeamentos explícitos para códigos não ISO-2 presentes em world-geo.json
const GEO_ISO_SPECIAL = {
  NOR: { iso2: 'NO', 'pt-BR': 'Noruega', 'en-US': 'Norway', 'es-ES': 'Noruega' },
  FRA: { iso2: 'FR', 'pt-BR': 'França', 'en-US': 'France', 'es-ES': 'Francia' },
  'CN-TW': { iso2: 'TW', 'pt-BR': 'Taiwan', 'en-US': 'Taiwan', 'es-ES': 'Taiwán' },
  KOS: { iso2: 'XK', 'pt-BR': 'Kosovo', 'en-US': 'Kosovo', 'es-ES': 'Kosovo' },
  CYN: {
    'pt-BR': 'República Turca do Chipre do Norte',
    'en-US': 'Northern Cyprus',
    'es-ES': 'República Turca del Norte de Chipre'
  },
  SOL: { 'pt-BR': 'Somalilândia', 'en-US': 'Somaliland', 'es-ES': 'Somalilandia' }
};

const regionDisplayNamesCache = new Map();
function getIntlRegionFormatter(locale) {
  if (!regionDisplayNamesCache.has(locale)) {
    try {
      regionDisplayNamesCache.set(locale, new Intl.DisplayNames([locale], { type: 'region' }));
    } catch {
      regionDisplayNamesCache.set(locale, null);
    }
  }
  return regionDisplayNamesCache.get(locale);
}

export function getRegionDisplayName(region, locale = getLocale()) {
  if (!region || locale === 'pt-BR') return region;
  return REGION_NAMES[region]?.[locale] || region;
}

export function getContinentDisplayName(continent, locale = getLocale()) {
  if (!continent) return '';
  return CONTINENT_NAMES[continent]?.[locale] || getRegionDisplayName(continent, locale);
}

export function getCountryDisplayName(country, locale = getLocale()) {
  if (!country || locale === 'pt-BR') return country;
  return COUNTRY_NAMES[country]?.[locale] || country;
}

export function getCityDisplayName(city, locale = getLocale()) {
  if (!city || locale === 'pt-BR') return city;
  return CITY_NAMES[city]?.[locale] || city;
}

export function getGeoCountryDisplayName(feature, locale = getLocale()) {
  if (!feature) return '';
  const iso = feature.iso;
  if (iso && GEO_ISO_SPECIAL[iso]) {
    const sp = GEO_ISO_SPECIAL[iso];
    if (sp[locale]) return sp[locale];
  }
  if (locale === 'pt-BR') {
    if (iso && /^[A-Z]{2}$/.test(iso)) {
      const fmt = getIntlRegionFormatter('pt-BR');
      const resolved = fmt?.of(iso);
      if (resolved && resolved !== iso) return resolved;
    }
    return feature.name || feature.nameEn || '';
  }
  if (locale === 'en-US') {
    if (iso && /^[A-Z]{2}$/.test(iso)) {
      const fmt = getIntlRegionFormatter('en-US');
      const resolved = fmt?.of(iso);
      if (resolved && resolved !== iso) return resolved;
    }
    return feature.nameEn || feature.name || '';
  }
  if (iso && /^[A-Z]{2}$/.test(iso)) {
    const fmt = getIntlRegionFormatter(locale);
    const resolved = fmt?.of(iso);
    if (resolved && resolved !== iso) return resolved;
  }
  return COUNTRY_NAMES[feature.name]?.[locale] || feature.nameEn || feature.name || '';
}

export function getLocationSearchText(loc) {
  if (!loc) return '';
  return [
    loc.region,
    getRegionDisplayName(loc.region, 'en-US'),
    getRegionDisplayName(loc.region, 'es-ES'),
    loc.country,
    getCountryDisplayName(loc.country, 'en-US'),
    getCountryDisplayName(loc.country, 'es-ES'),
    loc.capital,
    getCityDisplayName(loc.capital, 'en-US'),
    getCityDisplayName(loc.capital, 'es-ES'),
    loc.city,
    getCityDisplayName(loc.city, 'en-US'),
    getCityDisplayName(loc.city, 'es-ES'),
    loc.tz
  ].filter(Boolean).join(' ');
}
