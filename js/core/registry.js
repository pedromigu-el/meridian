// MERIDIAN 4.0 — Complete Registry of Categories (14 Module Hubs) & 64 Individual Tools

export const CATEGORIES = [
  { id: 'home', name: 'Início', icon: 'home' },
  {
    id: 'electrical',
    name: 'MERIDIAN Elétrica',
    icon: 'bolt',
    featured: true,
    heroTitle: 'Engenharia elétrica, em um só lugar.',
    heroTitleEn: 'Electrical engineering, all in one place.',
    heroTitleEs: 'Ingeniería eléctrica, en un solo lugar.',
    heroDesc: 'Calcule, dimensione, consulte normas e compreenda circuitos, motores e partidas com precisão técnica.',
    heroDescEn: 'Calculate, size conductors, consult tables and understand circuits, motors and starters with technical precision.',
    heroDescEs: 'Calcule, dimensione conductores, consulte tablas y comprenda circuitos, motores y arranques con precisión técnica.'
  },
  {
    id: 'science',
    name: 'MERIDIAN Ciência',
    icon: 'atom',
    heroTitle: 'Cálculo científico sem complicação.',
    heroTitleEn: 'Scientific computing, made effortless.',
    heroTitleEs: 'Cálculo científico sin complicaciones.',
    heroDesc: 'Calculadora científica física, bases numéricas, geometria 2D/3D, resistores, ondas, pressão e energia.',
    heroDescEn: 'Physical scientific calculator, number bases, 2D/3D geometry, resistors, waves, pressure and energy.',
    heroDescEs: 'Calculadora científica física, bases numéricas, geometría 2D/3D, resistencias, ondas, presión y energía.'
  },
  {
    id: 'world',
    name: 'MERIDIAN Mundo',
    icon: 'globe',
    heroTitle: 'Horários, mapas e aeroportos do mundo.',
    heroTitleEn: 'World time, interactive maps and airports.',
    heroTitleEs: 'Horarios, mapas y aeropuertos del mundo.',
    heroDesc: 'Relógio mundial IANA, conversor de fusos, mapa interativo offline e base internacional de aeroportos.',
    heroDescEn: 'IANA world clock, timezone converter, offline interactive map and international airport directory.',
    heroDescEs: 'Reloj mundial IANA, conversor de husos, mapa interactivo offline y directorio internacional de aeropuertos.'
  },
  {
    id: 'colors',
    name: 'MERIDIAN Colors',
    icon: 'palette',
    heroTitle: 'Cores com precisão de estúdio.',
    heroTitleEn: 'Studio-grade color precision.',
    heroTitleEs: 'Colores con precisión de estudio.',
    heroDesc: '590 cores únicas em OKLCH, paletas harmoniosas e inspirações inteligentes, gradientes CSS e extrator.',
    heroDescEn: '590 unique OKLCH colors, harmonious palettes & smart inspirations, CSS gradients and image extractor.',
    heroDescEs: '590 colores únicos en OKLCH, paletas armoniosas e inspiraciones inteligentes, degradados CSS y extractor.'
  },
  {
    id: 'security',
    name: 'MERIDIAN Segurança',
    icon: 'shield',
    heroTitle: 'Senhas criptográficas 100% locais.',
    heroTitleEn: '100% local cryptographic security.',
    heroTitleEs: 'Seguridad criptográfica 100% local.',
    heroDesc: 'Geração CSPRNG com compatibilidade universal, frases-senha e análise de força de 0 a 100.',
    heroDescEn: 'CSPRNG generation with universal keyboard compatibility, passphrases and 0–100 strength analysis.',
    heroDescEs: 'Generación CSPRNG con compatibilidad universal, frases de paso y análisis de fuerza de 0 a 100.'
  },
  {
    id: 'digital',
    name: 'Ferramentas Digitais',
    icon: 'code',
    heroTitle: 'Utilitários digitais rápidos e offline.',
    heroTitleEn: 'Fast, offline digital utilities.',
    heroTitleEs: 'Utilidades digitales rápidas y offline.',
    heroDesc: 'Gere QR Codes locais, valide e formate JSON e compare textos linha a linha sem enviar dados.',
    heroDescEn: 'Generate local QR Codes, validate & format JSON and compare texts line by line with zero uploads.',
    heroDescEs: 'Genere códigos QR locales, valide y formatee JSON y compare textos línea por línea sin subir datos.'
  },
  {
    id: 'food',
    name: 'MERIDIAN Food',
    icon: 'food',
    heroTitle: 'Nutrição clara, baseada em dados.',
    heroTitleEn: 'Clear, data-driven nutrition.',
    heroTitleEs: 'Nutrición clara, basada en datos.',
    heroDesc: 'Explore a biblioteca nutricional, compare alimentos lado a lado e monte refeições completas.',
    heroDescEn: 'Explore the nutrition library, compare foods side by side and build complete meals.',
    heroDescEs: 'Explore la biblioteca nutricional, compare alimentos lado a lado y arme comidas completas.'
  },
  {
    id: 'everyday',
    name: 'Cotidiano',
    icon: 'everyday',
    heroTitle: 'Decisões rápidas para o dia a dia.',
    heroTitleEn: 'Smart tools for everyday decisions.',
    heroTitleEs: 'Herramientas prácticas para cada día.',
    heroDesc: 'Descontos e ofertas, medidas culinárias, viagens, datas exatas e roleta personalizável.',
    heroDescEn: 'Discounts & offers, culinary conversions, trips, exact dates and customizable roulette wheel.',
    heroDescEs: 'Descuentos y ofertas, medidas culinarias, viajes, fechas exactas y ruleta personalizable.'
  },
  {
    id: 'mobility',
    name: 'MERIDIAN Mobilidade',
    icon: 'car',
    heroTitle: 'Mobilidade inteligente e comparável.',
    heroTitleEn: 'Smart, comparable mobility.',
    heroTitleEs: 'Movilidad inteligente y comparable.',
    heroDesc: 'Simule custos de combustão, flex, híbridos, elétricos (EV), motos e caminhões ou compare cenários.',
    heroDescEn: 'Simulate combustion, flex, hybrid, electric (EV), motorcycle and truck trips or compare scenarios.',
    heroDescEs: 'Simule viajes a combustión, flex, híbridos, eléctricos (EV), motos y camiones o compare escenarios.'
  },
  {
    id: 'general',
    name: 'Calculadoras Gerais',
    icon: 'calc',
    heroTitle: 'Matemática essencial, sem ruído.',
    heroTitleEn: 'Essential math, zero clutter.',
    heroTitleEs: 'Matemática esencial, sin ruido.',
    heroDesc: 'Calculadora padrão, porcentagem, juros compostos e regra de três simples em páginas dedicadas.',
    heroDescEn: 'Standard calculator, percentage, compound interest and rule of three on dedicated pages.',
    heroDescEs: 'Calculadora estándar, porcentaje, interés compuesto y regla de tres en páginas dedicadas.'
  },
  {
    id: 'converters',
    name: 'Conversores',
    icon: 'swap',
    heroTitle: 'Conversões instantâneas de unidades.',
    heroTitleEn: 'Instant unit conversions.',
    heroTitleEs: 'Conversiones instantáneas de unidades.',
    heroDesc: 'Comprimento, massa, área, volume, temperatura, armazenamento digital, tempo e velocidade.',
    heroDescEn: 'Length, mass, area, volume, temperature, digital storage, time and speed.',
    heroDescEs: 'Longitud, masa, área, volumen, temperatura, almacenamiento digital, tiempo y velocidad.'
  },
  {
    id: 'text',
    name: 'Ferramentas de Texto',
    icon: 'text',
    heroTitle: 'Analise e transforme textos em segundos.',
    heroTitleEn: 'Analyze and transform text in seconds.',
    heroTitleEs: 'Analice y transforme textos en segundos.',
    heroDesc: 'Contador de palavras, limpeza de espaços e linhas vazias, capitalização e gerador rápido de senhas.',
    heroDescEn: 'Word counter, whitespace and empty-line cleanup, capitalization and quick password generator.',
    heroDescEs: 'Contador de palabras, limpieza de espacios y líneas vacías, capitalización y generador rápido de contraseñas.'
  },
  {
    id: 'productivity',
    name: 'Produtividade',
    icon: 'clock',
    heroTitle: 'Domine prazos, tempos e contagens.',
    heroTitleEn: 'Master deadlines, timers and countdowns.',
    heroTitleEs: 'Domine plazos, cronómetros y cuentas regresivas.',
    heroDesc: 'Idade exata, diferença entre datas, soma/subtração de dias, cronômetro, temporizador e eventos.',
    heroDescEn: 'Exact age, date difference, add/subtract days, stopwatch, timer and event countdowns.',
    heroDescEs: 'Edad exacta, diferencia entre fechas, sumar/restar días, cronómetro, temporizador y eventos.'
  },
  {
    id: 'image',
    name: 'Ferramentas de Imagem',
    icon: 'image',
    heroTitle: 'Processamento de imagem 100% local.',
    heroTitleEn: '100% local image processing.',
    heroTitleEs: 'Procesamiento de imágenes 100% local.',
    heroDesc: 'Redimensione, comprima, converta para JPG/PNG/WebP/PDF via Canvas e converta cores HEX ↔ RGB.',
    heroDescEn: 'Resize, compress, convert to JPG/PNG/WebP/PDF via Canvas and convert HEX ↔ RGB colors.',
    heroDescEs: 'Redimensione, comprima, convierta a JPG/PNG/WebP/PDF vía Canvas y convierta colores HEX ↔ RGB.'
  },
  { id: 'favorites', name: 'Favoritos', icon: 'star' }
];

export const TOOLS = [
  // ======================== ELECTRICAL (11) ========================
  {
    id: 'elec-ohm', category: 'electrical', route: 'electrical/ohm', illustration: 'ohm',
    group: 'calc', groupLabel: 'Calculadoras Elétricas', groupLabelEn: 'Electrical Calculators', groupLabelEs: 'Calculadoras Eléctricas',
    name: 'Lei de Ohm (V, I, R)', nameEn: "Ohm's Law (V, I, R)", nameEs: 'Ley de Ohm (V, I, R)',
    desc: 'Calcule tensão, corrente, resistência e potência instantaneamente.',
    descEn: 'Calculate voltage, current, resistance and power instantly.',
    descEs: 'Calcule tensión, corriente, resistencia y potencia al instante.',
    keywords: ['ohm', 'tensao', 'corrente', 'resistencia', 'volts', 'amperes', 'voltage', 'current']
  },
  {
    id: 'elec-power', category: 'electrical', route: 'electrical/power', illustration: 'power',
    group: 'calc', groupLabel: 'Calculadoras Elétricas', groupLabelEn: 'Electrical Calculators', groupLabelEs: 'Calculadoras Eléctricas',
    name: 'Potência Elétrica (Monofásica / Trifásica)', nameEn: 'Electrical Power (1Φ / 3Φ)', nameEs: 'Potencia Eléctrica (1Φ / 3Φ)',
    desc: 'Potência ativa (W), aparente (VA), reativa (var) e fator de potência.',
    descEn: 'Active (W), apparent (VA), reactive (var) power and power factor.',
    descEs: 'Potencia activa (W), aparente (VA), reactiva (var) y factor de potencia.',
    keywords: ['potencia', 'trifasico', 'monofasico', 'fator', 'kw', 'kva', 'power']
  },
  {
    id: 'elec-energy', category: 'electrical', route: 'electrical/energy', illustration: 'energy',
    group: 'calc', groupLabel: 'Calculadoras Elétricas', groupLabelEn: 'Electrical Calculators', groupLabelEs: 'Calculadoras Eléctricas',
    name: 'Consumo e Custo de Energia (kWh)', nameEn: 'Energy Consumption & Cost (kWh)', nameEs: 'Consumo y Costo de Energía (kWh)',
    desc: 'Estime o consumo diário, mensal e o custo na conta de energia.',
    descEn: 'Estimate daily and monthly energy consumption and electricity cost.',
    descEs: 'Estime el consumo diario, mensual y el costo en la factura eléctrica.',
    keywords: ['consumo', 'energia', 'kwh', 'tarifa', 'conta', 'luz', 'energy']
  },
  {
    id: 'elec-vdrop', category: 'electrical', route: 'electrical/vdrop', illustration: 'vdrop',
    group: 'calc', groupLabel: 'Calculadoras Elétricas', groupLabelEn: 'Electrical Calculators', groupLabelEs: 'Calculadoras Eléctricas',
    name: 'Queda de Tensão (ΔV%)', nameEn: 'Voltage Drop (ΔV%)', nameEs: 'Caída de Tensión (ΔV%)',
    desc: 'Verifique a queda de tensão percentual em condutores de cobre ou alumínio.',
    descEn: 'Check percentage voltage drop in copper or aluminum conductors.',
    descEs: 'Verifique la caída de tensión porcentual en conductores de cobre o aluminio.',
    keywords: ['queda', 'tensao', 'cabo', 'comprimento', 'cobre', 'aluminio', 'voltage drop']
  },
  {
    id: 'elec-sizing', category: 'electrical', route: 'electrical/sizing', illustration: 'sizing',
    group: 'sizing', groupLabel: 'Dimensionamento & Tabelas', groupLabelEn: 'Sizing & Tables', groupLabelEs: 'Dimensionamiento y Tablas',
    name: 'Dimensionamento de Condutores (NBR 5410)', nameEn: 'Conductor Sizing (NBR 5410)', nameEs: 'Dimensionamiento de Conductores (NBR 5410)',
    desc: 'Cálculo preliminar de seção nominal por capacidade de condução e queda de tensão.',
    descEn: 'Preliminary conductor sizing by ampacity and voltage drop criteria.',
    descEs: 'Cálculo preliminar de sección nominal por capacidad de corriente y caída de tensión.',
    keywords: ['dimensionamento', 'cabo', 'fio', 'bitola', 'nbr5410', 'disjuntor', 'sizing']
  },
  {
    id: 'elec-tables', category: 'electrical', route: 'electrical/tables', illustration: 'tables',
    group: 'sizing', groupLabel: 'Dimensionamento & Tabelas', groupLabelEn: 'Sizing & Tables', groupLabelEs: 'Dimensionamiento y Tablas',
    name: 'Tabelas Técnicas Elétricas', nameEn: 'Electrical Reference Tables', nameEs: 'Tablas Técnicas Eléctricas',
    desc: 'Tabelas filtráveis de ampacidade, fatores de correção, disjuntores e normas.',
    descEn: 'Filterable tables of ampacity, correction factors, breakers and standards.',
    descEs: 'Tablas filtrables de ampacidad, factores de corrección, interruptores y normas.',
    keywords: ['tabela', 'nbr', 'ampacidade', 'corrente', 'disjuntor', 'condutor', 'tables']
  },
  {
    id: 'elec-motors', category: 'electrical', route: 'electrical/motors', illustration: 'motors',
    group: 'motors', groupLabel: 'Motores & Partidas', groupLabelEn: 'Motors & Starters', groupLabelEs: 'Motores y Arranques',
    name: 'Motores Elétricos (cv/HP/kW, RPM, In)', nameEn: 'Electric Motors (HP/kW, RPM, In)', nameEs: 'Motores Eléctricos (CV/HP/kW, RPM, In)',
    desc: 'Conversão de potência, velocidade síncrona, escorregamento e corrente nominal.',
    descEn: 'Power conversion, synchronous speed, slip and rated motor current.',
    descEs: 'Conversión de potencia, velocidad síncrona, deslizamiento y corriente nominal.',
    keywords: ['motor', 'cv', 'hp', 'rpm', 'polos', 'corrente', 'nominal']
  },
  {
    id: 'elec-closures', category: 'electrical', route: 'electrical/closures', illustration: 'closures',
    group: 'motors', groupLabel: 'Motores & Partidas', groupLabelEn: 'Motors & Starters', groupLabelEs: 'Motores y Arranques',
    name: 'Fechamentos de Motores (6, 9, 12 Pontas & Dahlander)', nameEn: 'Motor Closures (6, 9, 12 Leads & Dahlander)', nameEs: 'Conexiones de Motores (6, 9, 12 Puntas y Dahlander)',
    desc: 'Diagramas SVG profissionais de ligações estrela, triângulo, série, paralelo e Dahlander.',
    descEn: 'Professional SVG diagrams for star, delta, series, parallel and Dahlander windings.',
    descEs: 'Diagramas SVG profesionales de conexiones estrella, triángulo, serie, paralelo y Dahlander.',
    keywords: ['fechamento', 'motor', 'estrela', 'triangulo', 'dahlander', '6 pontas', '12 pontas']
  },
  {
    id: 'elec-starters', category: 'electrical', route: 'electrical/starters', illustration: 'starters',
    group: 'motors', groupLabel: 'Motores & Partidas', groupLabelEn: 'Motors & Starters', groupLabelEs: 'Motores y Arranques',
    name: 'Partidas de Motores (DOL, Y-Δ, Soft-Starter, VFD)', nameEn: 'Motor Starters (DOL, Y-Δ, Soft-Starter, VFD)', nameEs: 'Arranques de Motores (DOL, Y-Δ, Soft-Starter, VFD)',
    desc: 'Diagramas de potência e comando para partida direta, reversão, Y-Δ, compensadora, soft-starter e VFD.',
    descEn: 'Power and control diagrams for DOL, reversing, star-delta, autotransformer, soft-starter and VFD.',
    descEs: 'Diagramas de potencia y mando para arranque directo, inversión, Y-Δ, compensador, soft-starter y VFD.',
    keywords: ['partida', 'motor', 'direta', 'reversao', 'estrela', 'triangulo', 'soft-starter', 'inversor', 'vfd']
  },
  {
    id: 'elec-electronics', category: 'electrical', route: 'electrical/electronics', illustration: 'electronics',
    group: 'extra', groupLabel: 'Eletrônica & Referências', groupLabelEn: 'Electronics & References', groupLabelEs: 'Electrónica y Referencias',
    name: 'Eletrônica Básica (Resistores, Capacitores, Divisor)', nameEn: 'Basic Electronics (Resistors, Capacitors, Divider)', nameEs: 'Electrónica Básica (Resistencias, Condensadores, Divisor)',
    desc: 'Associação série/paralelo de resistores e capacitores e divisor de tensão.',
    descEn: 'Series/parallel resistors and capacitors plus voltage divider calculator.',
    descEs: 'Asociación serie/paralelo de resistencias y condensadores y divisor de tensión.',
    keywords: ['resistor', 'capacitor', 'divisor', 'eletronica', 'serie', 'paralelo']
  },
  {
    id: 'elec-formulas', category: 'electrical', route: 'electrical/formulas', illustration: 'formulas',
    group: 'extra', groupLabel: 'Eletrônica & Referências', groupLabelEn: 'Electronics & References', groupLabelEs: 'Electrónica y Referencias',
    name: 'Fórmulas e Referências Elétricas', nameEn: 'Electrical Formulas & References', nameEs: 'Fórmulas y Referencias Eléctricas',
    desc: 'Resumo rápido das principais equações de circuitos CC, CA monofásico e trifásico.',
    descEn: 'Quick reference of core DC, single-phase and three-phase AC circuit equations.',
    descEs: 'Resumen rápido de las principales ecuaciones de circuitos CC, CA monofásica y trifásica.',
    keywords: ['formulas', 'referencia', 'equacoes', 'eletrica']
  },

  // ======================== SCIENCE (7) ========================
  {
    id: 'sci-calc', category: 'science', route: 'science/scientific', illustration: 'scientific',
    group: 'compute', groupLabel: 'Cálculo & Geometria', groupLabelEn: 'Computation & Geometry', groupLabelEs: 'Cálculo y Geometría',
    name: 'Calculadora Científica', nameEn: 'Scientific Calculator', nameEs: 'Calculadora Científica',
    desc: 'Interface física com SHIFT, DEG/RAD, trigonometria, logaritmos, fatorial e memória.',
    descEn: 'Physical layout with SHIFT, DEG/RAD, trigonometry, logarithms, factorial and memory.',
    descEs: 'Interfaz física con SHIFT, DEG/RAD, trigonometría, logaritmos, factorial y memoria.',
    keywords: ['cientifica', 'seno', 'cosseno', 'log', 'raiz', 'potencia', 'scientific']
  },
  {
    id: 'sci-bases', category: 'science', route: 'science/bases', illustration: 'bases',
    group: 'compute', groupLabel: 'Cálculo & Geometria', groupLabelEn: 'Computation & Geometry', groupLabelEs: 'Cálculo y Geometría',
    name: 'Bases Numéricas (BIN / OCT / DEC / HEX)', nameEn: 'Number Bases (BIN / OCT / DEC / HEX)', nameEs: 'Bases Numéricas (BIN / OCT / DEC / HEX)',
    desc: 'Converta instantaneamente entre binário, octal, decimal e hexadecimal.',
    descEn: 'Convert instantly between binary, octal, decimal and hexadecimal.',
    descEs: 'Convierta al instante entre binario, octal, decimal y hexadecimal.',
    keywords: ['binario', 'hexadecimal', 'octal', 'decimal', 'base', 'binary']
  },
  {
    id: 'sci-geo', category: 'science', route: 'science/geometry', illustration: 'geometry',
    group: 'compute', groupLabel: 'Cálculo & Geometria', groupLabelEn: 'Computation & Geometry', groupLabelEs: 'Cálculo y Geometría',
    name: 'Geometria 2D e 3D', nameEn: '2D & 3D Geometry', nameEs: 'Geometría 2D y 3D',
    desc: 'Área, perímetro, volume e área superficial de figuras e sólidos.',
    descEn: 'Area, perimeter, volume and surface area of 2D shapes and 3D solids.',
    descEs: 'Área, perímetro, volumen y área superficial de figuras y sólidos.',
    keywords: ['geometria', 'area', 'volume', 'circulo', 'esfera', 'cilindro', 'geometry']
  },
  {
    id: 'sci-resistor', category: 'science', route: 'science/resistor', illustration: 'resistor',
    group: 'physics', groupLabel: 'Física & Grandezas', groupLabelEn: 'Physics & Quantities', groupLabelEs: 'Física y Magnitudes',
    name: 'Código de Cores de Resistores', nameEn: 'Resistor Color Code', nameEs: 'Código de Colores de Resistencias',
    desc: 'Decodificador visual de resistores de 4 e 5 faixas com tolerância.',
    descEn: 'Visual 4-band and 5-band resistor decoder with tolerance.',
    descEs: 'Decodificador visual de resistencias de 4 y 5 bandas con tolerancia.',
    keywords: ['resistor', 'cores', 'faixas', 'ohm', 'tolerancia']
  },
  {
    id: 'sci-waves', category: 'science', route: 'science/waves', illustration: 'waves',
    group: 'physics', groupLabel: 'Física & Grandezas', groupLabelEn: 'Physics & Quantities', groupLabelEs: 'Física y Magnitudes',
    name: 'Frequência, Período e Comprimento de Onda', nameEn: 'Frequency, Period & Wavelength', nameEs: 'Frecuencia, Período y Longitud de Onda',
    desc: 'Calcule f, T e λ com velocidade da luz ou do som.',
    descEn: 'Calculate f, T and λ using speed of light or speed of sound.',
    descEs: 'Calcule f, T y λ con velocidad de la luz o del sonido.',
    keywords: ['onda', 'frequencia', 'periodo', 'lambda', 'hz', 'wave']
  },
  {
    id: 'sci-pressure', category: 'science', route: 'science/pressure', illustration: 'pressure',
    group: 'physics', groupLabel: 'Física & Grandezas', groupLabelEn: 'Physics & Quantities', groupLabelEs: 'Física y Magnitudes',
    name: 'Conversor de Pressão', nameEn: 'Pressure Converter', nameEs: 'Conversor de Presión',
    desc: 'Converta entre Pa, kPa, bar, psi, atm e mmHg.',
    descEn: 'Convert between Pa, kPa, bar, psi, atm and mmHg.',
    descEs: 'Convierta entre Pa, kPa, bar, psi, atm y mmHg.',
    keywords: ['pressao', 'bar', 'psi', 'atm', 'pascal', 'pressure']
  },
  {
    id: 'sci-energy', category: 'science', route: 'science/energy', illustration: 'scienergy',
    group: 'physics', groupLabel: 'Física & Grandezas', groupLabelEn: 'Physics & Quantities', groupLabelEs: 'Física y Magnitudes',
    name: 'Conversor de Energia', nameEn: 'Energy Converter', nameEs: 'Conversor de Energía',
    desc: 'Converta entre Joules, kJ, Wh, kWh, kcal e BTU.',
    descEn: 'Convert between Joules, kJ, Wh, kWh, kcal and BTU.',
    descEs: 'Convierta entre Joules, kJ, Wh, kWh, kcal y BTU.',
    keywords: ['energia', 'joule', 'kwh', 'btu', 'caloria', 'energy']
  },

  // ======================== WORLD (5) ========================
  {
    id: 'world-clock', category: 'world', route: 'world/clock', illustration: 'clock',
    group: 'time', groupLabel: 'Horários & Fusos', groupLabelEn: 'Time & Timezones', groupLabelEs: 'Horarios y Husos',
    name: 'Relógio Mundial (IANA)', nameEn: 'World Clock (IANA)', nameEs: 'Reloj Mundial (IANA)',
    desc: 'Horários oficiais em tempo real organizados por continente, país e fuso horário.',
    descEn: 'Real-time official clocks organized by continent, country and timezone.',
    descEs: 'Horarios oficiales en tiempo real organizados por continente, país y huso horario.',
    keywords: ['relogio', 'mundial', 'fuso', 'horario', 'utc', 'iana', 'clock']
  },
  {
    id: 'world-conv', category: 'world', route: 'world/converter', illustration: 'tzconverter',
    group: 'time', groupLabel: 'Horários & Fusos', groupLabelEn: 'Time & Timezones', groupLabelEs: 'Horarios y Husos',
    name: 'Conversor de Fusos Horários', nameEn: 'Timezone Converter', nameEs: 'Conversor de Husos Horarios',
    desc: 'Compare horários entre múltiplas cidades com detecção de mudança de dia.',
    descEn: 'Compare times across multiple cities with day-shift detection.',
    descEs: 'Compare horarios entre múltiples ciudades con detección de cambio de día.',
    keywords: ['fuso', 'conversor', 'reuniao', 'horario', 'timezone']
  },
  {
    id: 'world-1224', category: 'world', route: 'world/format1224', illustration: 'format1224',
    group: 'time', groupLabel: 'Horários & Fusos', groupLabelEn: 'Time & Timezones', groupLabelEs: 'Horarios y Husos',
    name: 'Conversor de Horário 12h / 24h', nameEn: '12h / 24h Time Converter', nameEs: 'Conversor de Horario 12h / 24h',
    desc: 'Converta rapidamente entre formato AM/PM e formato 24 horas.',
    descEn: 'Convert quickly between AM/PM and 24-hour clock format.',
    descEs: 'Convierta rápidamente entre formato AM/PM y formato de 24 horas.',
    keywords: ['12h', '24h', 'am', 'pm', 'formato', 'hora']
  },
  {
    id: 'world-map', category: 'world', route: 'world/map', illustration: 'map',
    group: 'geo', groupLabel: 'Cartografia & Aviação', groupLabelEn: 'Maps & Aviation', groupLabelEs: 'Mapas y Aviación',
    name: 'Mapa Interativo Mundial', nameEn: 'Interactive World Map', nameEs: 'Mapa Interactivo Mundial',
    desc: 'Mapa vetorial offline de 177 países, capitais, aeroportos e horários locais.',
    descEn: 'Offline vector map of 177 countries, capitals, airports and local times.',
    descEs: 'Mapa vectorial offline de 177 países, capitales, aeropuertos y horarios locales.',
    keywords: ['mapa', 'paises', 'capitais', 'mundo', 'map']
  },
  {
    id: 'world-airports', category: 'world', route: 'world/airports', illustration: 'airports',
    group: 'geo', groupLabel: 'Cartografia & Aviação', groupLabelEn: 'Maps & Aviation', groupLabelEs: 'Mapas y Aviación',
    name: 'Aeroportos Internacionais (IATA/ICAO)', nameEn: 'International Airports (IATA/ICAO)', nameEs: 'Aeropuertos Internacionales (IATA/ICAO)',
    desc: 'Pesquise aeroportos por código IATA/ICAO, cidade, país e consulte o horário local.',
    descEn: 'Search airports by IATA/ICAO code, city or country and view local time.',
    descEs: 'Busque aeropuertos por código IATA/ICAO, ciudad o país y consulte la hora local.',
    keywords: ['aeroporto', 'iata', 'icao', 'gru', 'jfk', 'airport']
  },

  // ======================== COLORS (4) ========================
  {
    id: 'col-library', category: 'colors', route: 'colors/library', illustration: 'library',
    name: 'Biblioteca de Cores (500 + 90 Pastel)', nameEn: 'Color Library (500 + 90 Pastel)', nameEs: 'Biblioteca de Colores (500 + 90 Pastel)',
    desc: '590 cores únicas em OKLCH organizadas em 50 famílias A–Z com contraste WCAG.',
    descEn: '590 unique OKLCH colors organized into 50 A–Z families with WCAG contrast.',
    descEs: '590 colores únicos en OKLCH organizados en 50 familias A–Z con contraste WCAG.',
    keywords: ['cores', 'biblioteca', 'hex', 'oklch', 'pastel', 'wcag', 'colors']
  },
  {
    id: 'col-harmonies', category: 'colors', route: 'colors/harmonies', illustration: 'harmonies',
    name: 'Paletas Harmoniosas & ✦ IA', nameEn: 'Harmonious Palettes & ✦ AI', nameEs: 'Paletas Armoniosas y ✦ IA',
    desc: 'Combinações técnicas, inspirações inteligentes e combinações de moda determinísticas.',
    descEn: 'Technical harmonies, smart inspirations and deterministic fashion combinations.',
    descEs: 'Armonías técnicas, inspiraciones inteligentes y combinaciones de moda deterministas.',
    keywords: ['paleta', 'harmonia', 'moda', 'ia', 'complementar', 'triadica', 'palette']
  },
  {
    id: 'col-gradients', category: 'colors', route: 'colors/gradients', illustration: 'gradients',
    name: 'Gerador de Gradientes CSS', nameEn: 'CSS Gradient Generator', nameEs: 'Generador de Degradados CSS',
    desc: 'Crie gradientes lineares e radiais com código CSS pronto para copiar.',
    descEn: 'Create linear and radial gradients with copy-ready CSS code.',
    descEs: 'Cree degradados lineales y radiales con código CSS listo para copiar.',
    keywords: ['gradiente', 'css', 'linear', 'radial', 'gradient']
  },
  {
    id: 'col-extractor', category: 'colors', route: 'colors/extractor', illustration: 'extractor',
    name: 'Extrator de Paleta de Imagens', nameEn: 'Image Palette Extractor', nameEs: 'Extractor de Paleta de Imágenes',
    desc: 'Extraia automaticamente as cores dominantes de qualquer imagem localmente.',
    descEn: 'Automatically extract dominant colors from any image locally.',
    descEs: 'Extraiga automáticamente los colores dominantes de cualquier imagen localmente.',
    keywords: ['extrator', 'imagem', 'paleta', 'cores', 'extractor']
  },

  // ======================== SECURITY (3) ========================
  {
    id: 'sec-pwd', category: 'security', route: 'security/passwords', illustration: 'passwords',
    name: 'Gerador Avançado de Senhas 2.0', nameEn: 'Advanced Password Generator 2.0', nameEs: 'Generador Avanzado de Contraseñas 2.0',
    desc: 'CSPRNG com perfil de compatibilidade universal, lote, exclusão de ambíguos e entropia.',
    descEn: 'CSPRNG with universal keyboard profile, batch mode, ambiguous exclusion and entropy.',
    descEs: 'CSPRNG con perfil de compatibilidad universal, lote, exclusión de ambiguos y entropía.',
    keywords: ['senha', 'password', 'csprng', 'seguranca', 'gerador']
  },
  {
    id: 'sec-phrase', category: 'security', route: 'security/passphrases', illustration: 'passphrases',
    name: 'Gerador de Frases-Senha (Passphrase)', nameEn: 'Passphrase Generator', nameEs: 'Generador de Frases de Paso',
    desc: 'Crie frases-senha memorizáveis e seguras com lista de palavras 100% local.',
    descEn: 'Create memorable, secure passphrases using a 100% local word list.',
    descEs: 'Cree frases de paso memorables y seguras con una lista de palabras 100% local.',
    keywords: ['passphrase', 'frase', 'senha', 'palavras', 'seguranca']
  },
  {
    id: 'sec-analyzer', category: 'security', route: 'security/analyzer', illustration: 'analyzer',
    name: 'Analisador de Força de Senhas (0–100)', nameEn: 'Password Strength Analyzer (0–100)', nameEs: 'Analizador de Fuerza de Contraseñas (0–100)',
    desc: 'Pontuação determinística de 0 a 100, entropia, detecção de padrões e recomendações.',
    descEn: 'Deterministic 0–100 score, entropy, pattern detection and improvement tips.',
    descEs: 'Puntuación determinista de 0 a 100, entropía, detección de patrones y recomendaciones.',
    keywords: ['analisador', 'forca', 'nota', 'entropia', 'senha', 'analyzer']
  },

  // ======================== DIGITAL (3) ========================
  {
    id: 'dig-qr', category: 'digital', route: 'digital/qrcode', illustration: 'qrcode',
    name: 'Gerador de QR Code Local', nameEn: 'Local QR Code Generator', nameEs: 'Generador de Código QR Local',
    desc: 'Crie QR Codes para texto, URL ou Wi-Fi com download em PNG/SVG offline.',
    descEn: 'Create QR Codes for text, URL or Wi-Fi with offline PNG/SVG download.',
    descEs: 'Cree códigos QR para texto, URL o Wi-Fi con descarga PNG/SVG offline.',
    keywords: ['qr', 'qrcode', 'wifi', 'url', 'svg', 'png']
  },
  {
    id: 'dig-json', category: 'digital', route: 'digital/json', illustration: 'json',
    name: 'Formatador e Validador JSON', nameEn: 'JSON Formatter & Validator', nameEs: 'Formateador y Validador JSON',
    desc: 'Formate, minifique e valide estruturas JSON com destaque de erros.',
    descEn: 'Format, minify and validate JSON structures with error reporting.',
    descEs: 'Formatee, minifique y valide estructuras JSON con reporte de errores.',
    keywords: ['json', 'formatar', 'validar', 'minificar']
  },
  {
    id: 'dig-diff', category: 'digital', route: 'digital/diff', illustration: 'diff',
    name: 'Comparador de Textos (Diff)', nameEn: 'Text Diff Comparator', nameEs: 'Comparador de Textos (Diff)',
    desc: 'Compare duas versões de texto e visualize adições e remoções linha a linha.',
    descEn: 'Compare two text versions and highlight line-by-line additions and removals.',
    descEs: 'Compare dos versiones de texto y resalte adiciones y eliminaciones línea por línea.',
    keywords: ['diff', 'comparar', 'texto', 'diferenca']
  },

  // ======================== FOOD (3) ========================
  {
    id: 'food-library', category: 'food', route: 'food/library', illustration: 'food',
    name: 'Biblioteca Nutricional', nameEn: 'Nutrition Library', nameEs: 'Biblioteca Nutricional',
    desc: 'Consulte calorias, proteínas, carboidratos, gorduras e micronutrientes por porção.',
    descEn: 'Look up calories, protein, carbs, fats and micronutrients per serving.',
    descEs: 'Consulte calorías, proteínas, carbohidratos, grasas y micronutrientes por porción.',
    keywords: ['alimentos', 'calorias', 'proteina', 'nutricao', 'food']
  },
  {
    id: 'food-compare', category: 'food', route: 'food/comparator', illustration: 'foodcompare',
    name: 'Comparador de Alimentos', nameEn: 'Food Comparator', nameEs: 'Comparador de Alimentos',
    desc: 'Compare até 3 alimentos lado a lado com gráficos de distribuição calórica.',
    descEn: 'Compare up to 3 foods side by side with caloric split charts.',
    descEs: 'Compare hasta 3 alimentos lado a lado con gráficos de distribución calórica.',
    keywords: ['comparar', 'alimentos', 'dieta', 'macros']
  },
  {
    id: 'food-meal', category: 'food', route: 'food/meal', illustration: 'meal',
    name: 'Montador de Refeições', nameEn: 'Meal Builder', nameEs: 'Armador de Comidas',
    desc: 'Monte refeições completas, calcule totais nutricionais e exporte em CSV.',
    descEn: 'Build complete meals, calculate nutritional totals and export to CSV.',
    descEs: 'Arme comidas completas, calcule totales nutricionales y exporte en CSV.',
    keywords: ['refeicao', 'dieta', 'calorias', 'csv', 'meal']
  },

  // ======================== EVERYDAY (5) ========================
  {
    id: 'ev-discounts', category: 'everyday', route: 'everyday/discounts', illustration: 'discounts',
    group: 'daily', groupLabel: 'Compras, Culinária & Viagens', groupLabelEn: 'Shopping, Culinary & Trips', groupLabelEs: 'Compras, Cocina y Viajes',
    name: 'Descontos, Acréscimos & Ofertas', nameEn: 'Discounts, Markups & Offers', nameEs: 'Descuentos, Recargos y Ofertas',
    desc: 'Calcule descontos sucessivos, preço final e compare qual oferta compensa mais.',
    descEn: 'Calculate successive discounts, final price and compare which offer is better.',
    descEs: 'Calcule descuentos sucesivos, precio final y compare qué oferta conviene más.',
    keywords: ['desconto', 'oferta', 'promocao', 'preco', 'discount']
  },
  {
    id: 'ev-culinary', category: 'everyday', route: 'everyday/culinary', illustration: 'culinary',
    group: 'daily', groupLabel: 'Compras, Culinária & Viagens', groupLabelEn: 'Shopping, Culinary & Trips', groupLabelEs: 'Compras, Cocina y Viajes',
    name: 'Conversor Culinário & Receitas', nameEn: 'Culinary Converter & Recipes', nameEs: 'Conversor Culinario y Recetas',
    desc: 'Converta xícaras, colheres e gramas por ingrediente, temperatura de forno e porções.',
    descEn: 'Convert cups, spoons and grams by ingredient, oven temperature and recipe scale.',
    descEs: 'Convierta tazas, cucharas y gramos por ingrediente, temperatura de horno y porciones.',
    keywords: ['culinaria', 'receita', 'xicara', 'colher', 'forno', 'cooking']
  },
  {
    id: 'ev-travel', category: 'everyday', route: 'everyday/travel', illustration: 'travel',
    group: 'daily', groupLabel: 'Compras, Culinária & Viagens', groupLabelEn: 'Shopping, Culinary & Trips', groupLabelEs: 'Compras, Cocina y Viajes',
    name: 'Calculadora de Viagens', nameEn: 'Trip Cost Calculator', nameEs: 'Calculadora de Viajes',
    desc: 'Estime combustível, pedágios e rateio por passageiro em viagens rodoviárias.',
    descEn: 'Estimate fuel, tolls and per-passenger split for road trips.',
    descEs: 'Estime combustible, peajes y división por pasajero en viajes por carretera.',
    keywords: ['viagem', 'combustivel', 'pedagio', 'rateio', 'travel']
  },
  {
    id: 'ev-dates', category: 'everyday', route: 'everyday/dates', illustration: 'calendar',
    group: 'utilities', groupLabel: 'Datas & Sorteios', groupLabelEn: 'Dates & Draws', groupLabelEs: 'Fechas y Sorteos',
    name: 'Datas, Idade & Ano Bissexto', nameEn: 'Dates, Age & Leap Year', nameEs: 'Fechas, Edad y Año Bisiesto',
    desc: 'Idade exata, diferença completa entre datas e verificação de ano bissexto.',
    descEn: 'Exact age, complete date difference and leap year verification.',
    descEs: 'Edad exacta, diferencia completa entre fechas y verificación de año bisiesto.',
    keywords: ['data', 'idade', 'bissexto', 'calendario', 'dates']
  },
  {
    id: 'ev-roulette', category: 'everyday', route: 'everyday/roulette', illustration: 'roulette',
    group: 'utilities', groupLabel: 'Datas & Sorteios', groupLabelEn: 'Dates & Draws', groupLabelEs: 'Fechas y Sorteos',
    name: 'Roleta & Sorteio Personalizável', nameEn: 'Customizable Roulette & Draw', nameEs: 'Ruleta y Sorteo Personalizable',
    desc: 'Roleta animada em Canvas, sorteio de números, formação de equipes e presets salvos.',
    descEn: 'Animated Canvas roulette, number draw, team builder and saved presets.',
    descEs: 'Ruleta animada en Canvas, sorteo de números, formación de equipos y ajustes guardados.',
    keywords: ['roleta', 'sorteio', 'equipes', 'numeros', 'roulette']
  },

  // ======================== MOBILITY (2) ========================
  {
    id: 'mob-calc', category: 'mobility', route: 'mobility/calculator', illustration: 'mobility',
    name: 'Calculadora de Viagem (EV, Flex, Híbrido, Moto, Caminhão)', nameEn: 'Trip Calculator (EV, Flex, Hybrid, Moto, Truck)', nameEs: 'Calculadora de Viaje (EV, Flex, Híbrido, Moto, Camión)',
    desc: 'Cálculo adaptativo de consumo, autonomia e custo por km para cada tipo de veículo.',
    descEn: 'Adaptive consumption, range and cost-per-km calculator for every vehicle type.',
    descEs: 'Cálculo adaptativo de consumo, autonomía y costo por km para cada tipo de vehículo.',
    keywords: ['mobilidade', 'eletrico', 'ev', 'flex', 'etanol', 'gasolina', 'caminhao', 'moto']
  },
  {
    id: 'mob-compare', category: 'mobility', route: 'mobility/comparator', illustration: 'mobcompare',
    name: 'Comparador de Cenários (A × B)', nameEn: 'Scenario Comparator (A vs B)', nameEs: 'Comparador de Escenarios (A × B)',
    desc: 'Compare o custo real entre veículo a combustão e 100% elétrico na mesma rota.',
    descEn: 'Compare real trip costs between combustion and 100% electric vehicles on the same route.',
    descEs: 'Compare el costo real entre vehículo a combustión y 100% eléctrico en la misma ruta.',
    keywords: ['comparador', 'gasolina', 'eletrico', 'economia', 'mobility']
  },

  // ======================== GENERAL (4) ========================
  {
    id: 'gen-calc', category: 'general', route: 'general/standard', illustration: 'calc',
    name: 'Calculadora Padrão', nameEn: 'Standard Calculator', nameEs: 'Calculadora Estándar',
    desc: 'Expressões aritméticas com parênteses e parser matemático seguro.',
    descEn: 'Arithmetic expressions with parentheses and safe mathematical parser.',
    descEs: 'Expresiones aritméticas con paréntesis y analizador matemático seguro.',
    keywords: ['calculadora', 'padrao', 'soma', 'multiplicacao', 'calculator']
  },
  {
    id: 'gen-pct', category: 'general', route: 'general/percentage', illustration: 'percentage',
    name: 'Calculadora de Porcentagem', nameEn: 'Percentage Calculator', nameEs: 'Calculadora de Porcentaje',
    desc: 'A% de B, variação percentual, acréscimos e descontos instantâneos.',
    descEn: 'A% of B, percentage change, markups and instant discounts.',
    descEs: 'A% de B, variación porcentual, recargos y descuentos instantáneos.',
    keywords: ['porcentagem', 'percentual', 'desconto', 'variacao', 'percentage']
  },
  {
    id: 'gen-compound', category: 'general', route: 'general/compound', illustration: 'compound',
    name: 'Juros Compostos', nameEn: 'Compound Interest', nameEs: 'Interés Compuesto',
    desc: 'Simule capital inicial, aportes mensais, taxa e prazo de rendimento.',
    descEn: 'Simulate principal, monthly contributions, interest rate and term.',
    descEs: 'Simule capital inicial, aportes mensuales, tasa y plazo de rendimiento.',
    keywords: ['juros', 'compostos', 'investimento', 'rendimento', 'compound']
  },
  {
    id: 'gen-rule3', category: 'general', route: 'general/rule3', illustration: 'rule3',
    name: 'Regra de Três Simples', nameEn: 'Rule of Three', nameEs: 'Regla de Tres Simple',
    desc: 'Resolva proporções diretas e inversas com fórmula exibida.',
    descEn: 'Solve direct and inverse proportions with formula breakdown.',
    descEs: 'Resuelva proporciones directas e inversas con fórmula detallada.',
    keywords: ['regra', 'tres', 'proporcao', 'inversa', 'rule of three']
  },

  // ======================== CONVERTERS (8) ========================
  {
    id: 'conv-length', category: 'converters', route: 'converters/length', illustration: 'length',
    group: 'physical', groupLabel: 'Dimensões & Massa', groupLabelEn: 'Dimensions & Mass', groupLabelEs: 'Dimensiones y Masa',
    name: 'Comprimento', nameEn: 'Length', nameEs: 'Longitud',
    desc: 'Metros, centímetros, milímetros, quilômetros, polegadas, pés e milhas.',
    descEn: 'Meters, centimeters, millimeters, kilometers, inches, feet and miles.',
    descEs: 'Metros, centímetros, milímetros, kilómetros, pulgadas, pies y millas.',
    keywords: ['comprimento', 'metro', 'polegada', 'milha', 'length']
  },
  {
    id: 'conv-mass', category: 'converters', route: 'converters/mass', illustration: 'mass',
    group: 'physical', groupLabel: 'Dimensões & Massa', groupLabelEn: 'Dimensions & Mass', groupLabelEs: 'Dimensiones y Masa',
    name: 'Massa e Peso', nameEn: 'Mass & Weight', nameEs: 'Masa y Peso',
    desc: 'Quilogramas, gramas, toneladas, libras e onças.',
    descEn: 'Kilograms, grams, metric tons, pounds and ounces.',
    descEs: 'Kilogramos, gramos, toneladas, libras y onzas.',
    keywords: ['massa', 'peso', 'kg', 'libra', 'mass', 'weight']
  },
  {
    id: 'conv-area', category: 'converters', route: 'converters/area', illustration: 'area',
    group: 'physical', groupLabel: 'Dimensões & Massa', groupLabelEn: 'Dimensions & Mass', groupLabelEs: 'Dimensiones y Masa',
    name: 'Área', nameEn: 'Area', nameEs: 'Área',
    desc: 'Metros quadrados, hectares, km², pés quadrados e acres.',
    descEn: 'Square meters, hectares, km², square feet and acres.',
    descEs: 'Metros cuadrados, hectáreas, km², pies cuadrados y acres.',
    keywords: ['area', 'm2', 'hectare', 'acre']
  },
  {
    id: 'conv-volume', category: 'converters', route: 'converters/volume', illustration: 'volume',
    group: 'physical', groupLabel: 'Dimensões & Massa', groupLabelEn: 'Dimensions & Mass', groupLabelEs: 'Dimensiones y Masa',
    name: 'Volume', nameEn: 'Volume', nameEs: 'Volumen',
    desc: 'Litros, mililitros, metros cúbicos e galões.',
    descEn: 'Liters, milliliters, cubic meters and gallons.',
    descEs: 'Litros, mililitros, metros cúbicos y galones.',
    keywords: ['volume', 'litro', 'ml', 'galao']
  },
  {
    id: 'conv-temp', category: 'converters', route: 'converters/temperature', illustration: 'temperature',
    group: 'dynamic', groupLabel: 'Temperatura, Dados & Movimento', groupLabelEn: 'Temperature, Data & Motion', groupLabelEs: 'Temperatura, Datos y Movimiento',
    name: 'Temperatura (°C / °F / K)', nameEn: 'Temperature (°C / °F / K)', nameEs: 'Temperatura (°C / °F / K)',
    desc: 'Converta com precisão entre Celsius, Fahrenheit e Kelvin.',
    descEn: 'Convert accurately between Celsius, Fahrenheit and Kelvin.',
    descEs: 'Convierta con precisión entre Celsius, Fahrenheit y Kelvin.',
    keywords: ['temperatura', 'celsius', 'fahrenheit', 'kelvin', 'temperature']
  },
  {
    id: 'conv-storage', category: 'converters', route: 'converters/storage', illustration: 'storage',
    group: 'dynamic', groupLabel: 'Temperatura, Dados & Movimento', groupLabelEn: 'Temperature, Data & Motion', groupLabelEs: 'Temperatura, Datos y Movimiento',
    name: 'Armazenamento Digital (SI & IEC)', nameEn: 'Digital Storage (SI & IEC)', nameEs: 'Almacenamiento Digital (SI e IEC)',
    desc: 'Bytes, KB, MB, GB, TB (decimal) e KiB, MiB, GiB, TiB (binário).',
    descEn: 'Bytes, KB, MB, GB, TB (decimal) and KiB, MiB, GiB, TiB (binary).',
    descEs: 'Bytes, KB, MB, GB, TB (decimal) y KiB, MiB, GiB, TiB (binario).',
    keywords: ['armazenamento', 'gb', 'gib', 'mb', 'bytes', 'storage']
  },
  {
    id: 'conv-time', category: 'converters', route: 'converters/time', illustration: 'timeconv',
    group: 'dynamic', groupLabel: 'Temperatura, Dados & Movimento', groupLabelEn: 'Temperature, Data & Motion', groupLabelEs: 'Temperatura, Datos y Movimiento',
    name: 'Tempo', nameEn: 'Time', nameEs: 'Tiempo',
    desc: 'Segundos, minutos, horas, dias e semanas.',
    descEn: 'Seconds, minutes, hours, days and weeks.',
    descEs: 'Segundos, minutos, horas, días y semanas.',
    keywords: ['tempo', 'segundos', 'horas', 'dias', 'time']
  },
  {
    id: 'conv-speed', category: 'converters', route: 'converters/speed', illustration: 'speed',
    group: 'dynamic', groupLabel: 'Temperatura, Dados & Movimento', groupLabelEn: 'Temperature, Data & Motion', groupLabelEs: 'Temperatura, Datos y Movimiento',
    name: 'Velocidade', nameEn: 'Speed', nameEs: 'Velocidad',
    desc: 'km/h, m/s, mph e nós.',
    descEn: 'km/h, m/s, mph and knots.',
    descEs: 'km/h, m/s, mph y nudos.',
    keywords: ['velocidade', 'kmh', 'mph', 'nos', 'speed']
  },

  // ======================== TEXT (2) ========================
  {
    id: 'txt-analyzer', category: 'text', route: 'text/analyzer', illustration: 'text',
    name: 'Analisador e Formatador de Texto', nameEn: 'Text Analyzer & Formatter', nameEs: 'Analizador y Formateador de Texto',
    desc: 'Conte palavras, caracteres e linhas; converta caixa e remova espaços duplicados.',
    descEn: 'Count words, characters and lines; change case and clean duplicate spaces.',
    descEs: 'Cuente palabras, caracteres y líneas; cambie mayúsculas y limpie espacios duplicados.',
    keywords: ['texto', 'palavras', 'caracteres', 'maiusculas', 'text']
  },
  {
    id: 'txt-pwd', category: 'text', route: 'text/password', illustration: 'passwords',
    name: 'Gerador Rápido de Senhas', nameEn: 'Quick Password Generator', nameEs: 'Generador Rápido de Contraseñas',
    desc: 'Gere senhas seguras com Web Crypto API em poucos cliques.',
    descEn: 'Generate secure passwords with the Web Crypto API in a few clicks.',
    descEs: 'Genere contraseñas seguras con Web Crypto API en pocos clics.',
    keywords: ['senha', 'rapida', 'crypto', 'password']
  },

  // ======================== PRODUCTIVITY (5) ========================
  {
    id: 'prod-age', category: 'productivity', route: 'productivity/age', illustration: 'calendar',
    group: 'dates', groupLabel: 'Datas & Prazos', groupLabelEn: 'Dates & Deadlines', groupLabelEs: 'Fechas y Plazos',
    name: 'Calculadora de Idade', nameEn: 'Age Calculator', nameEs: 'Calculadora de Edad',
    desc: 'Calcule idade exata em anos, meses e dias para qualquer data de referência.',
    descEn: 'Calculate exact age in years, months and days for any reference date.',
    descEs: 'Calcule la edad exacta en años, meses y días para cualquier fecha de referencia.',
    keywords: ['idade', 'nascimento', 'anos', 'age']
  },
  {
    id: 'prod-diff', category: 'productivity', route: 'productivity/datediff', illustration: 'datediff',
    group: 'dates', groupLabel: 'Datas & Prazos', groupLabelEn: 'Dates & Deadlines', groupLabelEs: 'Fechas y Plazos',
    name: 'Diferença entre Datas', nameEn: 'Date Difference', nameEs: 'Diferencia entre Fechas',
    desc: 'Descubra o total de dias, semanas e meses entre duas datas.',
    descEn: 'Find total days, weeks and months between two dates.',
    descEs: 'Descubra el total de días, semanas y meses entre dos fechas.',
    keywords: ['diferenca', 'datas', 'dias', 'datediff']
  },
  {
    id: 'prod-shift', category: 'productivity', route: 'productivity/dateshift', illustration: 'dateshift',
    group: 'dates', groupLabel: 'Datas & Prazos', groupLabelEn: 'Dates & Deadlines', groupLabelEs: 'Fechas y Plazos',
    name: 'Adicionar / Subtrair Dias', nameEn: 'Add / Subtract Days', nameEs: 'Sumar / Restar Días',
    desc: 'Calcule prazos futuros ou passados a partir de uma data base.',
    descEn: 'Calculate future or past deadlines from a base date.',
    descEs: 'Calcule plazos futuros o pasados a partir de una fecha base.',
    keywords: ['prazo', 'adicionar', 'subtrair', 'dias']
  },
  {
    id: 'prod-stopwatch', category: 'productivity', route: 'productivity/stopwatch', illustration: 'stopwatch',
    group: 'timers', groupLabel: 'Cronômetros & Contagens', groupLabelEn: 'Timers & Countdowns', groupLabelEs: 'Cronómetros y Cuentas',
    name: 'Cronômetro & Temporizador', nameEn: 'Stopwatch & Timer', nameEs: 'Cronómetro y Temporizador',
    desc: 'Cronômetro com voltas, múltiplos cronômetros e temporizador regressivo.',
    descEn: 'Lap stopwatch, multi-stopwatch and countdown timer.',
    descEs: 'Cronómetro con vueltas, múltiples cronómetros y temporizador regresivo.',
    keywords: ['cronometro', 'temporizador', 'timer', 'stopwatch']
  },
  {
    id: 'prod-events', category: 'productivity', route: 'productivity/events', illustration: 'countdown',
    group: 'timers', groupLabel: 'Cronômetros & Contagens', groupLabelEn: 'Timers & Countdowns', groupLabelEs: 'Cronómetros y Cuentas',
    name: 'Contagem Regressiva de Eventos', nameEn: 'Event Countdown', nameEs: 'Cuenta Regresiva de Eventos',
    desc: 'Acompanhe quantos dias, horas e minutos faltam para uma data importante.',
    descEn: 'Track how many days, hours and minutes remain until an important date.',
    descEs: 'Siga cuántos días, horas y minutos faltan para una fecha importante.',
    keywords: ['contagem', 'regressiva', 'evento', 'countdown']
  },

  // ======================== IMAGE (2) ========================
  {
    id: 'img-processor', category: 'image', route: 'image/processor', illustration: 'image',
    name: 'Redimensionar, Converter & PDF', nameEn: 'Resize, Convert & PDF', nameEs: 'Redimensionar, Convertir y PDF',
    desc: 'Redimensione, comprima e converta imagens para JPG, PNG, WebP ou PDF localmente.',
    descEn: 'Resize, compress and convert images to JPG, PNG, WebP or PDF locally.',
    descEs: 'Redimensione, comprima y convierta imágenes a JPG, PNG, WebP o PDF localmente.',
    keywords: ['imagem', 'redimensionar', 'comprimir', 'pdf', 'webp', 'image']
  },
  {
    id: 'img-colors', category: 'image', route: 'image/colors', illustration: 'hexrgb',
    name: 'Seletor e Conversor HEX ↔ RGB', nameEn: 'HEX ↔ RGB Color Picker & Converter', nameEs: 'Selector y Conversor HEX ↔ RGB',
    desc: 'Selecione cores visualmente e converta entre HEX e RGB instantaneamente.',
    descEn: 'Pick colors visually and convert between HEX and RGB instantly.',
    descEs: 'Seleccione colores visualmente y convierta entre HEX y RGB al instante.',
    keywords: ['hex', 'rgb', 'cor', 'seletor', 'color']
  }
];

export function getCategoryById(id) {
  return CATEGORIES.find((c) => c.id === id);
}

export function getToolsByCategory(catId) {
  return TOOLS.filter((tl) => tl.category === catId);
}

export function getToolByRoute(route) {
  return TOOLS.find((tl) => tl.route === route);
}

export function getToolById(id) {
  return TOOLS.find((tl) => tl.id === id);
}
