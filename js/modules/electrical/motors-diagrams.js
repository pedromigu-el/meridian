// MERIDIAN Electrical — Motor Closures & Motor Starters (Technical Reference + Vector SVG Diagrams)
import { escapeHtml } from '../../core/utils.js';

export const MOTOR_CLOSURES = [
  {
    id: '6p-delta',
    name: '6 Pontas — Triângulo (Δ) — Menor Tensão',
    leads: 6,
    connection: 'Triângulo (Δ)',
    typicalVoltage: '220 V (em motor 220/380 V) ou 380 V (em motor 380/660 V)',
    terminals: 'L1: 1+6 | L2: 2+4 | L3: 3+5',
    application: 'Alimentação na menor tensão nominal da placa do motor.',
    notes: 'Cada enrolamento recebe a tensão de linha (VL). Verificar sempre a placa do fabricante (ex.: IEC 60034-8 / ABNT NBR 17094).',
    svg: `<svg viewBox="0 0 360 190" style="width:100%;max-width:440px;height:auto;" role="img" aria-label="Diagrama 6 pontas triângulo">
      <rect width="360" height="190" rx="8" fill="#12161C" stroke="#303A48"/>
      <text x="16" y="24" fill="#F5CB45" font-size="12" font-family="monospace" font-weight="bold">6 PONTAS — TRIÂNGULO (Δ)</text>
      <g stroke="#F5CB45" stroke-width="2" fill="none">
        <line x1="80" y1="55" x2="80" y2="125"/><line x1="180" y1="55" x2="180" y2="125"/><line x1="280" y1="55" x2="280" y2="125"/>
      </g>
      <g stroke="#60A5FA" stroke-width="2">
        <line x1="80" y1="35" x2="80" y2="55"/><line x1="180" y1="35" x2="180" y2="55"/><line x1="280" y1="35" x2="280" y2="55"/>
      </g>
      <g fill="#222933" stroke="#F4F5F7" stroke-width="1.5">
        <circle cx="80" cy="65" r="14"/><circle cx="180" cy="65" r="14"/><circle cx="280" cy="65" r="14"/>
        <circle cx="80" cy="125" r="14"/><circle cx="180" cy="125" r="14"/><circle cx="280" cy="125" r="14"/>
      </g>
      <g fill="#F4F5F7" font-family="monospace" font-size="12" text-anchor="middle" font-weight="bold">
        <text x="80" y="69">1</text><text x="180" y="69">2</text><text x="280" y="69">3</text>
        <text x="80" y="129">6</text><text x="180" y="129">4</text><text x="280" y="129">5</text>
        <text x="80" y="45" fill="#60A5FA">L1</text><text x="180" y="45" fill="#60A5FA">L2</text><text x="280" y="45" fill="#60A5FA">L3</text>
      </g>
      <text x="180" y="172" fill="#A0A7B2" font-size="11" font-family="monospace" text-anchor="middle">Pontes verticais: (1-6) (2-4) (3-5)</text>
    </svg>`
  },
  {
    id: '6p-star',
    name: '6 Pontas — Estrela (Y) — Maior Tensão',
    leads: 6,
    connection: 'Estrela (Y)',
    typicalVoltage: '380 V (em motor 220/380 V) ou 660 V (em motor 380/660 V)',
    terminals: 'L1: 1 | L2: 2 | L3: 3 | Fechamento estrela: 4+5+6',
    application: 'Alimentação na maior tensão nominal da placa ou estágio inicial da partida estrela-triângulo.',
    notes: 'Cada enrolamento recebe VL / √3. Corrente de linha reduzida por √3 em relação ao triângulo.',
    svg: `<svg viewBox="0 0 360 190" style="width:100%;max-width:440px;height:auto;" role="img" aria-label="Diagrama 6 pontas estrela">
      <rect width="360" height="190" rx="8" fill="#12161C" stroke="#303A48"/>
      <text x="16" y="24" fill="#F5CB45" font-size="12" font-family="monospace" font-weight="bold">6 PONTAS — ESTRELA (Y)</text>
      <line x1="80" y1="125" x2="280" y2="125" stroke="#34D399" stroke-width="3"/>
      <g stroke="#60A5FA" stroke-width="2">
        <line x1="80" y1="35" x2="80" y2="55"/><line x1="180" y1="35" x2="180" y2="55"/><line x1="280" y1="35" x2="280" y2="55"/>
      </g>
      <g fill="#222933" stroke="#F4F5F7" stroke-width="1.5">
        <circle cx="80" cy="65" r="14"/><circle cx="180" cy="65" r="14"/><circle cx="280" cy="65" r="14"/>
        <circle cx="80" cy="125" r="14"/><circle cx="180" cy="125" r="14"/><circle cx="280" cy="125" r="14"/>
      </g>
      <g fill="#F4F5F7" font-family="monospace" font-size="12" text-anchor="middle" font-weight="bold">
        <text x="80" y="69">1</text><text x="180" y="69">2</text><text x="280" y="69">3</text>
        <text x="80" y="129">4</text><text x="180" y="129">5</text><text x="280" y="129">6</text>
        <text x="80" y="45" fill="#60A5FA">L1</text><text x="180" y="45" fill="#60A5FA">L2</text><text x="280" y="45" fill="#60A5FA">L3</text>
      </g>
      <text x="180" y="172" fill="#34D399" font-size="11" font-family="monospace" text-anchor="middle">Ponto estrela comum: (4-5-6)</text>
    </svg>`
  },
  {
    id: '9p-yy-y',
    name: '9 Pontas — Estrela Paralelo (YY) / Estrela Série (Y)',
    leads: 9,
    connection: 'Estrela Paralelo (220 V) / Estrela Série (440 V)',
    typicalVoltage: '220 V (YY) ou 440 V (Y) — padrão NEMA/industrial',
    terminals: 'YY (220V): L1(1+7), L2(2+8), L3(3+9), comum(4+5+6) | Y (440V): L1(1), L2(2), L3(3), séries(4-7)(5-8)(6-9)',
    application: 'Motores de dupla tensão em relação 1:2 (220/440 V) com ponto estrela interno fechado.',
    notes: 'Motores de 9 pontas não permitem partida estrela-triângulo convencional por terem o fechamento interno fixo.',
    svg: `<svg viewBox="0 0 360 190" style="width:100%;max-width:440px;height:auto;" role="img" aria-label="Diagrama 9 pontas estrela série e paralelo">
      <rect width="360" height="190" rx="8" fill="#12161C" stroke="#303A48"/>
      <text x="16" y="24" fill="#F5CB45" font-size="12" font-family="monospace" font-weight="bold">9 PONTAS — ESTRELA SÉRIE (Y) / PARALELO (YY)</text>
      <rect x="16" y="42" width="156" height="128" rx="6" fill="#1A2028" stroke="#303A48"/>
      <text x="94" y="62" fill="#34D399" font-size="11" font-family="monospace" text-anchor="middle" font-weight="bold">YY (Menor Tensão)</text>
      <text x="94" y="88" fill="#F4F5F7" font-size="11" font-family="monospace" text-anchor="middle">L1: 1 + 7</text>
      <text x="94" y="108" fill="#F4F5F7" font-size="11" font-family="monospace" text-anchor="middle">L2: 2 + 8</text>
      <text x="94" y="128" fill="#F4F5F7" font-size="11" font-family="monospace" text-anchor="middle">L3: 3 + 9</text>
      <text x="94" y="152" fill="#F5CB45" font-size="10" font-family="monospace" text-anchor="middle">Fechar: 4 + 5 + 6</text>
      <rect x="188" y="42" width="156" height="128" rx="6" fill="#1A2028" stroke="#303A48"/>
      <text x="266" y="62" fill="#60A5FA" font-size="11" font-family="monospace" text-anchor="middle" font-weight="bold">Y (Maior Tensão)</text>
      <text x="266" y="88" fill="#F4F5F7" font-size="11" font-family="monospace" text-anchor="middle">L1: 1 | L2: 2 | L3: 3</text>
      <text x="266" y="114" fill="#F5CB45" font-size="11" font-family="monospace" text-anchor="middle">Série: (4-7)</text>
      <text x="266" y="134" fill="#F5CB45" font-size="11" font-family="monospace" text-anchor="middle">Série: (5-8)</text>
      <text x="266" y="154" fill="#F5CB45" font-size="11" font-family="monospace" text-anchor="middle">Série: (6-9)</text>
    </svg>`
  },
  {
    id: '12p-multi',
    name: '12 Pontas — Múltiplas Tensões (ΔΔ / YY / Δ / Y)',
    leads: 12,
    connection: '220 V (ΔΔ) | 380 V (YY) | 440 V (Δ) | 760 V (Y)',
    typicalVoltage: '220 / 380 / 440 / 760 V (padrão industrial brasileiro)',
    terminals: '220V(ΔΔ): L1(1+6+7+12), L2(2+4+8+10), L3(3+5+9+11) | 380V(YY): L1(1+7), L2(2+8), L3(3+9), N(4+5+6+10+11+12) | 440V(Δ): L1(1+12), L2(2+10), L3(3+11), séries(4-7)(5-8)(6-9)',
    application: 'Máxima flexibilidade em plantas industriais e permite partida estrela-triângulo em 220 V, 380 V ou 440 V.',
    notes: 'Confirmar numeração dos 12 cabos na tampa da caixa de ligação antes de energizar.',
    svg: `<svg viewBox="0 0 360 190" style="width:100%;max-width:440px;height:auto;" role="img" aria-label="Diagrama 12 pontas">
      <rect width="360" height="190" rx="8" fill="#12161C" stroke="#303A48"/>
      <text x="16" y="24" fill="#F5CB45" font-size="12" font-family="monospace" font-weight="bold">12 PONTAS — 220 / 380 / 440 V</text>
      <g font-family="monospace" font-size="10.5" fill="#F4F5F7">
        <text x="18" y="54" fill="#34D399" font-weight="bold">220V (ΔΔ): L1[1,6,7,12]  L2[2,4,8,10]  L3[3,5,9,11]</text>
        <text x="18" y="88" fill="#60A5FA" font-weight="bold">380V (YY): L1[1,7]  L2[2,8]  L3[3,9]</text>
        <text x="18" y="104" fill="#A0A7B2">           Estrela comum: [4,5,6,10,11,12]</text>
        <text x="18" y="138" fill="#F5CB45" font-weight="bold">440V (Δ):  L1[1,12]  L2[2,10]  L3[3,11]</text>
        <text x="18" y="154" fill="#A0A7B2">           Séries isoladas: [4-7] [5-8] [6-9]</text>
      </g>
    </svg>`
  },
  {
    id: 'dahlander',
    name: 'Motor Dahlander (2 Velocidades — Relação 1:2)',
    leads: 6,
    connection: 'Triângulo (Δ — Baixa Rotação) / Dupla Estrela (YY — Alta Rotação)',
    typicalVoltage: 'Tensão única (ex.: 220 V ou 380 V, 4/2 polos ou 8/4 polos)',
    terminals: 'Baixa (Δ): L1(1U), L2(1V), L3(1W), 2U/2V/2W abertos | Alta (YY): L1(2U), L2(2V), L3(2W), curto(1U+1V+1W)',
    application: 'Tornos, furadeiras industriais, ventiladores e bombas que exigem duas velocidades fixas.',
    notes: 'Requer contatores com intertravamento elétrico e mecânico rigoroso para evitar curto-circuito entre baixa e alta velocidade.',
    svg: `<svg viewBox="0 0 360 190" style="width:100%;max-width:440px;height:auto;" role="img" aria-label="Diagrama motor Dahlander">
      <rect width="360" height="190" rx="8" fill="#12161C" stroke="#303A48"/>
      <text x="16" y="24" fill="#F5CB45" font-size="12" font-family="monospace" font-weight="bold">MOTOR DAHLANDER (2 VELOCIDADES)</text>
      <rect x="16" y="44" width="156" height="124" rx="6" fill="#1A2028" stroke="#303A48"/>
      <text x="94" y="66" fill="#60A5FA" font-size="11" font-family="monospace" text-anchor="middle" font-weight="bold">Baixa Rotação (Δ)</text>
      <text x="94" y="96" fill="#F4F5F7" font-size="11" font-family="monospace" text-anchor="middle">Rede em: 1U, 1V, 1W</text>
      <text x="94" y="122" fill="#A0A7B2" font-size="10" font-family="monospace" text-anchor="middle">2U, 2V, 2W abertos</text>
      <rect x="188" y="44" width="156" height="124" rx="6" fill="#1A2028" stroke="#303A48"/>
      <text x="266" y="66" fill="#34D399" font-size="11" font-family="monospace" text-anchor="middle" font-weight="bold">Alta Rotação (YY)</text>
      <text x="266" y="96" fill="#F4F5F7" font-size="11" font-family="monospace" text-anchor="middle">Rede em: 2U, 2V, 2W</text>
      <text x="266" y="122" fill="#F5CB45" font-size="10" font-family="monospace" text-anchor="middle">Curto: 1U + 1V + 1W</text>
    </svg>`
  }
];

export const MOTOR_STARTERS = [
  {
    id: 'dol',
    name: 'Partida Direta (DOL)',
    objective: 'Acionar o motor diretamente à tensão nominal da rede com simplicidade e torque máximo de partida.',
    howItWorks: 'Ao pressionar S1, a bobina K1 energiza, fecha os contatos de potência ligando L1-L2-L3 ao motor e mantém-se selada pelo contato auxiliar 13-14 até S0 ou o relé térmico F1 atuar.',
    whenToUse: 'Motores de pequena/média potência (tipicamente até 5–7,5 CV, conforme norma da concessionária local) onde a corrente de partida não provoca queda excessiva na rede.',
    pros: 'Baixo custo, simplicidade, torque de partida integral (100%).',
    cons: 'Pico elevado de corrente na partida (tipicamente 6× a 8× In).',
    components: 'Disjuntor motor (Q1), Contator (K1), Relé térmico (F1), Botoeiras (S0 NF, S1 NA).',
    svg: `<svg viewBox="0 0 420 200" style="width:100%;max-width:520px;height:auto;" role="img" aria-label="Diagrama Partida Direta">
      <rect width="420" height="200" rx="8" fill="#12161C" stroke="#303A48"/>
      <text x="14" y="22" fill="#F5CB45" font-size="11" font-family="monospace" font-weight="bold">POTÊNCIA (L1/L2/L3)</text>
      <text x="235" y="22" fill="#60A5FA" font-size="11" font-family="monospace" font-weight="bold">COMANDO (24V / 220V)</text>
      <line x1="210" y1="12" x2="210" y2="188" stroke="#303A48" stroke-dasharray="4 4"/>
      <g stroke="#F4F5F7" stroke-width="1.8" fill="none">
        <line x1="55" y1="35" x2="55" y2="145"/><line x1="100" y1="35" x2="100" y2="145"/><line x1="145" y1="35" x2="145" y2="145"/>
      </g>
      <rect x="42" y="50" width="116" height="22" rx="4" fill="#222933" stroke="#F5CB45"/><text x="100" y="65" fill="#F5CB45" font-size="10" font-family="monospace" text-anchor="middle">Q1 (Disjuntor)</text>
      <rect x="42" y="82" width="116" height="22" rx="4" fill="#222933" stroke="#60A5FA"/><text x="100" y="97" fill="#F4F5F7" font-size="10" font-family="monospace" text-anchor="middle">K1 (Contator)</text>
      <rect x="42" y="114" width="116" height="22" rx="4" fill="#222933" stroke="#F87171"/><text x="100" y="129" fill="#F87171" font-size="10" font-family="monospace" text-anchor="middle">F1 (Relé Térm.)</text>
      <circle cx="100" cy="166" r="20" fill="#1A2028" stroke="#34D399" stroke-width="2"/><text x="100" y="170" fill="#34D399" font-size="12" font-family="monospace" text-anchor="middle" font-weight="bold">M 3~</text>
      <g font-family="monospace" font-size="10" fill="#F4F5F7">
        <text x="235" y="54">F1 (95-96 NF) → S0 (Desliga NF)</text>
        <text x="235" y="80">→ [ S1 (Liga NA) || K1 (13-14 Selo) ]</text>
        <text x="235" y="106">→ Bobina K1 (A1–A2)</text>
        <text x="235" y="140" fill="#A0A7B2">Sinalização: H1 (Ligado), H2 (Falha F1)</text>
      </g>
    </svg>`
  },
  {
    id: 'dol-rev',
    name: 'Partida Direta com Reversão',
    objective: 'Permitir acionamento nos dois sentidos de giro (horário e anti-horário) invertendo duas fases.',
    howItWorks: 'K1 alimenta L1-L2-L3 em sequência direta; K2 inverte duas fases (ex.: L1 e L3). Contatos NF auxiliares de K1 e K2 impedem que ambos fechem simultaneamente.',
    whenToUse: 'Pontes rolantes, esteiras reversíveis, elevadores de carga e portões industriais.',
    pros: 'Reversão rápida e confiável.',
    cons: 'Exige intertravamento elétrico e mecânico obrigatório para evitar curto-circuito entre fases.',
    components: 'Disjuntor (Q1), Contatores K1 e K2 (com intertravamento), Relé térmico (F1), Botoeiras S0, S1 (Hor.), S2 (Anti-hor.).',
    svg: `<svg viewBox="0 0 420 185" style="width:100%;max-width:520px;height:auto;" role="img" aria-label="Diagrama Partida com Reversão">
      <rect width="420" height="185" rx="8" fill="#12161C" stroke="#303A48"/>
      <text x="16" y="24" fill="#F5CB45" font-size="11.5" font-family="monospace" font-weight="bold">PARTIDA DIRETA COM REVERSÃO (INTERTRAVAMENTO K1/K2)</text>
      <rect x="20" y="42" width="170" height="54" rx="6" fill="#222933" stroke="#34D399"/><text x="105" y="64" fill="#34D399" font-size="11" font-family="monospace" text-anchor="middle" font-weight="bold">K1 (Horário)</text><text x="105" y="82" fill="#A0A7B2" font-size="10" font-family="monospace" text-anchor="middle">L1→U | L2→V | L3→W</text>
      <rect x="230" y="42" width="170" height="54" rx="6" fill="#222933" stroke="#60A5FA"/><text x="315" y="64" fill="#60A5FA" font-size="11" font-family="monospace" text-anchor="middle" font-weight="bold">K2 (Anti-Horário)</text><text x="315" y="82" fill="#A0A7B2" font-size="10" font-family="monospace" text-anchor="middle">L3→U | L2→V | L1→W</text>
      <line x1="190" y1="69" x2="230" y2="69" stroke="#F87171" stroke-width="2" stroke-dasharray="4 2"/>
      <text x="210" y="122" fill="#F87171" font-size="10.5" font-family="monospace" text-anchor="middle" font-weight="bold">Intertravamento Elétrico (K1 NF em K2 / K2 NF em K1) + Mecânico</text>
      <text x="210" y="150" fill="#A0A7B2" font-size="10" font-family="monospace" text-anchor="middle">Proteção: Q1 + Relé Térmico F1 (95-96) + Parada S0 antes de inverter</text>
    </svg>`
  },
  {
    id: 'star-delta',
    name: 'Partida Estrela-Triângulo (Y–Δ)',
    objective: 'Reduzir a corrente de partida para ~1/3 (33%) em relação à partida direta, iniciando em estrela (Y) e comutando para triângulo (Δ).',
    howItWorks: 'Na partida, K1 (rede) e K3 (estrela) fecham. Após o tempo ajustado no temporizador KT1 (~70–85% da rotação nominal), K3 abre e K2 (triângulo) fecha com breve intervalo de segurança.',
    whenToUse: 'Motores com 6 ou 12 pontas cuja tensão de triângulo coincida com a tensão da rede (ex.: motor 220/380 V em rede 220 V), partindo a vazio ou com carga leve.',
    pros: 'Redução acentuada da corrente de partida (~33% da direta) e custo moderado.',
    cons: 'Torque de partida também cai para ~33% (inadequado para partidas pesadas); gera pico transitório na comutação.',
    components: 'Q1, K1 (Rede), K2 (Triângulo), K3 (Estrela), Temporizador KT1, F1, intertravamento K2/K3.',
    svg: `<svg viewBox="0 0 420 190" style="width:100%;max-width:520px;height:auto;" role="img" aria-label="Diagrama Partida Estrela-Triângulo">
      <rect width="420" height="190" rx="8" fill="#12161C" stroke="#303A48"/>
      <text x="16" y="24" fill="#F5CB45" font-size="11.5" font-family="monospace" font-weight="bold">ESTRELA–TRIÂNGULO (K1 + K3 → KT1 → K1 + K2)</text>
      <rect x="20" y="45" width="110" height="50" rx="6" fill="#222933" stroke="#F5CB45"/><text x="75" y="67" fill="#F5CB45" font-size="11" font-family="monospace" text-anchor="middle" font-weight="bold">K1 (Rede)</text><text x="75" y="83" fill="#A0A7B2" font-size="9.5" font-family="monospace" text-anchor="middle">Terminais 1-2-3</text>
      <rect x="155" y="45" width="110" height="50" rx="6" fill="#222933" stroke="#60A5FA"/><text x="210" y="67" fill="#60A5FA" font-size="11" font-family="monospace" text-anchor="middle" font-weight="bold">K2 (Δ Regime)</text><text x="210" y="83" fill="#A0A7B2" font-size="9.5" font-family="monospace" text-anchor="middle">Terminais 6-4-5</text>
      <rect x="290" y="45" width="110" height="50" rx="6" fill="#222933" stroke="#34D399"/><text x="345" y="67" fill="#34D399" font-size="11" font-family="monospace" text-anchor="middle" font-weight="bold">K3 (Y Partida)</text><text x="345" y="83" fill="#A0A7B2" font-size="9.5" font-family="monospace" text-anchor="middle">Curto 4-5-6</text>
      <text x="210" y="126" fill="#F4F5F7" font-size="10.5" font-family="monospace" text-anchor="middle">Sequência: 1) Fecha K1+K3 (I ≈ 33%)  →  2) KT1 abre K3  →  3) Fecha K2 (Δ)</text>
      <text x="210" y="152" fill="#F87171" font-size="10" font-family="monospace" text-anchor="middle">Obrigatório: Intertravamento K2 ↔ K3 | Relé F1 ajustado em 0,58 × In (se na linha Δ)</text>
    </svg>`
  },
  {
    id: 'autotransformer',
    name: 'Partida Compensadora (Autotransformador)',
    objective: 'Reduzir tensão e corrente de partida utilizando taps de um autotransformador trifásico (geralmente 65% ou 80%) sem desligar o motor na transição.',
    howItWorks: 'Na partida, o autotransformador aplica tensão reduzida (ex.: 65% → corrente reduzida para ~42%). Após temporização, a chave transfere o motor para tensão plena.',
    whenToUse: 'Motores de maior potência que partem com carga média/alta ou motores com apenas 3 pontas acessíveis.',
    pros: 'Funciona em motores de 3 pontas; melhor torque que estrela-triângulo no tap 80%.',
    cons: 'Custo, peso e volume elevados do autotransformador; número limitado de partidas por hora.',
    components: 'Autotransformador trifásico (taps 65%/80%), Contatores K1, K2, K3, Temporizador KT1, Relé térmico F1.',
    svg: `<svg viewBox="0 0 420 170" style="width:100%;max-width:520px;height:auto;" role="img" aria-label="Diagrama Partida Compensadora">
      <rect width="420" height="170" rx="8" fill="#12161C" stroke="#303A48"/>
      <text x="16" y="24" fill="#F5CB45" font-size="11.5" font-family="monospace" font-weight="bold">PARTIDA COMPENSADORA (AUTOTRANSFORMADOR)</text>
      <text x="20" y="60" fill="#34D399" font-size="11" font-family="monospace">Estágio 1 (Partida): K2 + K3 fechados → Tensão reduzida (Tap 65% / 80%)</text>
      <text x="20" y="92" fill="#60A5FA" font-size="11" font-family="monospace">Estágio 2 (Transição): KT1 abre K3 → Autotransformador em série</text>
      <text x="20" y="124" fill="#F5CB45" font-size="11" font-family="monospace">Estágio 3 (Regime): K1 fecha (100% Vn) → K2 abre</text>
    </svg>`
  },
  {
    id: 'soft-starter',
    name: 'Partida com Soft-Starter',
    objective: 'Proporcionar aceleração e desaceleração suaves controlando o ângulo de disparo de tiristores (SCRs), eliminando golpes mecânicos e picos bruscos.',
    howItWorks: 'Aplica rampa crescente de tensão (ex.: 30% a 100%) e/ou limitação de corrente durante a partida; após atingir regime nominal, um contator de bypass interno/externo reduz perdas térmicas.',
    whenToUse: 'Bombas centrífugas (evita golpe de aríete), compressores, esteiras e ventiladores de média/alta potência.',
    pros: 'Partida e parada suaves, proteções eletrônicas integradas, sem trancos mecânicos.',
    cons: 'Não varia a velocidade em regime permanente; requer cuidado com dissipação térmica.',
    components: 'Disjuntor/Fusíveis ultrarrápidos, Soft-Starter, Contator de bypass (quando externo), Comando/IHM.',
    svg: `<svg viewBox="0 0 420 170" style="width:100%;max-width:520px;height:auto;" role="img" aria-label="Diagrama Soft-Starter">
      <rect width="420" height="170" rx="8" fill="#12161C" stroke="#303A48"/>
      <text x="16" y="24" fill="#F5CB45" font-size="11.5" font-family="monospace" font-weight="bold">SOFT-STARTER (CONTROLE DE TENSÃO POR TIRISTORES)</text>
      <rect x="24" y="48" width="90" height="44" rx="6" fill="#222933" stroke="#60A5FA"/><text x="69" y="74" fill="#F4F5F7" font-size="10.5" font-family="monospace" text-anchor="middle">Rede 3~</text>
      <rect x="148" y="48" width="124" height="44" rx="6" fill="#222933" stroke="#F5CB45"/><text x="210" y="67" fill="#F5CB45" font-size="10.5" font-family="monospace" text-anchor="middle" font-weight="bold">Soft-Starter</text><text x="210" y="82" fill="#A0A7B2" font-size="9" font-family="monospace" text-anchor="middle">SCR + Bypass</text>
      <rect x="306" y="48" width="90" height="44" rx="6" fill="#222933" stroke="#34D399"/><text x="351" y="74" fill="#34D399" font-size="10.5" font-family="monospace" text-anchor="middle" font-weight="bold">Motor 3~</text>
      <line x1="114" y1="70" x2="148" y2="70" stroke="#F4F5F7" stroke-width="2"/><line x1="272" y1="70" x2="306" y2="70" stroke="#F4F5F7" stroke-width="2"/>
      <text x="210" y="132" fill="#A0A7B2" font-size="10" font-family="monospace" text-anchor="middle">Rampa de aceleração (V↑) e desaceleração (V↓) • Proteção eletrônica</text>
    </svg>`
  },
  {
    id: 'vfd',
    name: 'Partida com Inversor de Frequência (VFD)',
    objective: 'Controlar tanto a partida quanto a velocidade e o torque em regime permanente variando frequência e tensão (relação V/f ou controle vetorial).',
    howItWorks: 'Retifica a rede CA para barramento CC e sintetiza uma saída trifásica PWM de frequência e tensão variáveis (ex.: 0 a 60 Hz+).',
    whenToUse: 'Aplicações com controle de velocidade, economia de energia em bombas/ventiladores, alto torque desde baixa rotação.',
    pros: 'Corrente de partida muito baixa (~1× a 1,5× In), torque controlado em toda faixa, reversão eletrônica e economia energética.',
    cons: 'Maior custo inicial; gera harmônicas e ruído eletromagnético (requer aterramento e cabos adequados).',
    components: 'Proteção de entrada, Inversor de Frequência (VFD), Filtro/Reator (quando aplicável), Aterramento dedicado.',
    svg: `<svg viewBox="0 0 420 170" style="width:100%;max-width:520px;height:auto;" role="img" aria-label="Diagrama Inversor de Frequência">
      <rect width="420" height="170" rx="8" fill="#12161C" stroke="#303A48"/>
      <text x="16" y="24" fill="#F5CB45" font-size="11.5" font-family="monospace" font-weight="bold">INVERSOR DE FREQUÊNCIA (VFD — PWM V/f OU VETORIAL)</text>
      <rect x="20" y="48" width="84" height="44" rx="6" fill="#222933" stroke="#60A5FA"/><text x="62" y="74" fill="#F4F5F7" font-size="10" font-family="monospace" text-anchor="middle">CA 60Hz</text>
      <rect x="128" y="48" width="164" height="44" rx="6" fill="#222933" stroke="#F5CB45"/><text x="210" y="67" fill="#F5CB45" font-size="10.5" font-family="monospace" text-anchor="middle" font-weight="bold">VFD (Retif.→CC→IGBT)</text><text x="210" y="82" fill="#A0A7B2" font-size="9" font-family="monospace" text-anchor="middle">Saída PWM (f e V variáveis)</text>
      <rect x="316" y="48" width="84" height="44" rx="6" fill="#222933" stroke="#34D399"/><text x="358" y="74" fill="#34D399" font-size="10" font-family="monospace" text-anchor="middle" font-weight="bold">Motor 3~</text>
      <line x1="104" y1="70" x2="128" y2="70" stroke="#F4F5F7" stroke-width="2"/><line x1="292" y1="70" x2="316" y2="70" stroke="#F4F5F7" stroke-width="2"/>
      <text x="210" y="132" fill="#A0A7B2" font-size="10" font-family="monospace" text-anchor="middle">Corrente de partida controlada (1–1,5× In) • Controle contínuo de RPM</text>
    </svg>`
  }
];

export function renderMotorClosuresSection(el) {
  el.innerHTML = `
    <div class="alert alert-warning" style="margin-top:0; margin-bottom:18px;">
      <strong>Segurança Elétrica (NR-10 / ABNT NBR 5410):</strong> Conteúdo educacional de apoio. A ligação definitiva depende sempre da placa de identificação e do manual do fabricante do motor. Execute desenergização, bloqueio e verificação de ausência de tensão antes de qualquer intervenção.
    </div>
    <div style="display:grid; gap:18px;">
      ${MOTOR_CLOSURES.map((c) => `
        <section class="panel">
          <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px; margin-bottom:10px;">
            <h3 style="margin:0;">${escapeHtml(c.name)}</h3>
            <span class="badge badge-reference">${c.leads} pontas • ${escapeHtml(c.connection)}</span>
          </div>
          <div style="margin:12px 0;">${c.svg}</div>
          <div class="table-meta-bar">
            <span><strong>Terminais:</strong> <span class="mono">${escapeHtml(c.terminals)}</span></span>
            <span><strong>Tensão típica:</strong> ${escapeHtml(c.typicalVoltage)}</span>
          </div>
          <p class="text-sm text-secondary" style="margin:6px 0;"><strong>Aplicação:</strong> ${escapeHtml(c.application)}</p>
          <p class="text-xs text-muted" style="margin:0;"><strong>Cuidados:</strong> ${escapeHtml(c.notes)}</p>
        </section>
      `).join('')}
    </div>
  `;
}

export function renderMotorStartersSection(el) {
  el.innerHTML = `
    <div class="alert alert-warning" style="margin-top:0; margin-bottom:18px;">
      <strong>Responsabilidade Técnica (NR-10):</strong> Os diagramas abaixo são didáticos e ilustram princípios de potência e comando. Não substituem projeto executivo, dimensionamento de proteções nem validação por profissional habilitado (CREA/CFT).
    </div>

    <!-- Comparador Rápido -->
    <section class="panel" style="margin-bottom:18px;">
      <h3 style="margin-top:0;">Comparação Rápida entre Partidas de Motores</h3>
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr><th>Partida</th><th>Corrente de Partida (Ref.)</th><th>Torque de Partida (Ref.)</th><th>Complexidade / Custo</th><th>Aplicação Principal</th></tr>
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
