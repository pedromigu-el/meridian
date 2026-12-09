// MERIDIAN Tool & Category Registry

export const CATEGORIES = [
  { id: 'home', name: 'Início', icon: 'home', description: 'Visão geral, favoritos e acesso rápido.' },
  { id: 'electrical', name: 'Elétrica', icon: 'bolt', badge: 'PRO', description: 'Calculadoras, tabelas técnicas, dimensionamento e motores.' },
  { id: 'science', name: 'Science', icon: 'atom', badge: 'NEW', description: 'Científica, bases numéricas, geometria, resistores, ondas, pressão e energia.' },
  { id: 'world', name: 'World', icon: 'globe', badge: 'NEW', description: 'Relógio mundial IANA, conversor de fusos, mapa interativo e 12h/24h.' },
  { id: 'colors', name: 'Colors', icon: 'palette', badge: '500', description: 'Biblioteca 500 cores (OKLCH), contraste WCAG, gradientes CSS, harmonias e extrator.' },
  { id: 'security', name: 'Security', icon: 'shield', badge: 'NEW', description: 'Senhas (1–120), frases-senha criptográficas e analisador de força.' },
  { id: 'digital', name: 'Digital Tools', icon: 'code', badge: 'NEW', description: 'QR Code offline, formatador/validador JSON e comparador de textos.' },
  { id: 'food', name: 'Food', icon: 'food', badge: 'NEW', description: 'Central nutricional offline (120 alimentos TACO/TBCA/USDA), comparador e refeições.' },
  { id: 'everyday', name: 'Cotidiano', icon: 'everyday', badge: 'NEW', description: 'Descontos e ofertas, culinária, viagens, datas e roleta personalizável.' },
  { id: 'mobility', name: 'Mobilidade', icon: 'car', badge: 'NEW', description: 'Combustão, flex, híbridos, elétricos (EV), motos, caminhões e comparador.' },
  { id: 'general', name: 'Calculadoras Gerais', icon: 'calculator', description: 'Calculadora padrão, porcentagem, juros compostos e regra de três.' },
  { id: 'converters', name: 'Conversores', icon: 'repeat', description: 'Comprimento, massa, área, volume, temperatura, armazenamento, tempo e velocidade.' },
  { id: 'text', name: 'Ferramentas de Texto', icon: 'text', description: 'Contadores, formatação, limpeza de texto e gerador de senhas.' },
  { id: 'productivity', name: 'Produtividade', icon: 'clock', description: 'Datas, idade, cronômetros múltiplos, temporizador e eventos.' },
  { id: 'image', name: 'Ferramentas de Imagem', icon: 'image', description: 'Redimensionamento, conversão, compressão e cores HEX/RGB.' },
  { id: 'favorites', name: 'Favoritos', icon: 'star', description: 'Suas ferramentas salvas para acesso imediato.' }
];

export const TOOLS = [
  // Electrical
  { id: 'elec-ohm', category: 'electrical', sub: 'calculators', name: 'Lei de Ohm', desc: 'Calcule Tensão (V), Corrente (A) ou Resistência (Ω).', keywords: ['ohm', 'tensao', 'corrente', 'resistencia', 'v=ri'], featured: true },
  { id: 'elec-power', category: 'electrical', sub: 'calculators', name: 'Potência, Corrente e Resistência', desc: 'Cálculo de potência ativa (W), aparente (VA), reativa (var) e corrente.', keywords: ['potencia', 'watts', 'va', 'fator de potencia', 'trifasico', 'monofasico'], featured: true },
  { id: 'elec-energy', category: 'electrical', sub: 'calculators', name: 'Consumo e Custo de Energia', desc: 'Estime consumo em kWh e custo mensal/diário na conta de luz.', keywords: ['consumo', 'kwh', 'custo', 'tarifa', 'energia'] },
  { id: 'elec-vdrop', category: 'electrical', sub: 'calculators', name: 'Queda de Tensão', desc: 'Verifique a queda de tensão (V e %) em condutores de cobre ou alumínio.', keywords: ['queda de tensao', 'cabo', 'comprimento', 'nbr 5410'], featured: true },
  { id: 'elec-sizing', category: 'electrical', sub: 'sizing', name: 'Dimensionamento de Condutores', desc: 'Dimensionamento preliminar conforme critérios da ABNT NBR 5410.', keywords: ['dimensionamento', 'condutor', 'cabo', 'bitola', 'nbr 5410', 'disjuntor'], featured: true },
  { id: 'elec-tables', category: 'electrical', sub: 'tables', name: 'Tabelas Técnicas Elétricas', desc: 'Central de consulta com filtros, fontes normativas e classificação.', keywords: ['tabela', 'nbr 5410', 'ampacidade', 'eletroduto', 'cores', 'disjuntor', 'resistividade'], featured: true },
  { id: 'elec-motors', category: 'electrical', sub: 'motors', name: 'Motores Elétricos (CV/HP/kW, RPM, Escorregamento)', desc: 'Conversão CV/HP/kW, rotação síncrona, escorregamento e corrente nominal.', keywords: ['motor', 'cv', 'hp', 'kw', 'rpm', 'escorregamento', 'polos', 'frequencia'] },
  { id: 'elec-closures', category: 'electrical', sub: 'closures', name: 'Fechamentos de Motores (6, 9, 12 Pontas e Dahlander)', desc: 'Diagramas SVG de ligações estrela, triângulo, série/paralelo e Dahlander.', keywords: ['fechamento', 'motor', 'estrela', 'triangulo', '6 pontas', '9 pontas', '12 pontas', 'dahlander'] },
  { id: 'elec-starters', category: 'electrical', sub: 'starters', name: 'Partidas de Motores (Direta, Y-Δ, Soft-Starter, VFD)', desc: 'Diagramas de potência/comando e comparador de partidas industriais.', keywords: ['partida', 'estrela triangulo', 'soft starter', 'inversor', 'vfd', 'reversao', 'compensadora'] },
  { id: 'mob-calc', category: 'mobility', name: 'Mobilidade Inteligente (EV, Híbrido, Flex, Moto, Caminhão)', desc: 'Cálculos de energia EV, combustíveis, custo por km/t e comparador de veículos.', keywords: ['mobilidade', 'carro eletrico', 'ev', 'hibrido', 'flex', 'caminhao', 'moto', 'viagem'], featured: true },
  { id: 'elec-electronics', category: 'electrical', sub: 'electronics', name: 'Eletrônica Básica (Resistores, Capacitores, Divisor)', desc: 'Associação série/paralelo de resistores e capacitores e divisor de tensão.', keywords: ['resistor', 'capacitor', 'serie', 'paralelo', 'divisor de tensao', 'resistencia equivalente'] },
  { id: 'elec-formulas', category: 'electrical', sub: 'formulas', name: 'Fórmulas e Referências Elétricas', desc: 'Resumo rápido de equações fundamentais de elétrica e eletrotécnica.', keywords: ['formulas', 'equacoes', 'referencia', 'lei de ohm'] },

  // General
  { id: 'gen-standard', category: 'general', name: 'Calculadora Padrão', desc: 'Operações aritméticas com histórico de expressão e suporte a teclado.', keywords: ['calculadora', 'soma', 'multiplicacao', 'divisao'], featured: true },
  { id: 'gen-percent', category: 'general', name: 'Calculadora de Porcentagem', desc: 'Percentual de um valor, variação percentual e acréscimo/desconto.', keywords: ['porcentagem', 'percentual', 'desconto', 'aumento'] },
  { id: 'gen-compound', category: 'general', name: 'Juros Compostos', desc: 'Simule montante, juros acumulados e aportes mensais.', keywords: ['juros compostos', 'financeira', 'investimento', 'montante'] },
  { id: 'gen-rule3', category: 'general', name: 'Regra de Três', desc: 'Regra de três simples direta e inversamente proporcional.', keywords: ['regra de tres', 'proporcao', 'direta', 'inversa'] },

  // Converters
  { id: 'conv-length', category: 'converters', name: 'Conversor de Comprimento', desc: 'mm, cm, m, km, polegadas, pés, jardas e milhas.', keywords: ['comprimento', 'metro', 'polegada', 'milimetro', 'distancia'], featured: true },
  { id: 'conv-mass', category: 'converters', name: 'Conversor de Massa', desc: 'mg, g, kg, tonelada, onças e libras.', keywords: ['massa', 'peso', 'kg', 'libra', 'grama'] },
  { id: 'conv-temp', category: 'converters', name: 'Conversor de Temperatura', desc: 'Celsius (°C), Fahrenheit (°F) e Kelvin (K).', keywords: ['temperatura', 'celsius', 'fahrenheit', 'kelvin'] },
  { id: 'conv-storage', category: 'converters', name: 'Armazenamento Digital', desc: 'Bits, Bytes, KB, MB, GB, TB (SI e binário).', keywords: ['armazenamento', 'byte', 'megabyte', 'gigabyte', 'terabyte'] },
  { id: 'conv-time', category: 'converters', name: 'Conversor de Tempo', desc: 'Milissegundos, segundos, minutos, horas, dias e semanas.', keywords: ['tempo', 'hora', 'minuto', 'segundo', 'dia'] },
  { id: 'conv-speed', category: 'converters', name: 'Conversor de Velocidade', desc: 'm/s, km/h, mph e nós.', keywords: ['velocidade', 'km/h', 'm/s', 'mph', 'nos'] },

  // Text
  { id: 'text-tools', category: 'text', name: 'Analisador e Formatador de Texto', desc: 'Contador de palavras/caracteres, maiúsculas, minúsculas, capitalização e limpeza.', keywords: ['texto', 'palavras', 'caracteres', 'maiusculas', 'minusculas', 'espacos', 'linhas'], featured: true },
  { id: 'text-password', category: 'text', name: 'Gerador de Senhas Seguras', desc: 'Geração criptograficamente segura (Web Crypto API) com controle de caracteres.', keywords: ['senha', 'password', 'seguranca', 'crypto', 'aleatoria'] },

  // Productivity
  { id: 'prod-dates', category: 'productivity', name: 'Calculadora de Datas e Idade', desc: 'Idade exata, diferença entre datas e adicionar/subtrair dias.', keywords: ['data', 'idade', 'dias', 'diferenca', 'calendario'] },
  { id: 'prod-stopwatch', category: 'productivity', name: 'Cronômetro', desc: 'Cronômetro com precisão de centésimos e registro de voltas.', keywords: ['cronometro', 'voltas', 'tempo', 'stopwatch'] },
  { id: 'prod-timer', category: 'productivity', name: 'Temporizador', desc: 'Contagem regressiva configurável com alerta visual e sonoro.', keywords: ['temporizador', 'timer', 'contagem regressiva', 'alarme'] },

  // Image
  { id: 'img-processor', category: 'image', name: 'Processador de Imagens (Canvas)', desc: 'Redimensione, converta (JPG, PNG, WebP) e comprima imagens localmente.', keywords: ['imagem', 'redimensionar', 'converter', 'comprimir', 'jpg', 'png', 'webp'], featured: true },
  { id: 'img-colors', category: 'image', name: 'Seletor e Conversor de Cores (HEX ↔ RGB)', desc: 'Seletor visual de cores e conversão instantânea entre HEX e RGB.', keywords: ['cor', 'hex', 'rgb', 'seletor', 'paleta'] },

  // World
  { id: 'world-clock', category: 'world', sub: 'clock', name: 'Relógio Mundial (IANA)', desc: '9 regiões geográficas, ordem alfabética por país e fusos UTC crescentes.', keywords: ['relogio mundial', 'fuso horario', 'iana', 'utc', 'horario'], featured: true },
  { id: 'world-conv', category: 'world', sub: 'converter', name: 'Conversor de Fusos Horários', desc: 'Compare horários entre múltiplas cidades com detecção de mudança de dia.', keywords: ['fuso', 'converter horario', 'cidades', 'timezone'] },
  { id: 'world-map', category: 'world', sub: 'map', name: 'Mapa Interativo de Países e Fusos', desc: 'Mapa vetorial offline com países, capitais e horários ao vivo.', keywords: ['mapa', 'paises', 'capitais', 'mundial'] },
  { id: 'world-1224', category: 'world', sub: 'format1224', name: 'Conversor de Horário 12h ↔ 24h', desc: 'Converta AM/PM e formato 24 horas com precisão.', keywords: ['12h', '24h', 'am', 'pm', 'horario'] },

  // Colors
  { id: 'colors-lib', category: 'colors', sub: 'library', name: 'Biblioteca de Cores (500 Cores)', desc: '50 famílias profissionais × 10 tonalidades OKLCH com HEX, RGB, HSL, OKLCH e WCAG.', keywords: ['cores', 'biblioteca', 'hex', 'tonalidades', 'paleta', 'oklch', 'wcag', '500'], featured: true },
  { id: 'colors-grad', category: 'colors', sub: 'gradients', name: 'Gerador de Gradientes CSS', desc: 'Gradientes lineares, radiais e cônicos com código CSS válido.', keywords: ['gradiente', 'css', 'linear', 'radial', 'conico'] },
  { id: 'colors-harm', category: 'colors', sub: 'harmonies', name: 'Gerador de Paletas Harmoniosas', desc: 'Cores complementares, análogas e triádicas a partir de cor-base.', keywords: ['paleta', 'harmonia', 'complementar', 'analoga', 'triadica'] },
  { id: 'colors-ext', category: 'colors', sub: 'extractor', name: 'Extrator de Cores de Imagens', desc: 'Extraia cores predominantes de imagens localmente via Canvas.', keywords: ['extrair cores', 'imagem', 'paleta', 'canvas'] },

  // Security
  { id: 'sec-pwd', category: 'security', name: 'Gerador de Senhas (1–120) & Frases-Senha', desc: 'Senhas criptográficas (CSPRNG), frases-senha e analisador local de força.', keywords: ['senha', 'passphrase', 'forca', 'seguranca', 'csprng'], featured: true },

  // Digital Tools
  { id: 'dig-qr', category: 'digital', sub: 'qrcode', name: 'Gerador de QR Code Offline', desc: 'Gere QR Codes para texto, URLs e redes Wi-Fi com download PNG.', keywords: ['qr code', 'wifi', 'url', 'png'], featured: true },
  { id: 'dig-json', category: 'digital', sub: 'json', name: 'Formatador e Validador de JSON', desc: 'Formate, minifique e valide JSON com indicação de linha e coluna.', keywords: ['json', 'formatador', 'validador', 'minificar'] },
  { id: 'dig-diff', category: 'digital', sub: 'diff', name: 'Comparador de Textos (Diff)', desc: 'Compare dois textos linha a linha com destaques visuais.', keywords: ['diff', 'comparar textos', 'diferencas'] },

  // Science
  { id: 'sci-calc', category: 'science', sub: 'scientific', name: 'Calculadora Científica (Parser Seguro)', desc: 'Trigonometria (DEG/RAD), logaritmos, fatorial, constantes e notação científica.', keywords: ['cientifica', 'trigonometria', 'log', 'fatorial', 'seno'], featured: true },
  { id: 'sci-bases', category: 'science', sub: 'bases', name: 'Conversor de Bases Numéricas', desc: 'Binário, octal, decimal e hexadecimal com precisão BigInt.', keywords: ['binario', 'hexadecimal', 'octal', 'decimal', 'base'] },
  { id: 'sci-geo', category: 'science', sub: 'geometry', name: 'Calculadora Geométrica (2D / 3D)', desc: 'Áreas, perímetros e volumes de figuras planas e sólidos geométricos.', keywords: ['geometria', 'area', 'volume', 'circulo', 'esfera', 'cilindro'] },
  { id: 'sci-res', category: 'science', sub: 'resistor', name: 'Resistores por Código de Cores (4/5/6)', desc: 'Decodifique resistores com visualização SVG das faixas.', keywords: ['resistor', 'codigo de cores', 'ohms', 'faixas'] },
  { id: 'sci-wave', category: 'science', sub: 'waves', name: 'Frequência, Período e Comprimento de Onda', desc: 'Cálculo de f, T e λ com velocidade de propagação configurável.', keywords: ['frequencia', 'periodo', 'onda', 'hertz', 'lambda'] },
  { id: 'sci-press', category: 'science', sub: 'pressure', name: 'Conversor de Pressão', desc: 'Pa, kPa, MPa, bar, mbar, atm, PSI e mmHg.', keywords: ['pressao', 'bar', 'psi', 'atm', 'pascal'] },
  { id: 'sci-energy', category: 'science', sub: 'energy', name: 'Conversor de Energia', desc: 'J, kJ, Wh, kWh, cal, kcal e BTU.', keywords: ['energia', 'joule', 'kwh', 'caloria', 'btu'] },

  // MERIDIAN Food
  { id: 'food-library', category: 'food', sub: 'library', name: 'MERIDIAN Food — Biblioteca Nutricional', desc: '120 alimentos (52 frutas + 68 essenciais) por 100g e porção comum (TACO/TBCA/USDA).', keywords: ['alimentos', 'nutricao', 'calorias', 'proteina', 'taco', 'tbca', 'frutas', 'carnes'], featured: true },
  { id: 'food-compare', category: 'food', sub: 'compare', name: 'Comparador de Alimentos', desc: 'Compare calorias, proteínas, carboidratos, fibras e gorduras entre alimentos.', keywords: ['comparar alimentos', 'nutricao', 'calorias', 'proteinas'] },
  { id: 'food-meal', category: 'food', sub: 'meal', name: 'Montagem de Refeição', desc: 'Monte refeições, some macros/micros e exporte em CSV ou JSON.', keywords: ['refeicao', 'dieta', 'macros', 'calorias', 'csv', 'json'] },

  // Everyday Tools
  { id: 'ev-discounts', category: 'everyday', sub: 'discounts', name: 'Calculadora de Descontos e Ofertas', desc: 'Descontos, aumentos, descontos sucessivos e comparador de custo-benefício.', keywords: ['desconto', 'oferta', 'preco', 'economia', 'custo beneficio', 'compras'], featured: true },
  { id: 'ev-culinary', category: 'everyday', sub: 'culinary', name: 'Conversor Culinário', desc: 'Medidas com densidade real por ingrediente, forno (°C/°F/K) e ajuste de receitas.', keywords: ['culinaria', 'receita', 'xicara', 'colher', 'gramas', 'forno'] },
  { id: 'ev-travel', category: 'everyday', sub: 'travel', name: 'Calculadora de Viagens', desc: 'Estime litros, combustível, pedágios, custo por passageiro e compare cenários.', keywords: ['viagem', 'combustivel', 'gasolina', 'etanol', 'pedagio', 'km'] },
  { id: 'ev-dates', category: 'everyday', sub: 'dates', name: 'Calculadora de Datas e Idade (Completa)', desc: 'Idade exata, dias úteis, semanas, horas, dia da semana e anos bissextos.', keywords: ['datas', 'idade', 'dias uteis', 'bissexto', 'calendario'] },
  { id: 'ev-roulette', category: 'everyday', sub: 'roulette', name: 'Roleta e Sorteador Personalizável', desc: 'Roleta visual CSPRNG, sorteio de números e formação de equipes.', keywords: ['roleta', 'sorteio', 'sorteador', 'equipes', 'aleatorio'], featured: true }
];

export function getToolById(id) {
  return TOOLS.find((t) => t.id === id) || null;
}

export function getCategoryById(id) {
  return CATEGORIES.find((c) => c.id === id) || null;
}
