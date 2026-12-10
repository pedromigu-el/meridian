// MERIDIAN World — Base Local de Aeroportos Internacionais (1 aeroporto principal por cidade)
// Coordenadas reais dos aeródromos; códigos IATA (3 letras) e ICAO (4 letras).
// Fonte: Dados públicos de referência aeroportuária (OurAirports / ICAO / ANAC / FAA — Public Domain).
import { getLocale, L } from '../core/i18n.js';
import { getCountryDisplayName, getCityDisplayName } from './world-timezones.js';

export const AIRPORTS_METADATA = {
  source: 'OurAirports / ICAO / ANAC / FAA (Referência Pública)',
  license: 'Public Domain (CC0)',
  reviewedAt: '2026-12-08',
  policy: 'Regra de diversidade geográfica: 1 aeroporto comercial principal por cidade na seleção primária.'
};

export function getAirportsMetadata(locale = getLocale()) {
  return {
    source: L(
      'OurAirports / ICAO / ANAC / FAA (Referência Pública)',
      'OurAirports / ICAO / ANAC / FAA (Public Reference)',
      'OurAirports / OACI / ANAC / FAA (Referencia Pública)',
      locale
    ),
    license: L('Domínio Público (CC0)', 'Public Domain (CC0)', 'Dominio Público (CC0)', locale),
    reviewedAt: AIRPORTS_METADATA.reviewedAt,
    policy: L(
      'Regra de diversidade geográfica: 1 aeroporto comercial principal por cidade na seleção primária.',
      'Geographic diversity rule: 1 primary commercial airport per city in the main selection.',
      'Regla de diversidad geográfica: 1 aeropuerto comercial principal por ciudad en la selección primaria.',
      locale
    )
  };
}

export function getAirportClassification(cls, locale = getLocale()) {
  if (String(cls).toLowerCase() === 'internacional') {
    return L('Internacional', 'International', 'Internacional', locale);
  }
  return cls || '';
}

export function getAirportPopularDisplay(ap, locale = getLocale()) {
  if (!ap) return '';
  return getCityDisplayName(ap.popularName, locale);
}

export function getAirportSearchText(ap) {
  if (!ap) return '';
  return [
    ap.iata,
    ap.icao,
    ap.officialName,
    ap.popularName,
    getAirportPopularDisplay(ap, 'en-US'),
    getAirportPopularDisplay(ap, 'es-ES'),
    ap.city,
    getCityDisplayName(ap.city, 'en-US'),
    getCityDisplayName(ap.city, 'es-ES'),
    ap.country,
    getCountryDisplayName(ap.country, 'en-US'),
    getCountryDisplayName(ap.country, 'es-ES')
  ].filter(Boolean).join(' ');
}

export const WORLD_AIRPORTS = [
  // Brasil (7 principais cidades — múltiplos fusos: BRT, AMT, ACT)
  { officialName: 'Aeroporto Internacional de São Paulo/Guarulhos — Governador André Franco Montoro', popularName: 'Guarulhos', city: 'São Paulo', country: 'Brasil', iata: 'GRU', icao: 'SBGR', lat: -23.4356, lon: -46.4731, tz: 'America/Sao_Paulo', classification: 'internacional', source: 'ANAC / OurAirports', reviewedAt: '2026-12-08' },
  { officialName: 'Aeroporto Internacional do Rio de Janeiro/Galeão — Antônio Carlos Jobim', popularName: 'Galeão', city: 'Rio de Janeiro', country: 'Brasil', iata: 'GIG', icao: 'SBGL', lat: -22.8099, lon: -43.2506, tz: 'America/Sao_Paulo', classification: 'internacional', source: 'ANAC / OurAirports', reviewedAt: '2026-12-08' },
  { officialName: 'Aeroporto Internacional de Brasília — Presidente Juscelino Kubitschek', popularName: 'Brasília', city: 'Brasília', country: 'Brasil', iata: 'BSB', icao: 'SBBR', lat: -15.8711, lon: -47.9186, tz: 'America/Sao_Paulo', classification: 'internacional', source: 'ANAC / OurAirports', reviewedAt: '2026-12-08' },
  { officialName: 'Aeroporto Internacional de Belo Horizonte/Confins — Tancredo Neves', popularName: 'Confins', city: 'Belo Horizonte', country: 'Brasil', iata: 'CNF', icao: 'SBCF', lat: -19.6244, lon: -43.9719, tz: 'America/Sao_Paulo', classification: 'internacional', source: 'ANAC / OurAirports', reviewedAt: '2026-12-08' },
  { officialName: 'Aeroporto Internacional do Recife/Guararapes — Gilberto Freyre', popularName: 'Recife', city: 'Recife', country: 'Brasil', iata: 'REC', icao: 'SBRF', lat: -8.1265, lon: -34.9236, tz: 'America/Recife', classification: 'internacional', source: 'ANAC / OurAirports', reviewedAt: '2026-12-08' },
  { officialName: 'Aeroporto Internacional de Manaus — Eduardo Gomes', popularName: 'Manaus', city: 'Manaus', country: 'Brasil', iata: 'MAO', icao: 'SBEG', lat: -3.0386, lon: -60.0497, tz: 'America/Manaus', classification: 'internacional', source: 'ANAC / OurAirports', reviewedAt: '2026-12-08' },
  { officialName: 'Aeroporto Internacional de Rio Branco — Plácido de Castro', popularName: 'Rio Branco', city: 'Rio Branco', country: 'Brasil', iata: 'RBR', icao: 'SBRB', lat: -9.8689, lon: -67.8981, tz: 'America/Rio_Branco', classification: 'internacional', source: 'ANAC / OurAirports', reviewedAt: '2026-12-08' },

  // Argentina (5 cidades)
  { officialName: 'Aeropuerto Internacional Ministro Pistarini', popularName: 'Ezeiza', city: 'Buenos Aires', country: 'Argentina', iata: 'EZE', icao: 'SAEZ', lat: -34.8222, lon: -58.5358, tz: 'America/Argentina/Buenos_Aires', classification: 'internacional', source: 'ANAC AR / OurAirports', reviewedAt: '2026-12-08' },
  { officialName: 'Aeropuerto Internacional Ingeniero Aeronáutico Ambrosio Taravella', popularName: 'Córdoba', city: 'Córdoba', country: 'Argentina', iata: 'COR', icao: 'SACO', lat: -31.3236, lon: -64.2081, tz: 'America/Argentina/Cordoba', classification: 'internacional', source: 'ANAC AR / OurAirports', reviewedAt: '2026-12-08' },
  { officialName: 'Aeropuerto Internacional Gobernador Francisco Gabrielli', popularName: 'Mendoza', city: 'Mendoza', country: 'Argentina', iata: 'MDZ', icao: 'SAME', lat: -32.8317, lon: -68.7929, tz: 'America/Argentina/Mendoza', classification: 'internacional', source: 'ANAC AR / OurAirports', reviewedAt: '2026-12-08' },
  { officialName: 'Aeropuerto Internacional Rosario — Islas Malvinas', popularName: 'Rosário', city: 'Rosário', country: 'Argentina', iata: 'ROS', icao: 'SAAR', lat: -32.9036, lon: -60.7850, tz: 'America/Argentina/Cordoba', classification: 'internacional', source: 'ANAC AR / OurAirports', reviewedAt: '2026-12-08' },
  { officialName: 'Aeropuerto Internacional Teniente Luis Candelaria', popularName: 'Bariloche', city: 'San Carlos de Bariloche', country: 'Argentina', iata: 'BRC', icao: 'SAZS', lat: -41.1512, lon: -71.1575, tz: 'America/Argentina/Salta', classification: 'internacional', source: 'ANAC AR / OurAirports', reviewedAt: '2026-12-08' },

  // Estados Unidos (6 cidades — múltiplos fusos)
  { officialName: 'Hartsfield-Jackson Atlanta International Airport', popularName: 'Atlanta', city: 'Atlanta', country: 'Estados Unidos', iata: 'ATL', icao: 'KATL', lat: 33.6367, lon: -84.4281, tz: 'America/New_York', classification: 'internacional', source: 'FAA / OurAirports', reviewedAt: '2026-12-08' },
  { officialName: 'John F. Kennedy International Airport', popularName: 'JFK', city: 'Nova York', country: 'Estados Unidos', iata: 'JFK', icao: 'KJFK', lat: 40.6398, lon: -73.7789, tz: 'America/New_York', classification: 'internacional', source: 'FAA / OurAirports', reviewedAt: '2026-12-08' },
  { officialName: 'O\'Hare International Airport', popularName: 'Chicago O\'Hare', city: 'Chicago', country: 'Estados Unidos', iata: 'ORD', icao: 'KORD', lat: 41.9786, lon: -87.9048, tz: 'America/Chicago', classification: 'internacional', source: 'FAA / OurAirports', reviewedAt: '2026-12-08' },
  { officialName: 'Denver International Airport', popularName: 'Denver', city: 'Denver', country: 'Estados Unidos', iata: 'DEN', icao: 'KDEN', lat: 39.8617, lon: -104.6731, tz: 'America/Denver', classification: 'internacional', source: 'FAA / OurAirports', reviewedAt: '2026-12-08' },
  { officialName: 'Los Angeles International Airport', popularName: 'LAX', city: 'Los Angeles', country: 'Estados Unidos', iata: 'LAX', icao: 'KLAX', lat: 33.9425, lon: -118.4081, tz: 'America/Los_Angeles', classification: 'internacional', source: 'FAA / OurAirports', reviewedAt: '2026-12-08' },
  { officialName: 'Daniel K. Inouye International Airport', popularName: 'Honolulu', city: 'Honolulu', country: 'Estados Unidos', iata: 'HNL', icao: 'PHNL', lat: 21.3187, lon: -157.9225, tz: 'Pacific/Honolulu', classification: 'internacional', source: 'FAA / OurAirports', reviewedAt: '2026-12-08' },

  // Canadá (5 cidades)
  { officialName: 'Toronto Pearson International Airport', popularName: 'Toronto Pearson', city: 'Toronto', country: 'Canadá', iata: 'YYZ', icao: 'CYYZ', lat: 43.6777, lon: -79.6248, tz: 'America/Toronto', classification: 'internacional', source: 'Nav Canada / OurAirports', reviewedAt: '2026-12-08' },
  { officialName: 'Vancouver International Airport', popularName: 'Vancouver', city: 'Vancouver', country: 'Canadá', iata: 'YVR', icao: 'CYVR', lat: 49.1939, lon: -123.1844, tz: 'America/Vancouver', classification: 'internacional', source: 'Nav Canada / OurAirports', reviewedAt: '2026-12-08' },
  { officialName: 'Montréal-Pierre Elliott Trudeau International Airport', popularName: 'Montreal', city: 'Montreal', country: 'Canadá', iata: 'YUL', icao: 'CYUL', lat: 45.4706, lon: -73.7408, tz: 'America/Toronto', classification: 'internacional', source: 'Nav Canada / OurAirports', reviewedAt: '2026-12-08' },
  { officialName: 'Calgary International Airport', popularName: 'Calgary', city: 'Calgary', country: 'Canadá', iata: 'YYC', icao: 'CYYC', lat: 51.1139, lon: -114.0203, tz: 'America/Edmonton', classification: 'internacional', source: 'Nav Canada / OurAirports', reviewedAt: '2026-12-08' },
  { officialName: 'Halifax Stanfield International Airport', popularName: 'Halifax', city: 'Halifax', country: 'Canadá', iata: 'YHZ', icao: 'CYHZ', lat: 44.8808, lon: -63.5086, tz: 'America/Halifax', classification: 'internacional', source: 'Nav Canada / OurAirports', reviewedAt: '2026-12-08' },

  // Portugal (5 cidades)
  { officialName: 'Aeroporto Humberto Delgado', popularName: 'Lisboa', city: 'Lisboa', country: 'Portugal', iata: 'LIS', icao: 'LPPT', lat: 38.7813, lon: -9.1359, tz: 'Europe/Lisbon', classification: 'internacional', source: 'ANA / OurAirports', reviewedAt: '2026-12-08' },
  { officialName: 'Aeroporto Francisco Sá Carneiro', popularName: 'Porto', city: 'Porto', country: 'Portugal', iata: 'OPO', icao: 'LPPR', lat: 41.2481, lon: -8.6814, tz: 'Europe/Lisbon', classification: 'internacional', source: 'ANA / OurAirports', reviewedAt: '2026-12-08' },
  { officialName: 'Aeroporto Internacional de Faro', popularName: 'Faro', city: 'Faro', country: 'Portugal', iata: 'FAO', icao: 'LPFR', lat: 37.0144, lon: -7.9659, tz: 'Europe/Lisbon', classification: 'internacional', source: 'ANA / OurAirports', reviewedAt: '2026-12-08' },
  { officialName: 'Aeroporto Internacional da Madeira — Cristiano Ronaldo', popularName: 'Funchal', city: 'Funchal', country: 'Portugal', iata: 'FNC', icao: 'LPMA', lat: 32.6979, lon: -16.7745, tz: 'Atlantic/Madeira', classification: 'internacional', source: 'ANA / OurAirports', reviewedAt: '2026-12-08' },
  { officialName: 'Aeroporto João Paulo II', popularName: 'Ponta Delgada', city: 'Ponta Delgada', country: 'Portugal', iata: 'PDL', icao: 'LPPD', lat: 37.7412, lon: -25.6979, tz: 'Atlantic/Azores', classification: 'internacional', source: 'ANA / OurAirports', reviewedAt: '2026-12-08' },

  // Reino Unido (5 cidades)
  { officialName: 'London Heathrow Airport', popularName: 'Heathrow', city: 'Londres', country: 'Reino Unido', iata: 'LHR', icao: 'EGLL', lat: 51.4706, lon: -0.4619, tz: 'Europe/London', classification: 'internacional', source: 'CAA UK / OurAirports', reviewedAt: '2026-12-08' },
  { officialName: 'Manchester Airport', popularName: 'Manchester', city: 'Manchester', country: 'Reino Unido', iata: 'MAN', icao: 'EGCC', lat: 53.3537, lon: -2.2750, tz: 'Europe/London', classification: 'internacional', source: 'CAA UK / OurAirports', reviewedAt: '2026-12-08' },
  { officialName: 'Edinburgh Airport', popularName: 'Edimburgo', city: 'Edimburgo', country: 'Reino Unido', iata: 'EDI', icao: 'EGPH', lat: 55.9500, lon: -3.3725, tz: 'Europe/London', classification: 'internacional', source: 'CAA UK / OurAirports', reviewedAt: '2026-12-08' },
  { officialName: 'Birmingham Airport', popularName: 'Birmingham', city: 'Birmingham', country: 'Reino Unido', iata: 'BHX', icao: 'EGBB', lat: 52.4539, lon: -1.7480, tz: 'Europe/London', classification: 'internacional', source: 'CAA UK / OurAirports', reviewedAt: '2026-12-08' },
  { officialName: 'Bristol Airport', popularName: 'Bristol', city: 'Bristol', country: 'Reino Unido', iata: 'BRS', icao: 'EGGD', lat: 51.3827, lon: -2.7191, tz: 'Europe/London', classification: 'internacional', source: 'CAA UK / OurAirports', reviewedAt: '2026-12-08' },

  // Alemanha (5 cidades)
  { officialName: 'Flughafen Frankfurt am Main', popularName: 'Frankfurt', city: 'Frankfurt', country: 'Alemanha', iata: 'FRA', icao: 'EDDF', lat: 50.0333, lon: 8.5706, tz: 'Europe/Berlin', classification: 'internacional', source: 'DFS / OurAirports', reviewedAt: '2026-12-08' },
  { officialName: 'Flughafen München — Franz Josef Strauß', popularName: 'Munique', city: 'Munique', country: 'Alemanha', iata: 'MUC', icao: 'EDDM', lat: 48.3538, lon: 11.7861, tz: 'Europe/Berlin', classification: 'internacional', source: 'DFS / OurAirports', reviewedAt: '2026-12-08' },
  { officialName: 'Flughafen Berlin Brandenburg', popularName: 'Berlim', city: 'Berlim', country: 'Alemanha', iata: 'BER', icao: 'EDDB', lat: 52.3667, lon: 13.5033, tz: 'Europe/Berlin', classification: 'internacional', source: 'DFS / OurAirports', reviewedAt: '2026-12-08' },
  { officialName: 'Flughafen Düsseldorf', popularName: 'Düsseldorf', city: 'Düsseldorf', country: 'Alemanha', iata: 'DUS', icao: 'EDDL', lat: 51.2895, lon: 6.7668, tz: 'Europe/Berlin', classification: 'internacional', source: 'DFS / OurAirports', reviewedAt: '2026-12-08' },
  { officialName: 'Flughafen Hamburg', popularName: 'Hamburgo', city: 'Hamburgo', country: 'Alemanha', iata: 'HAM', icao: 'EDDH', lat: 53.6304, lon: 9.9882, tz: 'Europe/Berlin', classification: 'internacional', source: 'DFS / OurAirports', reviewedAt: '2026-12-08' },

  // França (5 cidades)
  { officialName: 'Aéroport de Paris-Charles-de-Gaulle', popularName: 'Charles de Gaulle', city: 'Paris', country: 'França', iata: 'CDG', icao: 'LFPG', lat: 49.0097, lon: 2.5479, tz: 'Europe/Paris', classification: 'internacional', source: 'DGAC / OurAirports', reviewedAt: '2026-12-08' },
  { officialName: 'Aéroport Nice Côte d\'Azur', popularName: 'Nice', city: 'Nice', country: 'França', iata: 'NCE', icao: 'LFMN', lat: 43.6584, lon: 7.2159, tz: 'Europe/Paris', classification: 'internacional', source: 'DGAC / OurAirports', reviewedAt: '2026-12-08' },
  { officialName: 'Aéroport Lyon-Saint-Exupéry', popularName: 'Lyon', city: 'Lyon', country: 'França', iata: 'LYS', icao: 'LFLL', lat: 45.7256, lon: 5.0811, tz: 'Europe/Paris', classification: 'internacional', source: 'DGAC / OurAirports', reviewedAt: '2026-12-08' },
  { officialName: 'Aéroport Marseille Provence', popularName: 'Marselha', city: 'Marselha', country: 'França', iata: 'MRS', icao: 'LFML', lat: 43.4393, lon: 5.2214, tz: 'Europe/Paris', classification: 'internacional', source: 'DGAC / OurAirports', reviewedAt: '2026-12-08' },
  { officialName: 'Aéroport Toulouse-Blagnac', popularName: 'Toulouse', city: 'Toulouse', country: 'França', iata: 'TLS', icao: 'LFBO', lat: 43.6291, lon: 1.3638, tz: 'Europe/Paris', classification: 'internacional', source: 'DGAC / OurAirports', reviewedAt: '2026-12-08' },

  // Japão (5 cidades)
  { officialName: 'Tokyo International Airport (Haneda)', popularName: 'Haneda', city: 'Tóquio', country: 'Japão', iata: 'HND', icao: 'RJTT', lat: 35.5523, lon: 139.7797, tz: 'Asia/Tokyo', classification: 'internacional', source: 'JCAB / OurAirports', reviewedAt: '2026-12-08' },
  { officialName: 'Kansai International Airport', popularName: 'Kansai', city: 'Osaka', country: 'Japão', iata: 'KIX', icao: 'RJBB', lat: 34.4273, lon: 135.2440, tz: 'Asia/Tokyo', classification: 'internacional', source: 'JCAB / OurAirports', reviewedAt: '2026-12-08' },
  { officialName: 'Fukuoka Airport', popularName: 'Fukuoka', city: 'Fukuoka', country: 'Japão', iata: 'FUK', icao: 'RJFF', lat: 33.5859, lon: 130.4510, tz: 'Asia/Tokyo', classification: 'internacional', source: 'JCAB / OurAirports', reviewedAt: '2026-12-08' },
  { officialName: 'New Chitose Airport', popularName: 'Sapporo', city: 'Sapporo', country: 'Japão', iata: 'CTS', icao: 'RJCC', lat: 42.7752, lon: 141.6923, tz: 'Asia/Tokyo', classification: 'internacional', source: 'JCAB / OurAirports', reviewedAt: '2026-12-08' },
  { officialName: 'Chubu Centrair International Airport', popularName: 'Nagoia', city: 'Nagoia', country: 'Japão', iata: 'NGO', icao: 'RJGG', lat: 34.8584, lon: 136.8054, tz: 'Asia/Tokyo', classification: 'internacional', source: 'JCAB / OurAirports', reviewedAt: '2026-12-08' },

  // Austrália (5 cidades — múltiplos fusos)
  { officialName: 'Sydney Kingsford Smith Airport', popularName: 'Sydney', city: 'Sydney', country: 'Austrália', iata: 'SYD', icao: 'YSSY', lat: -33.9461, lon: 151.1772, tz: 'Australia/Sydney', classification: 'internacional', source: 'Airservices AU / OurAirports', reviewedAt: '2026-12-08' },
  { officialName: 'Melbourne Airport (Tullamarine)', popularName: 'Melbourne', city: 'Melbourne', country: 'Austrália', iata: 'MEL', icao: 'YMML', lat: -37.6733, lon: 144.8433, tz: 'Australia/Melbourne', classification: 'internacional', source: 'Airservices AU / OurAirports', reviewedAt: '2026-12-08' },
  { officialName: 'Brisbane Airport', popularName: 'Brisbane', city: 'Brisbane', country: 'Austrália', iata: 'BNE', icao: 'YBBN', lat: -27.3842, lon: 153.1175, tz: 'Australia/Brisbane', classification: 'internacional', source: 'Airservices AU / OurAirports', reviewedAt: '2026-12-08' },
  { officialName: 'Perth Airport', popularName: 'Perth', city: 'Perth', country: 'Austrália', iata: 'PER', icao: 'YPPH', lat: -31.9403, lon: 115.9669, tz: 'Australia/Perth', classification: 'internacional', source: 'Airservices AU / OurAirports', reviewedAt: '2026-12-08' },
  { officialName: 'Adelaide Airport', popularName: 'Adelaide', city: 'Adelaide', country: 'Austrália', iata: 'ADL', icao: 'YPAD', lat: -34.9450, lon: 138.5306, tz: 'Australia/Adelaide', classification: 'internacional', source: 'Airservices AU / OurAirports', reviewedAt: '2026-12-08' },

  // Hubs Globais Adicionais (1 por cidade)
  { officialName: 'Aeropuerto Adolfo Suárez Madrid-Barajas', popularName: 'Barajas', city: 'Madri', country: 'Espanha', iata: 'MAD', icao: 'LEMD', lat: 40.4719, lon: -3.5626, tz: 'Europe/Madrid', classification: 'internacional', source: 'AENA / OurAirports', reviewedAt: '2026-12-08' },
  { officialName: 'Aeroporto di Roma-Fiumicino — Leonardo da Vinci', popularName: 'Fiumicino', city: 'Roma', country: 'Itália', iata: 'FCO', icao: 'LIRF', lat: 41.8003, lon: 12.2389, tz: 'Europe/Rome', classification: 'internacional', source: 'ENAC / OurAirports', reviewedAt: '2026-12-08' },
  { officialName: 'Dubai International Airport', popularName: 'Dubai', city: 'Dubai', country: 'Emirados Árabes Unidos', iata: 'DXB', icao: 'OMDB', lat: 25.2528, lon: 55.3644, tz: 'Asia/Dubai', classification: 'internacional', source: 'GCAA / OurAirports', reviewedAt: '2026-12-08' },
  { officialName: 'Singapore Changi Airport', popularName: 'Changi', city: 'Singapura', country: 'Singapura', iata: 'SIN', icao: 'WSSS', lat: 1.3502, lon: 103.9944, tz: 'Asia/Singapore', classification: 'internacional', source: 'CAAS / OurAirports', reviewedAt: '2026-12-08' },
  { officialName: 'Incheon International Airport', popularName: 'Incheon', city: 'Seul', country: 'Coreia do Sul', iata: 'ICN', icao: 'RKSI', lat: 37.4691, lon: 126.4505, tz: 'Asia/Seoul', classification: 'internacional', source: 'MOLIT / OurAirports', reviewedAt: '2026-12-08' },
  { officialName: 'O. R. Tambo International Airport', popularName: 'Joanesburgo', city: 'Joanesburgo', country: 'África do Sul', iata: 'JNB', icao: 'FAOR', lat: -26.1392, lon: 28.2460, tz: 'Africa/Johannesburg', classification: 'internacional', source: 'SACAA / OurAirports', reviewedAt: '2026-12-08' },
  { officialName: 'Aeropuerto Internacional Arturo Merino Benítez', popularName: 'Santiago', city: 'Santiago', country: 'Chile', iata: 'SCL', icao: 'SCEL', lat: -33.3930, lon: -70.7858, tz: 'America/Santiago', classification: 'internacional', source: 'DGAC CL / OurAirports', reviewedAt: '2026-12-08' },
  { officialName: 'Aeropuerto Internacional El Dorado', popularName: 'El Dorado', city: 'Bogotá', country: 'Colômbia', iata: 'BOG', icao: 'SKBO', lat: 4.7016, lon: -74.1469, tz: 'America/Bogota', classification: 'internacional', source: 'Aerocivil / OurAirports', reviewedAt: '2026-12-08' },
  { officialName: 'Aeropuerto Internacional Benito Juárez', popularName: 'Cidade do México', city: 'Cidade do México', country: 'México', iata: 'MEX', icao: 'MMMX', lat: 19.4363, lon: -99.0721, tz: 'America/Mexico_City', classification: 'internacional', source: 'AFAC / OurAirports', reviewedAt: '2026-12-08' }
];
