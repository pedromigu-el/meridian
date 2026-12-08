// MERIDIAN World — Base Local de Países, Capitais, Coordenadas e Fusos IANA (9 regiões)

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
