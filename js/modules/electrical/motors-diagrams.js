// MERIDIAN Electrical — Motor Closures & Motor Starters (Clean Technical SVG Diagrams, 3 Locales)
import { escapeHtml } from '../../core/utils.js';
import { getLocale } from '../../core/i18n.js';

export const MOTOR_CLOSURES = [
  {
    id: '6p-delta',
    name: '6 Pontas — Triângulo (Δ) — Menor Tensão',
    leads: 6,
    connection: 'Triângulo (Δ)',
    typicalVoltage: '220 V (motor 220/380 V) ou 380 V (motor 380/660 V)',
    terminals: 'L1 → 1 + 6 | L2 → 2 + 4 | L3 → 3 + 5',
    principle: 'Cada bobina recebe diretamente a tensão de linha (VL), gerando a corrente de linha √3 vezes maior que a corrente de fase.',
    application: 'Alimentação na menor tensão nominal indicada na placa do motor.',
    notes: 'Confirmar correspondência dos terminais na placa (IEC 60034-8 / ABNT NBR 17094).',
    svg: `<svg viewBox="0 0 460 220" style="width:100%;max-width:520px;height:auto;display:block;" role="img" aria-label="Diagrama 6 pontas triângulo">
      <rect width="460" height="220" rx="10" fill="#12161C" stroke="#303A48"/>
      <!-- Alimentação L1 L2 L3 fora da área de terminais -->
      <g font-family="monospace" font-size="13" font-weight="bold" text-anchor="middle" fill="#60A5FA">
        <text x="115" y="32">L1</text><text x="230" y="32">L2</text><text x="345" y="32">L3</text>
      </g>
      <g stroke="#60A5FA" stroke-width="2.5">
        <line x1="115" y1="40" x2="115" y2="74"/><line x1="230" y1="40" x2="230" y2="74"/><line x1="345" y1="40" x2="345" y2="74"/>
      </g>
      <!-- Pontes verticais de fechamento (amarelo) -->
      <g stroke="#F5CB45" stroke-width="3">
        <line x1="115" y1="104" x2="115" y2="142"/><line x1="230" y1="104" x2="230" y2="142"/><line x1="345" y1="104" x2="345" y2="142"/>
      </g>
      <!-- Terminais -->
      <g fill="#222933" stroke="#F4F5F7" stroke-width="2">
        <circle cx="115" cy="90" r="15"/><circle cx="230" cy="90" r="15"/><circle cx="345" cy="90" r="15"/>
        <circle cx="115" cy="158" r="15"/><circle cx="230" cy="158" r="15"/><circle cx="345" cy="158" r="15"/>
      </g>
      <g fill="#F4F5F7" font-family="monospace" font-size="13" font-weight="bold" text-anchor="middle">
        <text x="115" y="95">1</text><text x="230" y="95">2</text><text x="345" y="95">3</text>
        <text x="115" y="163">6</text><text x="230" y="163">4</text><text x="345" y="163">5</text>
      </g>
      <text x="230" y="202" fill="#A0A7B2" font-family="monospace" font-size="11" text-anchor="middle">Alimentação: L1(1-6)  •  L2(2-4)  •  L3(3-5)</text>
    </svg>`
  },
  {
    id: '6p-star',
    name: '6 Pontas — Estrela (Y) — Maior Tensão',
    leads: 6,
    connection: 'Estrela (Y)',
    typicalVoltage: '380 V (motor 220/380 V) ou 660 V (motor 380/660 V)',
    terminals: 'L1 → 1 | L2 → 2 | L3 → 3 | Ponto estrela: 4 + 5 + 6',
    principle: 'Os terminais 4, 5 e 6 formam o centro estrela; cada enrolamento recebe VL / √3.',
    application: 'Alimentação na maior tensão nominal ou estágio inicial da partida estrela-triângulo.',
    notes: 'Isolar adequadamente a emenda do ponto estrela (4-5-6).',
    svg: `<svg viewBox="0 0 460 220" style="width:100%;max-width:520px;height:auto;display:block;" role="img" aria-label="Diagrama 6 pontas estrela">
      <rect width="460" height="220" rx="10" fill="#12161C" stroke="#303A48"/>
      <g font-family="monospace" font-size="13" font-weight="bold" text-anchor="middle" fill="#60A5FA">
        <text x="115" y="32">L1</text><text x="230" y="32">L2</text><text x="345" y="32">L3</text>
      </g>
      <g stroke="#60A5FA" stroke-width="2.5">
        <line x1="115" y1="40" x2="115" y2="74"/><line x1="230" y1="40" x2="230" y2="74"/><line x1="345" y1="40" x2="345" y2="74"/>
      </g>
      <!-- Barra horizontal do ponto estrela (verde) -->
      <line x1="115" y1="158" x2="345" y2="158" stroke="#34D399" stroke-width="3.5"/>
      <g fill="#222933" stroke="#F4F5F7" stroke-width="2">
        <circle cx="115" cy="90" r="15"/><circle cx="230" cy="90" r="15"/><circle cx="345" cy="90" r="15"/>
        <circle cx="115" cy="158" r="15"/><circle cx="230" cy="158" r="15"/><circle cx="345" cy="158" r="15"/>
      </g>
      <g fill="#F4F5F7" font-family="monospace" font-size="13" font-weight="bold" text-anchor="middle">
        <text x="115" y="95">1</text><text x="230" y="95">2</text><text x="345" y="95">3</text>
        <text x="115" y="163">4</text><text x="230" y="163">5</text><text x="345" y="163">6</text>
      </g>
      <text x="230" y="202" fill="#34D399" font-family="monospace" font-size="11" text-anchor="middle">Fechamento Estrela (Y): curto comum em 4–5–6</text>
    </svg>`
  },
  {
    id: '9p-yy-y',
    name: '9 Pontas — Estrela Paralelo (YY) / Estrela Série (Y)',
    leads: 9,
    connection: 'YY (Menor Tensão) / Y (Maior Tensão)',
    typicalVoltage: '220 V (YY) ou 440 V (Y) — relação 1:2',
    terminals: 'YY: L1(1+7), L2(2+8), L3(3+9), N(4+5+6) | Y: L1(1), L2(2), L3(3), séries(4-7)(5-8)(6-9)',
    principle: 'Cada fase possui duas bobinas ligadas em paralelo na menor tensão ou em série na maior tensão.',
    application: 'Motores industriais 220/440 V com estrela interna fixa.',
    notes: 'Não permite partida estrela-triângulo convencional.',
    svg: `<svg viewBox="0 0 460 220" style="width:100%;max-width:520px;height:auto;display:block;" role="img" aria-label="Diagrama 9 pontas">
      <rect width="460" height="220" rx="10" fill="#12161C" stroke="#303A48"/>
      <rect x="20" y="22" width="200" height="176" rx="8" fill="#1A2028" stroke="#34D399" stroke-width="1.2"/>
      <text x="120" y="48" fill="#34D399" font-family="monospace" font-size="12" font-weight="bold" text-anchor="middle">YY — Menor Tensão (220V)</text>
      <g fill="#F4F5F7" font-family="monospace" font-size="12" text-anchor="middle">
        <text x="120" y="84">L1 → 1 + 7</text>
        <text x="120" y="112">L2 → 2 + 8</text>
        <text x="120" y="140">L3 → 3 + 9</text>
        <text x="120" y="174" fill="#F5CB45" font-weight="bold">Estrela: 4 + 5 + 6</text>
      </g>
      <rect x="240" y="22" width="200" height="176" rx="8" fill="#1A2028" stroke="#60A5FA" stroke-width="1.2"/>
      <text x="340" y="48" fill="#60A5FA" font-family="monospace" font-size="12" font-weight="bold" text-anchor="middle">Y — Maior Tensão (440V)</text>
      <g fill="#F4F5F7" font-family="monospace" font-size="12" text-anchor="middle">
        <text x="340" y="84">L1 → 1 | L2 → 2 | L3 → 3</text>
        <text x="340" y="116" fill="#F5CB45">Série A: (4 — 7)</text>
        <text x="340" y="144" fill="#F5CB45">Série B: (5 — 8)</text>
        <text x="340" y="172" fill="#F5CB45">Série C: (6 — 9)</text>
      </g>
    </svg>`
  },
  {
    id: '12p-multi',
    name: '12 Pontas — Múltiplas Tensões (220 / 380 / 440 / 760 V)',
    leads: 12,
    connection: 'ΔΔ (220 V) | YY (380 V) | Δ (440 V) | Y (760 V)',
    typicalVoltage: '220 / 380 / 440 / 760 V',
    terminals: '220V(ΔΔ): L1[1,6,7,12] L2[2,4,8,10] L3[3,5,9,11] | 380V(YY): L1[1,7] L2[2,8] L3[3,9] N[4,5,6,10,11,12] | 440V(Δ): L1[1,12] L2[2,10] L3[3,11] Séries[4-7,5-8,6-9]',
    principle: 'Seis enrolamentos independentes acessíveis na caixa de ligação permitem quatro níveis de tensão.',
    application: 'Plantas industriais versáteis e partidas estrela-triângulo em 220 V, 380 V ou 440 V.',
    notes: 'Conferir identificação de todos os 12 cabos antes da energização.',
    svg: `<svg viewBox="0 0 460 220" style="width:100%;max-width:520px;height:auto;display:block;" role="img" aria-label="Diagrama 12 pontas">
      <rect width="460" height="220" rx="10" fill="#12161C" stroke="#303A48"/>
      <rect x="20" y="20" width="420" height="52" rx="6" fill="#1A2028" stroke="#34D399"/>
      <text x="34" y="42" fill="#34D399" font-family="monospace" font-size="11.5" font-weight="bold">220 V (ΔΔ — Triângulo Paralelo)</text>
      <text x="34" y="60" fill="#F4F5F7" font-family="monospace" font-size="11">L1: 1+6+7+12   |   L2: 2+4+8+10   |   L3: 3+5+9+11</text>

      <rect x="20" y="84" width="420" height="52" rx="6" fill="#1A2028" stroke="#60A5FA"/>
      <text x="34" y="106" fill="#60A5FA" font-family="monospace" font-size="11.5" font-weight="bold">380 V (YY — Estrela Paralelo)</text>
      <text x="34" y="124" fill="#F4F5F7" font-family="monospace" font-size="11">L1: 1+7  |  L2: 2+8  |  L3: 3+9  |  Estrela: 4+5+6+10+11+12</text>

      <rect x="20" y="148" width="420" height="52" rx="6" fill="#1A2028" stroke="#F5CB45"/>
      <text x="34" y="170" fill="#F5CB45" font-family="monospace" font-size="11.5" font-weight="bold">440 V (Δ — Triângulo Série)</text>
      <text x="34" y="188" fill="#F4F5F7" font-family="monospace" font-size="11">L1: 1+12  |  L2: 2+10  |  L3: 3+11  |  Séries: (4-7)(5-8)(6-9)</text>
    </svg>`
  },
  {
    id: 'dahlander',
    name: 'Motor Dahlander (2 Velocidades — Relação 1:2)',
    leads: 6,
    connection: 'Δ (Baixa Rotação) / YY (Alta Rotação)',
    typicalVoltage: 'Tensão única (ex.: 220 V ou 380 V)',
    terminals: 'Baixa (Δ): L1(1U), L2(1V), L3(1W) | Alta (YY): L1(2U), L2(2V), L3(2W) + curto(1U+1V+1W)',
    principle: 'A comutação altera o número efetivo de polos pela metade (ex.: 4 polos → 2 polos), dobrando a rotação síncrona.',
    application: 'Tornos, furadeiras industriais, exaustores e ventiladores de duas velocidades.',
    notes: 'Exige intertravamento elétrico e mecânico rigoroso entre os contatores de baixa e alta velocidade.',
    svg: `<svg viewBox="0 0 460 220" style="width:100%;max-width:520px;height:auto;display:block;" role="img" aria-label="Diagrama motor Dahlander">
      <rect width="460" height="220" rx="10" fill="#12161C" stroke="#303A48"/>
      <rect x="20" y="22" width="200" height="176" rx="8" fill="#1A2028" stroke="#60A5FA"/>
      <text x="120" y="50" fill="#60A5FA" font-family="monospace" font-size="12" font-weight="bold" text-anchor="middle">Baixa Rotação (Δ)</text>
      <text x="120" y="96" fill="#F4F5F7" font-family="monospace" font-size="12" text-anchor="middle">Rede: 1U, 1V, 1W</text>
      <text x="120" y="132" fill="#A0A7B2" font-family="monospace" font-size="11" text-anchor="middle">2U, 2V, 2W abertos</text>

      <rect x="240" y="22" width="200" height="176" rx="8" fill="#1A2028" stroke="#34D399"/>
      <text x="340" y="50" fill="#34D399" font-family="monospace" font-size="12" font-weight="bold" text-anchor="middle">Alta Rotação (YY)</text>
      <text x="340" y="96" fill="#F4F5F7" font-family="monospace" font-size="12" text-anchor="middle">Rede: 2U, 2V, 2W</text>
      <text x="340" y="132" fill="#F5CB45" font-family="monospace" font-size="11" font-weight="bold" text-anchor="middle">Curto: 1U + 1V + 1W</text>
    </svg>`
  }
];

export const MOTOR_STARTERS = [
  {
    id: 'dol',
    name: 'Partida Direta (DOL)',
    objective: 'Acionar o motor diretamente à tensão nominal da rede com simplicidade e torque máximo.',
    howItWorks: 'S1 energiza a bobina K1, fechando os contatos de potência L1-L2-L3 e o contato de selo 13-14 até S0 (NF) ou F1 (95-96 NF) abrir.',
    whenToUse: 'Motores de pequena/média potência permitidos pela concessionária local.',
    pros: 'Baixo custo, simplicidade, torque integral (100%).',
    cons: 'Pico de corrente de partida elevado (tipicamente 6× a 8× In).',
    components: 'Disjuntor (Q1), Contator (K1), Relé térmico (F1), Botoeiras S0 (NF) e S1 (NA).',
    svg: `<svg viewBox="0 0 520 220" style="width:100%;max-width:560px;height:auto;display:block;" role="img" aria-label="Diagrama Partida Direta">
      <rect width="520" height="220" rx="10" fill="#12161C" stroke="#303A48"/>
      <text x="120" y="26" fill="#F5CB45" font-family="monospace" font-size="11.5" font-weight="bold" text-anchor="middle">CIRCUITO DE POTÊNCIA</text>
      <text x="380" y="26" fill="#60A5FA" font-family="monospace" font-size="11.5" font-weight="bold" text-anchor="middle">CIRCUITO DE COMANDO</text>
      <line x1="250" y1="14" x2="250" y2="206" stroke="#303A48" stroke-dasharray="4 4"/>
      <g stroke="#60A5FA" stroke-width="2"><line x1="70" y1="42" x2="70" y2="162"/><line x1="120" y1="42" x2="120" y2="162"/><line x1="170" y1="42" x2="170" y2="162"/></g>
      <rect x="52" y="54" width="136" height="24" rx="4" fill="#222933" stroke="#F5CB45"/><text x="120" y="70" fill="#F5CB45" font-family="monospace" font-size="10.5" text-anchor="middle">Q1 — Disjuntor Motor</text>
      <rect x="52" y="88" width="136" height="24" rx="4" fill="#222933" stroke="#60A5FA"/><text x="120" y="104" fill="#F4F5F7" font-family="monospace" font-size="10.5" text-anchor="middle">K1 — Contator</text>
      <rect x="52" y="122" width="136" height="24" rx="4" fill="#222933" stroke="#F87171"/><text x="120" y="138" fill="#F87171" font-family="monospace" font-size="10.5" text-anchor="middle">F1 — Relé Térmico</text>
      <circle cx="120" cy="182" r="22" fill="#1A2028" stroke="#34D399" stroke-width="2"/><text x="120" y="186" fill="#34D399" font-family="monospace" font-size="12" font-weight="bold" text-anchor="middle">M 3~</text>
      <g font-family="monospace" font-size="10.5" fill="#F4F5F7">
        <text x="272" y="64">1. F1 (95-96 NF) — Proteção</text>
        <text x="272" y="92">2. S0 (1-2 NF) — Desliga</text>
        <text x="272" y="120">3. S1 (3-4 NA) || K1 (13-14 Selo)</text>
        <text x="272" y="148" fill="#F5CB45">4. Bobina K1 (A1–A2)</text>
        <text x="272" y="182" fill="#A0A7B2">Sinalização: H1 (Ligado) / H2 (Falha)</text>
      </g>
    </svg>`
  },
  {
    id: 'dol-rev',
    name: 'Partida Direta com Reversão',
    objective: 'Acionar o motor nos dois sentidos de giro invertendo duas fases na alimentação.',
    howItWorks: 'K1 fecha L1-L2-L3 em sequência direta; K2 inverte L1 e L3. Intertravamento elétrico (NF cruzado) e mecânico impede fechamento simultâneo.',
    whenToUse: 'Esteiras reversíveis, pontes rolantes, elevadores de carga e portões.',
    pros: 'Reversão direta e confiável.',
    cons: 'Exige intertravamento obrigatório contra curto-circuito entre fases.',
    components: 'Q1, Contatores K1 e K2 intertravados, F1, S0 (NF), S1 (Horário NA), S2 (Anti-horário NA).',
    svg: `<svg viewBox="0 0 520 200" style="width:100%;max-width:560px;height:auto;display:block;" role="img" aria-label="Diagrama Partida com Reversão">
      <rect width="520" height="200" rx="10" fill="#12161C" stroke="#303A48"/>
      <rect x="28" y="34" width="196" height="68" rx="8" fill="#1A2028" stroke="#34D399"/>
      <text x="126" y="60" fill="#34D399" font-family="monospace" font-size="12" font-weight="bold" text-anchor="middle">K1 — Sentido Horário</text>
      <text x="126" y="84" fill="#F4F5F7" font-family="monospace" font-size="11" text-anchor="middle">L1→U  |  L2→V  |  L3→W</text>
      <rect x="296" y="34" width="196" height="68" rx="8" fill="#1A2028" stroke="#60A5FA"/>
      <text x="394" y="60" fill="#60A5FA" font-family="monospace" font-size="12" font-weight="bold" text-anchor="middle">K2 — Anti-Horário</text>
      <text x="394" y="84" fill="#F4F5F7" font-family="monospace" font-size="11" text-anchor="middle">L3→U  |  L2→V  |  L1→W</text>
      <line x1="224" y1="68" x2="296" y2="68" stroke="#F87171" stroke-width="2.5" stroke-dasharray="5 3"/>
      <text x="260" y="134" fill="#F87171" font-family="monospace" font-size="11" font-weight="bold" text-anchor="middle">Intertravamento Elétrico (K1 NF ↔ K2 NF) + Mecânico</text>
      <text x="260" y="164" fill="#A0A7B2" font-family="monospace" font-size="10.5" text-anchor="middle">Proteção: Q1 + Relé Térmico F1 (95-96) + Parada S0 antes da inversão</text>
    </svg>`
  },
  {
    id: 'star-delta',
    name: 'Partida Estrela-Triângulo (Y–Δ)',
    objective: 'Reduzir a corrente de partida para ~33% iniciando em estrela (Y) e comutando para triângulo (Δ).',
    howItWorks: 'K1 e K3 fecham na partida; após tempo ajustado em KT1, K3 abre e K2 fecha com intertravamento de segurança.',
    whenToUse: 'Motores de 6 ou 12 pontas partindo a vazio ou com carga leve, cuja tensão Δ iguale a tensão da rede.',
    pros: 'Redução acentuada da corrente de partida com custo moderado.',
    cons: 'Torque de partida reduzido para ~33%; pico transitório na comutação.',
    components: 'Q1, K1 (Rede), K2 (Δ), K3 (Y), Temporizador KT1, F1, intertravamento K2/K3.',
    svg: `<svg viewBox="0 0 520 200" style="width:100%;max-width:560px;height:auto;display:block;" role="img" aria-label="Diagrama Estrela-Triângulo">
      <rect width="520" height="200" rx="10" fill="#12161C" stroke="#303A48"/>
      <rect x="24" y="34" width="144" height="62" rx="8" fill="#1A2028" stroke="#F5CB45"/><text x="96" y="60" fill="#F5CB45" font-family="monospace" font-size="12" font-weight="bold" text-anchor="middle">K1 (Rede)</text><text x="96" y="80" fill="#A0A7B2" font-family="monospace" font-size="10.5" text-anchor="middle">Terminais 1-2-3</text>
      <rect x="188" y="34" width="144" height="62" rx="8" fill="#1A2028" stroke="#60A5FA"/><text x="260" y="60" fill="#60A5FA" font-family="monospace" font-size="12" font-weight="bold" text-anchor="middle">K2 (Δ Regime)</text><text x="260" y="80" fill="#A0A7B2" font-family="monospace" font-size="10.5" text-anchor="middle">Terminais 6-4-5</text>
      <rect x="352" y="34" width="144" height="62" rx="8" fill="#1A2028" stroke="#34D399"/><text x="424" y="60" fill="#34D399" font-family="monospace" font-size="12" font-weight="bold" text-anchor="middle">K3 (Y Partida)</text><text x="424" y="80" fill="#A0A7B2" font-family="monospace" font-size="10.5" text-anchor="middle">Curto 4-5-6</text>
      <text x="260" y="132" fill="#F4F5F7" font-family="monospace" font-size="11" text-anchor="middle">Sequência: 1) K1 + K3 (I ≈ 33%)  →  2) KT1 abre K3  →  3) K1 + K2 (Δ)</text>
      <text x="260" y="164" fill="#F87171" font-family="monospace" font-size="10.5" text-anchor="middle">Intertravamento K2 ↔ K3 obrigatório • Ajuste F1 = 0,58 × In (na linha Δ)</text>
    </svg>`
  },
  {
    id: 'autotransformer',
    name: 'Partida Compensadora (Autotransformador)',
    objective: 'Aplicar tensão reduzida por taps (65% ou 80%) na partida, transferindo para tensão plena sem desligar o motor.',
    howItWorks: 'K2 e K3 alimentam o motor pelo tap reduzido; após KT1, K3 abre, K1 fecha em 100% Vn e K2 abre.',
    whenToUse: 'Motores de 3 pontas ou cargas de partida média/pesada onde Y–Δ não fornece torque suficiente.',
    pros: 'Compatível com motores de 3 pontas; torque superior à Y–Δ no tap 80%.',
    cons: 'Custo, peso e volume elevados; limite de partidas por hora.',
    components: 'Autotransformador trifásico (65%/80%), K1, K2, K3, KT1, F1.',
    svg: `<svg viewBox="0 0 520 190" style="width:100%;max-width:560px;height:auto;display:block;" role="img" aria-label="Diagrama Partida Compensadora">
      <rect width="520" height="190" rx="10" fill="#12161C" stroke="#303A48"/>
      <text x="28" y="54" fill="#34D399" font-family="monospace" font-size="12" font-weight="bold">1. Partida: K2 + K3 fechados → Tap 65% ou 80% da tensão nominal</text>
      <text x="28" y="98" fill="#60A5FA" font-family="monospace" font-size="12" font-weight="bold">2. Transição: KT1 abre K3 → Autotransformador atua como reatância</text>
      <text x="28" y="142" fill="#F5CB45" font-family="monospace" font-size="12" font-weight="bold">3. Regime: K1 fecha (100% Vn) → K2 abre isolando o autotransformador</text>
    </svg>`
  },
  {
    id: 'soft-starter',
    name: 'Partida com Soft-Starter',
    objective: 'Aceleração e desaceleração suaves por controle de tensão via tiristores (SCRs).',
    howItWorks: 'Rampa de tensão crescente na partida com limitação de corrente; contator de bypass assume em regime nominal.',
    whenToUse: 'Bombas centrífugas (evita golpe de aríete), compressores, ventiladores e esteiras.',
    pros: 'Sem trancos mecânicos, proteções eletrônicas integradas, parada suave.',
    cons: 'Não varia a velocidade em regime permanente.',
    components: 'Proteção ultrarrápida, Soft-Starter (SCR + Bypass), comando/IHM.',
    svg: `<svg viewBox="0 0 520 180" style="width:100%;max-width:560px;height:auto;display:block;" role="img" aria-label="Diagrama Soft-Starter">
      <rect width="520" height="180" rx="10" fill="#12161C" stroke="#303A48"/>
      <rect x="28" y="48" width="110" height="50" rx="8" fill="#1A2028" stroke="#60A5FA"/><text x="83" y="78" fill="#F4F5F7" font-family="monospace" font-size="12" text-anchor="middle">Rede 3~</text>
      <rect x="180" y="48" width="160" height="50" rx="8" fill="#1A2028" stroke="#F5CB45"/><text x="260" y="70" fill="#F5CB45" font-family="monospace" font-size="12" font-weight="bold" text-anchor="middle">Soft-Starter</text><text x="260" y="88" fill="#A0A7B2" font-family="monospace" font-size="10" text-anchor="middle">SCR + Bypass</text>
      <rect x="382" y="48" width="110" height="50" rx="8" fill="#1A2028" stroke="#34D399"/><text x="437" y="78" fill="#34D399" font-family="monospace" font-size="12" font-weight="bold" text-anchor="middle">Motor 3~</text>
      <line x1="138" y1="73" x2="180" y2="73" stroke="#F4F5F7" stroke-width="2.5"/><line x1="340" y1="73" x2="382" y2="73" stroke="#F4F5F7" stroke-width="2.5"/>
      <text x="260" y="140" fill="#A0A7B2" font-family="monospace" font-size="11" text-anchor="middle">Rampa de tensão (V↑ / V↓) • Limitação de corrente • Bypass em regime</text>
    </svg>`
  },
  {
    id: 'vfd',
    name: 'Partida com Inversor de Frequência (VFD)',
    objective: 'Controlar partida, velocidade e torque continuamente variando frequência e tensão (PWM).',
    howItWorks: 'Retifica a rede CA para barramento CC e sintetiza saída trifásica PWM com controle escalar V/f ou vetorial.',
    whenToUse: 'Controle contínuo de rotação, alto torque desde baixa RPM e economia energética.',
    pros: 'Corrente de partida muito baixa (~1–1,5× In), reversão eletrônica e controle de velocidade.',
    cons: 'Maior custo; gera harmônicas e exige aterramento/cabos adequados.',
    components: 'Proteção de entrada, Inversor (VFD), filtro/reator (quando aplicável), aterramento dedicado.',
    svg: `<svg viewBox="0 0 520 180" style="width:100%;max-width:560px;height:auto;display:block;" role="img" aria-label="Diagrama Inversor de Frequência">
      <rect width="520" height="180" rx="10" fill="#12161C" stroke="#303A48"/>
      <rect x="28" y="48" width="100" height="50" rx="8" fill="#1A2028" stroke="#60A5FA"/><text x="78" y="78" fill="#F4F5F7" font-family="monospace" font-size="11.5" text-anchor="middle">CA 60 Hz</text>
      <rect x="164" y="48" width="192" height="50" rx="8" fill="#1A2028" stroke="#F5CB45"/><text x="260" y="70" fill="#F5CB45" font-family="monospace" font-size="12" font-weight="bold" text-anchor="middle">VFD (Retif.→CC→IGBT)</text><text x="260" y="88" fill="#A0A7B2" font-family="monospace" font-size="10" text-anchor="middle">Saída PWM (f e V variáveis)</text>
      <rect x="392" y="48" width="100" height="50" rx="8" fill="#1A2028" stroke="#34D399"/><text x="442" y="78" fill="#34D399" font-family="monospace" font-size="12" font-weight="bold" text-anchor="middle">Motor 3~</text>
      <line x1="128" y1="73" x2="164" y2="73" stroke="#F4F5F7" stroke-width="2.5"/><line x1="356" y1="73" x2="392" y2="73" stroke="#F4F5F7" stroke-width="2.5"/>
      <text x="260" y="140" fill="#A0A7B2" font-family="monospace" font-size="11" text-anchor="middle">Corrente de partida controlada (1–1,5× In) • Controle contínuo de RPM</text>
    </svg>`
  }
];

export function renderMotorClosuresSection(el) {
  const loc = getLocale();
  const warn = loc === 'en-US'
    ? 'Electrical Safety (NR-10 / ABNT NBR 5410): Educational reference only. Always verify the motor nameplate and manufacturer manual, and perform lockout/tagout and zero-voltage verification before any work.'
    : loc === 'es-ES'
      ? 'Seguridad Eléctrica (NR-10 / ABNT NBR 5410): Contenido educativo de apoyo. Verifica siempre la placa del motor y el manual del fabricante, aplicando bloqueo y verificación de ausencia de tensión.'
      : 'Segurança Elétrica (NR-10 / ABNT NBR 5410): Conteúdo educacional de apoio. A ligação definitiva depende sempre da placa de identificação e do manual do fabricante. Execute desenergização, bloqueio e verificação de ausência de tensão antes de qualquer intervenção.';

  el.innerHTML = `
    <div class="alert alert-warning" style="margin-top:0; margin-bottom:18px;">
      <strong>NR-10:</strong> ${escapeHtml(warn)}
    </div>
    <div style="display:grid; gap:18px;">
      ${MOTOR_CLOSURES.map((c) => `
        <section class="panel">
          <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px; margin-bottom:12px;">
            <h3 style="margin:0;">${escapeHtml(c.name)}</h3>
            <span class="badge badge-reference">${c.leads} pontas • ${escapeHtml(c.connection)}</span>
          </div>
          <div style="margin:12px 0;">${c.svg}</div>
          <div class="table-meta-bar">
            <span><strong>Terminais:</strong> <span class="mono">${escapeHtml(c.terminals)}</span></span>
            <span><strong>Tensão:</strong> ${escapeHtml(c.typicalVoltage)}</span>
          </div>
          <p class="text-sm text-secondary" style="margin:6px 0;"><strong>Princípio:</strong> ${escapeHtml(c.principle)}</p>
          <p class="text-sm text-secondary" style="margin:6px 0;"><strong>Aplicação:</strong> ${escapeHtml(c.application)}</p>
          <p class="text-xs text-muted" style="margin:0;"><strong>Cuidados:</strong> ${escapeHtml(c.notes)}</p>
        </section>
      `).join('')}
    </div>
  `;
}

export function renderMotorStartersSection(el) {
  const loc = getLocale();
  const warn = loc === 'en-US'
    ? 'Technical Responsibility (NR-10): Diagrams illustrate power and control principles for educational reference and do not replace executive engineering design or licensed professional validation.'
    : loc === 'es-ES'
      ? 'Responsabilidad Técnica (NR-10): Los diagramas ilustran principios didácticos de potencia y mando; no sustituyen el proyecto ejecutivo ni la validación por profesional habilitado.'
      : 'Responsabilidade Técnica (NR-10): Os diagramas abaixo são didáticos e ilustram princípios de potência e comando. Não substituem projeto executivo, dimensionamento de proteções nem validação por profissional habilitado (CREA/CFT).';

  el.innerHTML = `
    <div class="alert alert-warning" style="margin-top:0; margin-bottom:18px;">
      <strong>NR-10:</strong> ${escapeHtml(warn)}
    </div>

    <section class="panel" style="margin-bottom:18px;">
      <h3 style="margin-top:0;">Comparação Rápida entre Partidas de Motores (Valores de Referência)</h3>
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr><th>Partida</th><th>Corrente de Partida</th><th>Torque de Partida</th><th>Complexidade / Custo</th><th>Aplicação Principal</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>Direta (DOL)</strong></td><td>100% (6–8× In)</td><td>100%</td><td>Baixa / Baixo</td><td>Pequena/média potência</td></tr>
            <tr><td><strong>Direta c/ Reversão</strong></td><td>100% (6–8× In)</td><td>100%</td><td>Baixa–Média</td><td>Cargas reversíveis</td></tr>
            <tr><td><strong>Estrela–Triângulo</strong></td><td>~33%</td><td>~33%</td><td>Média</td><td>Partida a vazio / carga leve (6 ou 12 pontas)</td></tr>
            <tr><td><strong>Compensadora</strong></td><td>~42% a 64% (tap 65/80%)</td><td>~42% a 64%</td><td>Média–Alta</td><td>Motores 3 pontas / carga média</td></tr>
            <tr><td><strong>Soft-Starter</strong></td><td>Limitável (2–4× In)</td><td>Controlado por V</td><td>Média–Alta</td><td>Bombas, ventiladores, partidas suaves</td></tr>
            <tr><td><strong>Inversor (VFD)</strong></td><td>~100–150% In</td><td>Alto desde baixa RPM</td><td>Alta</td><td>Controle contínuo de velocidade e economia</td></tr>
          </tbody>
        </table>
      </div>
    </section>

    <div style="display:grid; gap:18px;">
      ${MOTOR_STARTERS.map((s) => `
        <section class="panel">
          <h3 style="margin:0 0 8px; color:var(--accent);">${escapeHtml(s.name)}</h3>
          <p class="text-sm" style="margin:0 0 10px;"><strong>Objetivo:</strong> ${escapeHtml(s.objective)}</p>
          <div style="margin:12px 0;">${s.svg}</div>
          <p class="text-sm text-secondary" style="margin:6px 0;"><strong>Funcionamento:</strong> ${escapeHtml(s.howItWorks)}</p>
          <p class="text-sm text-secondary" style="margin:6px 0;"><strong>Quando utilizar:</strong> ${escapeHtml(s.whenToUse)}</p>
          <div class="result-grid" style="margin-top:10px;">
            <div class="result-metric"><div class="result-metric-label">Vantagens</div><div class="text-xs" style="margin-top:4px;">${escapeHtml(s.pros)}</div></div>
            <div class="result-metric"><div class="result-metric-label">Limitações</div><div class="text-xs" style="margin-top:4px;">${escapeHtml(s.cons)}</div></div>
            <div class="result-metric"><div class="result-metric-label">Componentes</div><div class="text-xs" style="margin-top:4px;">${escapeHtml(s.components)}</div></div>
          </div>
        </section>
      `).join('')}
    </div>
  `;
}
