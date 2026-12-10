// MERIDIAN Electrical — Motor Closures & Motor Starters (Clean Technical SVG Diagrams, 3 Locales)
import { escapeHtml } from '../../core/utils.js';
import { getLocale, L } from '../../core/i18n.js';

export function getMotorClosures(locale = null) {
  const loc = (pt, en, es) => L(pt, en, es, locale);

  return [
    {
      id: '6p-delta',
      name: loc(
        '6 Pontas — Triângulo (Δ) — Menor Tensão',
        '6-Lead — Delta (Δ) — Lower Voltage',
        '6 Bornes — Triángulo (Δ) — Menor Tensión'
      ),
      leads: 6,
      connection: loc('Triângulo (Δ)', 'Delta (Δ)', 'Triángulo (Δ)'),
      typicalVoltage: loc(
        '220 V (motor 220/380 V) ou 380 V (motor 380/660 V)',
        '220 V (220/380 V motor) or 380 V (380/660 V motor)',
        '220 V (motor 220/380 V) o 380 V (motor 380/660 V)'
      ),
      terminals: 'L1 → 1 + 6 | L2 → 2 + 4 | L3 → 3 + 5',
      principle: loc(
        'Cada bobina recebe diretamente a tensão de linha (VL), gerando a corrente de linha √3 vezes maior que a corrente de fase.',
        'Each winding receives the full line voltage (VL) directly, resulting in a line current √3 times greater than the phase current.',
        'Cada bobina recibe directamente la tensión de línea (VL), generando una corriente de línea √3 veces mayor que la corriente de fase.'
      ),
      application: loc(
        'Alimentação na menor tensão nominal indicada na placa do motor.',
        'Supply at the lower rated voltage indicated on the motor nameplate.',
        'Alimentación en la menor tensión nominal indicada en la placa del motor.'
      ),
      notes: loc(
        'Confirmar correspondência dos terminais na placa (IEC 60034-8 / ABNT NBR 17094).',
        'Confirm terminal numbering on the motor nameplate (IEC 60034-8 / ABNT NBR 17094).',
        'Confirmar la correspondencia de los bornes en la placa (IEC 60034-8 / ABNT NBR 17094).'
      ),
      svg: `<svg viewBox="0 0 460 220" style="width:100%;max-width:520px;height:auto;display:block;" role="img" aria-label="${escapeHtml(loc('Diagrama 6 pontas triângulo', '6-lead delta diagram', 'Diagrama de 6 bornes en triángulo'))}">
        <rect width="460" height="220" rx="10" fill="#12161C" stroke="#303A48"/>
        <g font-family="monospace" font-size="13" font-weight="bold" text-anchor="middle" fill="#60A5FA">
          <text x="115" y="32">L1</text><text x="230" y="32">L2</text><text x="345" y="32">L3</text>
        </g>
        <g stroke="#60A5FA" stroke-width="2.5">
          <line x1="115" y1="40" x2="115" y2="74"/><line x1="230" y1="40" x2="230" y2="74"/><line x1="345" y1="40" x2="345" y2="74"/>
        </g>
        <g stroke="#F5CB45" stroke-width="3">
          <line x1="115" y1="104" x2="115" y2="142"/><line x1="230" y1="104" x2="230" y2="142"/><line x1="345" y1="104" x2="345" y2="142"/>
        </g>
        <g fill="#222933" stroke="#F4F5F7" stroke-width="2">
          <circle cx="115" cy="90" r="15"/><circle cx="230" cy="90" r="15"/><circle cx="345" cy="90" r="15"/>
          <circle cx="115" cy="158" r="15"/><circle cx="230" cy="158" r="15"/><circle cx="345" cy="158" r="15"/>
        </g>
        <g fill="#F4F5F7" font-family="monospace" font-size="13" font-weight="bold" text-anchor="middle">
          <text x="115" y="95">1</text><text x="230" y="95">2</text><text x="345" y="95">3</text>
          <text x="115" y="163">6</text><text x="230" y="163">4</text><text x="345" y="163">5</text>
        </g>
        <text x="230" y="202" fill="#A0A7B2" font-family="monospace" font-size="11" text-anchor="middle">${escapeHtml(loc('Alimentação: L1(1-6)  •  L2(2-4)  •  L3(3-5)', 'Supply: L1(1-6)  •  L2(2-4)  •  L3(3-5)', 'Alimentación: L1(1-6)  •  L2(2-4)  •  L3(3-5)'))}</text>
      </svg>`
    },
    {
      id: '6p-star',
      name: loc(
        '6 Pontas — Estrela (Y) — Maior Tensão',
        '6-Lead — Star / Wye (Y) — Higher Voltage',
        '6 Bornes — Estrella (Y) — Mayor Tensión'
      ),
      leads: 6,
      connection: loc('Estrela (Y)', 'Star (Y)', 'Estrella (Y)'),
      typicalVoltage: loc(
        '380 V (motor 220/380 V) ou 660 V (motor 380/660 V)',
        '380 V (220/380 V motor) or 660 V (380/660 V motor)',
        '380 V (motor 220/380 V) o 660 V (motor 380/660 V)'
      ),
      terminals: loc(
        'L1 → 1 | L2 → 2 | L3 → 3 | Ponto estrela: 4 + 5 + 6',
        'L1 → 1 | L2 → 2 | L3 → 3 | Star point: 4 + 5 + 6',
        'L1 → 1 | L2 → 2 | L3 → 3 | Punto estrella: 4 + 5 + 6'
      ),
      principle: loc(
        'Os terminais 4, 5 e 6 formam o centro estrela; cada enrolamento recebe VL / √3.',
        'Terminals 4, 5, and 6 form the star (neutral) point; each winding receives VL / √3.',
        'Los bornes 4, 5 y 6 forman el punto estrella; cada devanado recibe VL / √3.'
      ),
      application: loc(
        'Alimentação na maior tensão nominal ou estágio inicial da partida estrela-triângulo.',
        'Supply at the higher rated voltage or initial stage of a star-delta starter.',
        'Alimentación en la mayor tensión nominal o etapa inicial del arranque estrella-triángulo.'
      ),
      notes: loc(
        'Isolar adequadamente a emenda do ponto estrela (4-5-6).',
        'Properly insulate the star point bridge (4-5-6).',
        'Aislar adecuadamente el puente del punto estrella (4-5-6).'
      ),
      svg: `<svg viewBox="0 0 460 220" style="width:100%;max-width:520px;height:auto;display:block;" role="img" aria-label="${escapeHtml(loc('Diagrama 6 pontas estrela', '6-lead star diagram', 'Diagrama de 6 bornes en estrella'))}">
        <rect width="460" height="220" rx="10" fill="#12161C" stroke="#303A48"/>
        <g font-family="monospace" font-size="13" font-weight="bold" text-anchor="middle" fill="#60A5FA">
          <text x="115" y="32">L1</text><text x="230" y="32">L2</text><text x="345" y="32">L3</text>
        </g>
        <g stroke="#60A5FA" stroke-width="2.5">
          <line x1="115" y1="40" x2="115" y2="74"/><line x1="230" y1="40" x2="230" y2="74"/><line x1="345" y1="40" x2="345" y2="74"/>
        </g>
        <line x1="115" y1="158" x2="345" y2="158" stroke="#34D399" stroke-width="3.5"/>
        <g fill="#222933" stroke="#F4F5F7" stroke-width="2">
          <circle cx="115" cy="90" r="15"/><circle cx="230" cy="90" r="15"/><circle cx="345" cy="90" r="15"/>
          <circle cx="115" cy="158" r="15"/><circle cx="230" cy="158" r="15"/><circle cx="345" cy="158" r="15"/>
        </g>
        <g fill="#F4F5F7" font-family="monospace" font-size="13" font-weight="bold" text-anchor="middle">
          <text x="115" y="95">1</text><text x="230" y="95">2</text><text x="345" y="95">3</text>
          <text x="115" y="163">4</text><text x="230" y="163">5</text><text x="345" y="163">6</text>
        </g>
        <text x="230" y="202" fill="#34D399" font-family="monospace" font-size="11" text-anchor="middle">${escapeHtml(loc('Fechamento Estrela (Y): curto comum em 4–5–6', 'Star (Y) Connection: common short on 4–5–6', 'Conexión Estrella (Y): puente común en 4–5–6'))}</text>
      </svg>`
    },
    {
      id: '9p-yy-y',
      name: loc(
        '9 Pontas — Estrela Paralelo (YY) / Estrela Série (Y)',
        '9-Lead — Parallel Star (YY) / Series Star (Y)',
        '9 Bornes — Estrella Paralelo (YY) / Estrella Serie (Y)'
      ),
      leads: 9,
      connection: loc(
        'YY (Menor Tensão) / Y (Maior Tensão)',
        'YY (Lower Voltage) / Y (Higher Voltage)',
        'YY (Menor Tensión) / Y (Mayor Tensión)'
      ),
      typicalVoltage: loc(
        '220 V (YY) ou 440 V (Y) — relação 1:2',
        '220 V (YY) or 440 V (Y) — 1:2 ratio',
        '220 V (YY) o 440 V (Y) — relación 1:2'
      ),
      terminals: loc(
        'YY: L1(1+7), L2(2+8), L3(3+9), N(4+5+6) | Y: L1(1), L2(2), L3(3), séries(4-7)(5-8)(6-9)',
        'YY: L1(1+7), L2(2+8), L3(3+9), N(4+5+6) | Y: L1(1), L2(2), L3(3), series(4-7)(5-8)(6-9)',
        'YY: L1(1+7), L2(2+8), L3(3+9), N(4+5+6) | Y: L1(1), L2(2), L3(3), series(4-7)(5-8)(6-9)'
      ),
      principle: loc(
        'Cada fase possui duas bobinas ligadas em paralelo na menor tensão ou em série na maior tensão.',
        'Each phase has two windings connected in parallel for the lower voltage or in series for the higher voltage.',
        'Cada fase posee dos bobinas conectadas en paralelo en la menor tensión o en serie en la mayor tensión.'
      ),
      application: loc(
        'Motores industriais 220/440 V com estrela interna fixa.',
        '220/440 V industrial motors with a fixed internal star point.',
        'Motores industriales de 220/440 V con punto estrella interno fijo.'
      ),
      notes: loc(
        'Não permite partida estrela-triângulo convencional.',
        'Does not support conventional star-delta starting.',
        'No permite el arranque estrella-triángulo convencional.'
      ),
      svg: `<svg viewBox="0 0 460 220" style="width:100%;max-width:520px;height:auto;display:block;" role="img" aria-label="${escapeHtml(loc('Diagrama 9 pontas', '9-lead motor diagram', 'Diagrama de 9 bornes'))}">
        <rect width="460" height="220" rx="10" fill="#12161C" stroke="#303A48"/>
        <rect x="20" y="22" width="200" height="176" rx="8" fill="#1A2028" stroke="#34D399" stroke-width="1.2"/>
        <text x="120" y="48" fill="#34D399" font-family="monospace" font-size="11.5" font-weight="bold" text-anchor="middle">${escapeHtml(loc('YY — Menor Tensão (220V)', 'YY — Lower Voltage (220V)', 'YY — Menor Tensión (220V)'))}</text>
        <g fill="#F4F5F7" font-family="monospace" font-size="12" text-anchor="middle">
          <text x="120" y="84">L1 → 1 + 7</text>
          <text x="120" y="112">L2 → 2 + 8</text>
          <text x="120" y="140">L3 → 3 + 9</text>
          <text x="120" y="174" fill="#F5CB45" font-weight="bold">${escapeHtml(loc('Estrela: 4 + 5 + 6', 'Star: 4 + 5 + 6', 'Estrella: 4 + 5 + 6'))}</text>
        </g>
        <rect x="240" y="22" width="200" height="176" rx="8" fill="#1A2028" stroke="#60A5FA" stroke-width="1.2"/>
        <text x="340" y="48" fill="#60A5FA" font-family="monospace" font-size="11.5" font-weight="bold" text-anchor="middle">${escapeHtml(loc('Y — Maior Tensão (440V)', 'Y — Higher Voltage (440V)', 'Y — Mayor Tensión (440V)'))}</text>
        <g fill="#F4F5F7" font-family="monospace" font-size="12" text-anchor="middle">
          <text x="340" y="84">L1 → 1 | L2 → 2 | L3 → 3</text>
          <text x="340" y="116" fill="#F5CB45">${escapeHtml(loc('Série A: (4 — 7)', 'Series A: (4 — 7)', 'Serie A: (4 — 7)'))}</text>
          <text x="340" y="144" fill="#F5CB45">${escapeHtml(loc('Série B: (5 — 8)', 'Series B: (5 — 8)', 'Serie B: (5 — 8)'))}</text>
          <text x="340" y="172" fill="#F5CB45">${escapeHtml(loc('Série C: (6 — 9)', 'Series C: (6 — 9)', 'Serie C: (6 — 9)'))}</text>
        </g>
      </svg>`
    },
    {
      id: '12p-multi',
      name: loc(
        '12 Pontas — Múltiplas Tensões (220 / 380 / 440 / 760 V)',
        '12-Lead — Multi-Voltage (220 / 380 / 440 / 760 V)',
        '12 Bornes — Múltiples Tensiones (220 / 380 / 440 / 760 V)'
      ),
      leads: 12,
      connection: 'ΔΔ (220 V) | YY (380 V) | Δ (440 V) | Y (760 V)',
      typicalVoltage: '220 / 380 / 440 / 760 V',
      terminals: loc(
        '220V(ΔΔ): L1[1,6,7,12] L2[2,4,8,10] L3[3,5,9,11] | 380V(YY): L1[1,7] L2[2,8] L3[3,9] N[4,5,6,10,11,12] | 440V(Δ): L1[1,12] L2[2,10] L3[3,11] Séries[4-7,5-8,6-9]',
        '220V(ΔΔ): L1[1,6,7,12] L2[2,4,8,10] L3[3,5,9,11] | 380V(YY): L1[1,7] L2[2,8] L3[3,9] N[4,5,6,10,11,12] | 440V(Δ): L1[1,12] L2[2,10] L3[3,11] Series[4-7,5-8,6-9]',
        '220V(ΔΔ): L1[1,6,7,12] L2[2,4,8,10] L3[3,5,9,11] | 380V(YY): L1[1,7] L2[2,8] L3[3,9] N[4,5,6,10,11,12] | 440V(Δ): L1[1,12] L2[2,10] L3[3,11] Series[4-7,5-8,6-9]'
      ),
      principle: loc(
        'Seis enrolamentos independentes acessíveis na caixa de ligação permitem quatro níveis de tensão.',
        'Six independent windings accessible in the terminal box enable four operating voltage levels.',
        'Seis devanados independientes accesibles en la caja de bornes permiten cuatro niveles de tensión.'
      ),
      application: loc(
        'Plantas industriais versáteis e partidas estrela-triângulo em 220 V, 380 V ou 440 V.',
        'Versatile industrial plants and star-delta starting at 220 V, 380 V, or 440 V.',
        'Plantas industriales versátiles y arranques estrella-triángulo en 220 V, 380 V o 440 V.'
      ),
      notes: loc(
        'Conferir identificação de todos os 12 cabos antes da energização.',
        'Verify identification of all 12 leads before energizing.',
        'Comprobar la identificación de los 12 conductores antes de energizar.'
      ),
      svg: `<svg viewBox="0 0 460 220" style="width:100%;max-width:520px;height:auto;display:block;" role="img" aria-label="${escapeHtml(loc('Diagrama 12 pontas', '12-lead motor diagram', 'Diagrama de 12 bornes'))}">
        <rect width="460" height="220" rx="10" fill="#12161C" stroke="#303A48"/>
        <rect x="20" y="20" width="420" height="52" rx="6" fill="#1A2028" stroke="#34D399"/>
        <text x="32" y="42" fill="#34D399" font-family="monospace" font-size="11.5" font-weight="bold">${escapeHtml(loc('220 V (ΔΔ — Triângulo Paralelo)', '220 V (ΔΔ — Parallel Delta)', '220 V (ΔΔ — Triángulo Paralelo)'))}</text>
        <text x="32" y="60" fill="#F4F5F7" font-family="monospace" font-size="10.5">L1: 1+6+7+12   |   L2: 2+4+8+10   |   L3: 3+5+9+11</text>

        <rect x="20" y="84" width="420" height="52" rx="6" fill="#1A2028" stroke="#60A5FA"/>
        <text x="32" y="106" fill="#60A5FA" font-family="monospace" font-size="11.5" font-weight="bold">${escapeHtml(loc('380 V (YY — Estrela Paralelo)', '380 V (YY — Parallel Star)', '380 V (YY — Estrella Paralelo)'))}</text>
        <text x="32" y="124" fill="#F4F5F7" font-family="monospace" font-size="10.5">${escapeHtml(loc('L1: 1+7 | L2: 2+8 | L3: 3+9 | Estrela: 4+5+6+10+11+12', 'L1: 1+7 | L2: 2+8 | L3: 3+9 | Star: 4+5+6+10+11+12', 'L1: 1+7 | L2: 2+8 | L3: 3+9 | Estrella: 4+5+6+10+11+12'))}</text>

        <rect x="20" y="148" width="420" height="52" rx="6" fill="#1A2028" stroke="#F5CB45"/>
        <text x="32" y="170" fill="#F5CB45" font-family="monospace" font-size="11.5" font-weight="bold">${escapeHtml(loc('440 V (Δ — Triângulo Série)', '440 V (Δ — Series Delta)', '440 V (Δ — Triángulo Serie)'))}</text>
        <text x="32" y="188" fill="#F4F5F7" font-family="monospace" font-size="10.5">${escapeHtml(loc('L1: 1+12 | L2: 2+10 | L3: 3+11 | Séries: (4-7)(5-8)(6-9)', 'L1: 1+12 | L2: 2+10 | L3: 3+11 | Series: (4-7)(5-8)(6-9)', 'L1: 1+12 | L2: 2+10 | L3: 3+11 | Series: (4-7)(5-8)(6-9)'))}</text>
      </svg>`
    },
    {
      id: 'dahlander',
      name: loc(
        'Motor Dahlander (2 Velocidades — Relação 1:2)',
        'Dahlander Motor (2 Speeds — 1:2 Ratio)',
        'Motor Dahlander (2 Velocidades — Relación 1:2)'
      ),
      leads: 6,
      connection: loc(
        'Δ (Baixa Rotação) / YY (Alta Rotação)',
        'Δ (Low Speed) / YY (High Speed)',
        'Δ (Baja Velocidad) / YY (Alta Velocidad)'
      ),
      typicalVoltage: loc(
        'Tensão única (ex.: 220 V ou 380 V)',
        'Single voltage (e.g., 220 V or 380 V)',
        'Tensión única (p. ej., 220 V o 380 V)'
      ),
      terminals: loc(
        'Baixa (Δ): L1(1U), L2(1V), L3(1W) | Alta (YY): L1(2U), L2(2V), L3(2W) + curto(1U+1V+1W)',
        'Low (Δ): L1(1U), L2(1V), L3(1W) | High (YY): L1(2U), L2(2V), L3(2W) + short(1U+1V+1W)',
        'Baja (Δ): L1(1U), L2(1V), L3(1W) | Alta (YY): L1(2U), L2(2V), L3(2W) + puente(1U+1V+1W)'
      ),
      principle: loc(
        'A comutação altera o número efetivo de polos pela metade (ex.: 4 polos → 2 polos), dobrando a rotação síncrona.',
        'Switching halves the effective pole count (e.g., 4 poles → 2 poles), doubling the synchronous speed.',
        'La conmutación reduce a la mitad el número efectivo de polos (p. ej., 4 polos → 2 polos), duplicando la velocidad síncrona.'
      ),
      application: loc(
        'Tornos, furadeiras industriais, exaustores e ventiladores de duas velocidades.',
        'Lathes, industrial drill presses, exhaust fans, and two-speed blowers.',
        'Tornos, taladros industriales, extractores y ventiladores de dos velocidades.'
      ),
      notes: loc(
        'Exige intertravamento elétrico e mecânico rigoroso entre os contatores de baixa e alta velocidade.',
        'Requires strict electrical and mechanical interlocking between low- and high-speed contactors.',
        'Requiere un enclavamiento eléctrico y mecánico riguroso entre los contactores de baja y alta velocidad.'
      ),
      svg: `<svg viewBox="0 0 460 220" style="width:100%;max-width:520px;height:auto;display:block;" role="img" aria-label="${escapeHtml(loc('Diagrama motor Dahlander', 'Dahlander motor diagram', 'Diagrama motor Dahlander'))}">
        <rect width="460" height="220" rx="10" fill="#12161C" stroke="#303A48"/>
        <rect x="20" y="22" width="200" height="176" rx="8" fill="#1A2028" stroke="#60A5FA"/>
        <text x="120" y="50" fill="#60A5FA" font-family="monospace" font-size="11.5" font-weight="bold" text-anchor="middle">${escapeHtml(loc('Baixa Rotação (Δ)', 'Low Speed (Δ)', 'Baja Velocidad (Δ)'))}</text>
        <text x="120" y="96" fill="#F4F5F7" font-family="monospace" font-size="12" text-anchor="middle">${escapeHtml(loc('Rede: 1U, 1V, 1W', 'Line: 1U, 1V, 1W', 'Red: 1U, 1V, 1W'))}</text>
        <text x="120" y="132" fill="#A0A7B2" font-family="monospace" font-size="11" text-anchor="middle">${escapeHtml(loc('2U, 2V, 2W abertos', '2U, 2V, 2W open', '2U, 2V, 2W abiertos'))}</text>

        <rect x="240" y="22" width="200" height="176" rx="8" fill="#1A2028" stroke="#34D399"/>
        <text x="340" y="50" fill="#34D399" font-family="monospace" font-size="11.5" font-weight="bold" text-anchor="middle">${escapeHtml(loc('Alta Rotação (YY)', 'High Speed (YY)', 'Alta Velocidad (YY)'))}</text>
        <text x="340" y="96" fill="#F4F5F7" font-family="monospace" font-size="12" text-anchor="middle">${escapeHtml(loc('Rede: 2U, 2V, 2W', 'Line: 2U, 2V, 2W', 'Red: 2U, 2V, 2W'))}</text>
        <text x="340" y="132" fill="#F5CB45" font-family="monospace" font-size="11" font-weight="bold" text-anchor="middle">${escapeHtml(loc('Curto: 1U + 1V + 1W', 'Short: 1U + 1V + 1W', 'Puente: 1U + 1V + 1W'))}</text>
      </svg>`
    }
  ];
}

export function getMotorStarters(locale = null) {
  const loc = (pt, en, es) => L(pt, en, es, locale);

  return [
    {
      id: 'dol',
      name: loc('Partida Direta (DOL)', 'Direct-On-Line Starter (DOL)', 'Arranque Directo (DOL)'),
      objective: loc(
        'Acionar o motor diretamente à tensão nominal da rede com simplicidade e torque máximo.',
        'Start the motor directly at full line voltage with simplicity and maximum starting torque.',
        'Accionar el motor directamente a la tensión nominal de la red con simplicidad y par máximo.'
      ),
      howItWorks: loc(
        'S1 energiza a bobina K1, fechando os contatos de potência L1-L2-L3 e o contato de selo 13-14 até S0 (NF) ou F1 (95-96 NF) abrir.',
        'S1 energizes coil K1, closing power contacts L1-L2-L3 and sealing contact 13-14 until S0 (NC) or F1 (95-96 NC) opens.',
        'S1 energiza la bobina K1, cerrando los contactos de potencia L1-L2-L3 y la retención 13-14 hasta que S0 (NC) o F1 (95-96 NC) abran.'
      ),
      whenToUse: loc(
        'Motores de pequena/média potência permitidos pela concessionária local.',
        'Small- to medium-power motors permitted by the local utility grid.',
        'Motores de pequeña o media potencia permitidos por la compañía distribuidora local.'
      ),
      pros: loc(
        'Baixo custo, simplicidade, torque integral (100%).',
        'Low cost, simplicity, full starting torque (100%).',
        'Bajo coste, simplicidad y par íntegro (100%).'
      ),
      cons: loc(
        'Pico de corrente de partida elevado (tipicamente 6× a 8× In).',
        'High inrush starting current peak (typically 6× to 8× In).',
        'Pico de corriente de arranque elevado (habitualmente de 6× a 8× In).'
      ),
      components: loc(
        'Disjuntor (Q1), Contator (K1), Relé térmico (F1), Botoeiras S0 (NF) e S1 (NA).',
        'Motor circuit breaker (Q1), Contactor (K1), Thermal overload relay (F1), Pushbuttons S0 (NC) and S1 (NO).',
        'Guardamotor (Q1), Contactor (K1), Relé térmico (F1), Pulsadores S0 (NC) y S1 (NA).'
      ),
      svg: `<svg viewBox="0 0 520 220" style="width:100%;max-width:560px;height:auto;display:block;" role="img" aria-label="${escapeHtml(loc('Diagrama Partida Direta', 'Direct-On-Line starter diagram', 'Diagrama de arranque directo'))}">
        <rect width="520" height="220" rx="10" fill="#12161C" stroke="#303A48"/>
        <text x="120" y="26" fill="#F5CB45" font-family="monospace" font-size="11.5" font-weight="bold" text-anchor="middle">${escapeHtml(loc('CIRCUITO DE POTÊNCIA', 'POWER CIRCUIT', 'CIRCUITO DE POTENCIA'))}</text>
        <text x="382" y="26" fill="#60A5FA" font-family="monospace" font-size="11.5" font-weight="bold" text-anchor="middle">${escapeHtml(loc('CIRCUITO DE COMANDO', 'CONTROL CIRCUIT', 'CIRCUITO DE MANDO'))}</text>
        <line x1="250" y1="14" x2="250" y2="206" stroke="#303A48" stroke-dasharray="4 4"/>
        <g stroke="#60A5FA" stroke-width="2"><line x1="70" y1="42" x2="70" y2="162"/><line x1="120" y1="42" x2="120" y2="162"/><line x1="170" y1="42" x2="170" y2="162"/></g>
        <rect x="52" y="54" width="136" height="24" rx="4" fill="#222933" stroke="#F5CB45"/><text x="120" y="70" fill="#F5CB45" font-family="monospace" font-size="10.2" text-anchor="middle">${escapeHtml(loc('Q1 — Disjuntor Motor', 'Q1 — Motor Breaker', 'Q1 — Guardamotor'))}</text>
        <rect x="52" y="88" width="136" height="24" rx="4" fill="#222933" stroke="#60A5FA"/><text x="120" y="104" fill="#F4F5F7" font-family="monospace" font-size="10.2" text-anchor="middle">${escapeHtml(loc('K1 — Contator', 'K1 — Contactor', 'K1 — Contactor'))}</text>
        <rect x="52" y="122" width="136" height="24" rx="4" fill="#222933" stroke="#F87171"/><text x="120" y="138" fill="#F87171" font-family="monospace" font-size="10.2" text-anchor="middle">${escapeHtml(loc('F1 — Relé Térmico', 'F1 — Thermal Relay', 'F1 — Relé Térmico'))}</text>
        <circle cx="120" cy="182" r="22" fill="#1A2028" stroke="#34D399" stroke-width="2"/><text x="120" y="186" fill="#34D399" font-family="monospace" font-size="12" font-weight="bold" text-anchor="middle">M 3~</text>
        <g font-family="monospace" font-size="10.2" fill="#F4F5F7">
          <text x="266" y="64">${escapeHtml(loc('1. F1 (95-96 NF) — Proteção', '1. F1 (95-96 NC) — Overload', '1. F1 (95-96 NC) — Protección'))}</text>
          <text x="266" y="92">${escapeHtml(loc('2. S0 (1-2 NF) — Desliga', '2. S0 (1-2 NC) — Stop', '2. S0 (1-2 NC) — Paro'))}</text>
          <text x="266" y="120">${escapeHtml(loc('3. S1 (3-4 NA) || K1 (13-14 Selo)', '3. S1 (3-4 NO) || K1 (13-14 Latch)', '3. S1 (3-4 NA) || K1 (13-14 Ret.)'))}</text>
          <text x="266" y="148" fill="#F5CB45">${escapeHtml(loc('4. Bobina K1 (A1–A2)', '4. Coil K1 (A1–A2)', '4. Bobina K1 (A1–A2)'))}</text>
          <text x="266" y="182" fill="#A0A7B2">${escapeHtml(loc('Sinalização: H1 (Ligado) / H2 (Falha)', 'Pilot: H1 (Running) / H2 (Fault)', 'Pilotos: H1 (Marcha) / H2 (Fallo)'))}</text>
        </g>
      </svg>`
    },
    {
      id: 'dol-rev',
      name: loc(
        'Partida Direta com Reversão',
        'Reversing Direct-On-Line Starter (DOL)',
        'Arranque Directo con Inversión de Giro'
      ),
      objective: loc(
        'Acionar o motor nos dois sentidos de giro invertendo duas fases na alimentação.',
        'Run the motor in both rotation directions by swapping two supply phases.',
        'Accionar el motor en ambos sentidos de giro invirtiendo dos fases de la alimentación.'
      ),
      howItWorks: loc(
        'K1 fecha L1-L2-L3 em sequência direta; K2 inverte L1 e L3. Intertravamento elétrico (NF cruzado) e mecânico impede fechamento simultâneo.',
        'K1 closes L1-L2-L3 in direct sequence; K2 swaps L1 and L3. Crossed NC electrical and mechanical interlocking prevents simultaneous closing.',
        'K1 cierra L1-L2-L3 en secuencia directa; K2 invierte L1 y L3. El enclavamiento eléctrico (NC cruzado) y mecánico impide el cierre simultáneo.'
      ),
      whenToUse: loc(
        'Esteiras reversíveis, pontes rolantes, elevadores de carga e portões.',
        'Reversible conveyors, overhead cranes, freight hoists, and motorized gates.',
        'Cintas reversibles, puentes grúa, montacargas y portones motorizados.'
      ),
      pros: loc(
        'Reversão direta e confiável.',
        'Direct and reliable direction reversal.',
        'Inversión directa y fiable.'
      ),
      cons: loc(
        'Exige intertravamento obrigatório contra curto-circuito entre fases.',
        'Requires mandatory interlocking against phase-to-phase short circuits.',
        'Exige enclavamiento obligatorio contra cortocircuitos entre fases.'
      ),
      components: loc(
        'Q1, Contatores K1 e K2 intertravados, F1, S0 (NF), S1 (Horário NA), S2 (Anti-horário NA).',
        'Q1, interlocked contactors K1 & K2, F1, S0 (NC), S1 (Forward NO), S2 (Reverse NO).',
        'Q1, contactores K1 y K2 enclavados, F1, S0 (NC), S1 (Horario NA), S2 (Antihorario NA).'
      ),
      svg: `<svg viewBox="0 0 520 200" style="width:100%;max-width:560px;height:auto;display:block;" role="img" aria-label="${escapeHtml(loc('Diagrama Partida com Reversão', 'Reversing DOL starter diagram', 'Diagrama de arranque con inversión'))}">
        <rect width="520" height="200" rx="10" fill="#12161C" stroke="#303A48"/>
        <rect x="28" y="34" width="196" height="68" rx="8" fill="#1A2028" stroke="#34D399"/>
        <text x="126" y="60" fill="#34D399" font-family="monospace" font-size="11.5" font-weight="bold" text-anchor="middle">${escapeHtml(loc('K1 — Sentido Horário', 'K1 — Forward (CW)', 'K1 — Sentido Horario'))}</text>
        <text x="126" y="84" fill="#F4F5F7" font-family="monospace" font-size="11" text-anchor="middle">L1→U  |  L2→V  |  L3→W</text>
        <rect x="296" y="34" width="196" height="68" rx="8" fill="#1A2028" stroke="#60A5FA"/>
        <text x="394" y="60" fill="#60A5FA" font-family="monospace" font-size="11.5" font-weight="bold" text-anchor="middle">${escapeHtml(loc('K2 — Anti-Horário', 'K2 — Reverse (CCW)', 'K2 — Antihorario'))}</text>
        <text x="394" y="84" fill="#F4F5F7" font-family="monospace" font-size="11" text-anchor="middle">L3→U  |  L2→V  |  L1→W</text>
        <line x1="224" y1="68" x2="296" y2="68" stroke="#F87171" stroke-width="2.5" stroke-dasharray="5 3"/>
        <text x="260" y="134" fill="#F87171" font-family="monospace" font-size="10.8" font-weight="bold" text-anchor="middle">${escapeHtml(loc('Intertravamento Elétrico (K1 NF ↔ K2 NF) + Mecânico', 'Electrical Interlock (K1 NC ↔ K2 NC) + Mechanical', 'Enclavamiento Eléctrico (K1 NC ↔ K2 NC) + Mecánico'))}</text>
        <text x="260" y="164" fill="#A0A7B2" font-family="monospace" font-size="10.2" text-anchor="middle">${escapeHtml(loc('Proteção: Q1 + Relé Térmico F1 (95-96) + Parada S0 antes da inversão', 'Protection: Q1 + Thermal Relay F1 (95-96) + S0 stop before reversing', 'Protección: Q1 + Relé Térmico F1 (95-96) + Paro S0 antes de invertir'))}</text>
      </svg>`
    },
    {
      id: 'star-delta',
      name: loc(
        'Partida Estrela-Triângulo (Y–Δ)',
        'Star-Delta Starter (Y–Δ)',
        'Arranque Estrella-Triángulo (Y–Δ)'
      ),
      objective: loc(
        'Reduzir a corrente de partida para ~33% iniciando em estrela (Y) e comutando para triângulo (Δ).',
        'Reduce starting current to ~33% by starting in star (Y) and transitioning to delta (Δ).',
        'Reducir la corriente de arranque a ~33% arrancando en estrella (Y) y conmutando a triángulo (Δ).'
      ),
      howItWorks: loc(
        'K1 e K3 fecham na partida; após tempo ajustado em KT1, K3 abre e K2 fecha com intertravamento de segurança.',
        'K1 and K3 close on start; after the timer delay on KT1, K3 opens and K2 closes with safety interlocking.',
        'K1 y K3 cierran en el arranque; tras el tiempo ajustado en KT1, K3 abre y K2 cierra con enclavamiento de seguridad.'
      ),
      whenToUse: loc(
        'Motores de 6 ou 12 pontas partindo a vazio ou com carga leve, cuja tensão Δ iguale a tensão da rede.',
        '6- or 12-lead motors starting unloaded or under light load whose Δ voltage matches the line voltage.',
        'Motores de 6 o 12 bornes que arrancan en vacío o con carga ligera cuya tensión Δ coincida con la de red.'
      ),
      pros: loc(
        'Redução acentuada da corrente de partida com custo moderado.',
        'Significant reduction in starting current at moderate cost.',
        'Reducción notable de la corriente de arranque con coste moderado.'
      ),
      cons: loc(
        'Torque de partida reduzido para ~33%; pico transitório na comutação.',
        'Starting torque reduced to ~33%; transient current spike during changeover.',
        'Par de arranque reducido al ~33%; pico transitorio en la conmutación.'
      ),
      components: loc(
        'Q1, K1 (Rede), K2 (Δ), K3 (Y), Temporizador KT1, F1, intertravamento K2/K3.',
        'Q1, K1 (Line), K2 (Δ), K3 (Y), Timer KT1, F1, K2/K3 interlock.',
        'Q1, K1 (Red), K2 (Δ), K3 (Y), Temporizador KT1, F1, enclavamiento K2/K3.'
      ),
      svg: `<svg viewBox="0 0 520 200" style="width:100%;max-width:560px;height:auto;display:block;" role="img" aria-label="${escapeHtml(loc('Diagrama Estrela-Triângulo', 'Star-Delta starter diagram', 'Diagrama Estrella-Triángulo'))}">
        <rect width="520" height="200" rx="10" fill="#12161C" stroke="#303A48"/>
        <rect x="24" y="34" width="144" height="62" rx="8" fill="#1A2028" stroke="#F5CB45"/><text x="96" y="60" fill="#F5CB45" font-family="monospace" font-size="11.5" font-weight="bold" text-anchor="middle">${escapeHtml(loc('K1 (Rede)', 'K1 (Line)', 'K1 (Red)'))}</text><text x="96" y="80" fill="#A0A7B2" font-family="monospace" font-size="10.2" text-anchor="middle">${escapeHtml(loc('Terminais 1-2-3', 'Terminals 1-2-3', 'Bornes 1-2-3'))}</text>
        <rect x="188" y="34" width="144" height="62" rx="8" fill="#1A2028" stroke="#60A5FA"/><text x="260" y="60" fill="#60A5FA" font-family="monospace" font-size="11.5" font-weight="bold" text-anchor="middle">${escapeHtml(loc('K2 (Δ Regime)', 'K2 (Δ Run)', 'K2 (Δ Régimen)'))}</text><text x="260" y="80" fill="#A0A7B2" font-family="monospace" font-size="10.2" text-anchor="middle">${escapeHtml(loc('Terminais 6-4-5', 'Terminals 6-4-5', 'Bornes 6-4-5'))}</text>
        <rect x="352" y="34" width="144" height="62" rx="8" fill="#1A2028" stroke="#34D399"/><text x="424" y="60" fill="#34D399" font-family="monospace" font-size="11.5" font-weight="bold" text-anchor="middle">${escapeHtml(loc('K3 (Y Partida)', 'K3 (Y Start)', 'K3 (Y Arranque)'))}</text><text x="424" y="80" fill="#A0A7B2" font-family="monospace" font-size="10.2" text-anchor="middle">${escapeHtml(loc('Curto 4-5-6', 'Short 4-5-6', 'Puente 4-5-6'))}</text>
        <text x="260" y="132" fill="#F4F5F7" font-family="monospace" font-size="10.5" text-anchor="middle">${escapeHtml(loc('Sequência: 1) K1 + K3 (I ≈ 33%)  →  2) KT1 abre K3  →  3) K1 + K2 (Δ)', 'Sequence: 1) K1 + K3 (I ≈ 33%)  →  2) KT1 opens K3  →  3) K1 + K2 (Δ)', 'Secuencia: 1) K1 + K3 (I ≈ 33%)  →  2) KT1 abre K3  →  3) K1 + K2 (Δ)'))}</text>
        <text x="260" y="164" fill="#F87171" font-family="monospace" font-size="10.2" text-anchor="middle">${escapeHtml(loc('Intertravamento K2 ↔ K3 obrigatório • Ajuste F1 = 0,58 × In (na linha Δ)', 'K2 ↔ K3 interlock mandatory • Set F1 = 0.58 × In (in Δ branch)', 'Enclavamiento K2 ↔ K3 obligatorio • Ajuste F1 = 0,58 × In (rama Δ)'))}</text>
      </svg>`
    },
    {
      id: 'autotransformer',
      name: loc(
        'Partida Compensadora (Autotransformador)',
        'Autotransformer Starter (Reduced Voltage)',
        'Arranque por Autotransformador'
      ),
      objective: loc(
        'Aplicar tensão reduzida por taps (65% ou 80%) na partida, transferindo para tensão plena sem desligar o motor.',
        'Apply reduced voltage via taps (65% or 80%) on start, transitioning to full voltage without disconnecting the motor.',
        'Aplicar tensión reducida mediante tomas (65% u 80%) en el arranque y transferir a tensión plena sin desconectar el motor.'
      ),
      howItWorks: loc(
        'K2 e K3 alimentam o motor pelo tap reduzido; após KT1, K3 abre, K1 fecha em 100% Vn e K2 abre.',
        'K2 and K3 feed the motor through the reduced tap; after KT1, K3 opens, K1 closes at 100% Vn, and K2 opens.',
        'K2 y K3 alimentan el motor por la toma reducida; tras KT1, K3 abre, K1 cierra al 100% Vn y K2 abre.'
      ),
      whenToUse: loc(
        'Motores de 3 pontas ou cargas de partida média/pesada onde Y–Δ não fornece torque suficiente.',
        '3-lead motors or medium/heavy starting loads where Y–Δ does not deliver sufficient torque.',
        'Motores de 3 bornes o cargas de arranque medio/pesado donde Y–Δ no aporta par suficiente.'
      ),
      pros: loc(
        'Compatível com motores de 3 pontas; torque superior à Y–Δ no tap 80%.',
        'Compatible with 3-lead motors; higher starting torque than Y–Δ on the 80% tap.',
        'Compatible con motores de 3 bornes; par superior a Y–Δ en la toma del 80%.'
      ),
      cons: loc(
        'Custo, peso e volume elevados; limite de partidas por hora.',
        'High cost, weight, and footprint; limited starts per hour.',
        'Coste, peso y volumen elevados; límite de arranques por hora.'
      ),
      components: loc(
        'Autotransformador trifásico (65%/80%), K1, K2, K3, KT1, F1.',
        'Three-phase autotransformer (65%/80%), K1, K2, K3, KT1, F1.',
        'Autotransformador trifásico (65%/80%), K1, K2, K3, KT1, F1.'
      ),
      svg: `<svg viewBox="0 0 520 190" style="width:100%;max-width:560px;height:auto;display:block;" role="img" aria-label="${escapeHtml(loc('Diagrama Partida Compensadora', 'Autotransformer starter diagram', 'Diagrama de arranque por autotransformador'))}">
        <rect width="520" height="190" rx="10" fill="#12161C" stroke="#303A48"/>
        <text x="24" y="54" fill="#34D399" font-family="monospace" font-size="10.8" font-weight="bold">${escapeHtml(loc('1. Partida: K2 + K3 fechados → Tap 65% ou 80% da tensão nominal', '1. Start: K2 + K3 closed → 65% or 80% tap of rated voltage', '1. Arranque: K2 + K3 cerrados → Toma 65% u 80% de tensión nominal'))}</text>
        <text x="24" y="98" fill="#60A5FA" font-family="monospace" font-size="10.8" font-weight="bold">${escapeHtml(loc('2. Transição: KT1 abre K3 → Autotransformador atua como reatância', '2. Transition: KT1 opens K3 → Autotransformer acts as reactance', '2. Transición: KT1 abre K3 → Autotransformador actúa como reactancia'))}</text>
        <text x="24" y="142" fill="#F5CB45" font-family="monospace" font-size="10.8" font-weight="bold">${escapeHtml(loc('3. Regime: K1 fecha (100% Vn) → K2 abre isolando o autotransformador', '3. Run: K1 closes (100% Vn) → K2 opens isolating autotransformer', '3. Régimen: K1 cierra (100% Vn) → K2 abre aislando autotransformador'))}</text>
      </svg>`
    },
    {
      id: 'soft-starter',
      name: loc('Partida com Soft-Starter', 'Soft-Starter', 'Arranque con Arrancador Suave (Soft-Starter)'),
      objective: loc(
        'Aceleração e desaceleração suaves por controle de tensão via tiristores (SCRs).',
        'Smooth acceleration and deceleration via thyristor (SCR) voltage ramp control.',
        'Aceleración y desaceleración suaves mediante control de tensión por tiristores (SCR).'
      ),
      howItWorks: loc(
        'Rampa de tensão crescente na partida com limitação de corrente; contator de bypass assume em regime nominal.',
        'Rising voltage ramp during start with current limiting; a bypass contactor takes over at full rated speed.',
        'Rampa de tensión creciente en el arranque con limitación de corriente; el contactor de bypass asume en régimen nominal.'
      ),
      whenToUse: loc(
        'Bombas centrífugas (evita golpe de aríete), compressores, ventiladores e esteiras.',
        'Centrifugal pumps (prevents water hammer), compressors, fans, and conveyors.',
        'Bombas centrífugas (evita golpes de ariete), compresores, ventiladores y cintas transportadoras.'
      ),
      pros: loc(
        'Sem trancos mecânicos, proteções eletrônicas integradas, parada suave.',
        'No mechanical shocks, built-in electronic protections, soft stop.',
        'Sin sacudidas mecánicas, protecciones electrónicas integradas y parada suave.'
      ),
      cons: loc(
        'Não varia a velocidade em regime permanente.',
        'Does not vary motor speed in steady-state operation.',
        'No varía la velocidad en régimen permanente.'
      ),
      components: loc(
        'Proteção ultrarrápida, Soft-Starter (SCR + Bypass), comando/IHM.',
        'Ultra-fast fuse protection, Soft-Starter (SCR + Bypass), control/HMI.',
        'Protección ultrarrápida, arrancador suave (SCR + Bypass), mando/HMI.'
      ),
      svg: `<svg viewBox="0 0 520 180" style="width:100%;max-width:560px;height:auto;display:block;" role="img" aria-label="${escapeHtml(loc('Diagrama Soft-Starter', 'Soft-Starter diagram', 'Diagrama de arrancador suave'))}">
        <rect width="520" height="180" rx="10" fill="#12161C" stroke="#303A48"/>
        <rect x="28" y="48" width="110" height="50" rx="8" fill="#1A2028" stroke="#60A5FA"/><text x="83" y="78" fill="#F4F5F7" font-family="monospace" font-size="12" text-anchor="middle">${escapeHtml(loc('Rede 3~', '3~ Mains', 'Red 3~'))}</text>
        <rect x="180" y="48" width="160" height="50" rx="8" fill="#1A2028" stroke="#F5CB45"/><text x="260" y="70" fill="#F5CB45" font-family="monospace" font-size="12" font-weight="bold" text-anchor="middle">Soft-Starter</text><text x="260" y="88" fill="#A0A7B2" font-family="monospace" font-size="10" text-anchor="middle">SCR + Bypass</text>
        <rect x="382" y="48" width="110" height="50" rx="8" fill="#1A2028" stroke="#34D399"/><text x="437" y="78" fill="#34D399" font-family="monospace" font-size="12" font-weight="bold" text-anchor="middle">Motor 3~</text>
        <line x1="138" y1="73" x2="180" y2="73" stroke="#F4F5F7" stroke-width="2.5"/><line x1="340" y1="73" x2="382" y2="73" stroke="#F4F5F7" stroke-width="2.5"/>
        <text x="260" y="140" fill="#A0A7B2" font-family="monospace" font-size="10.8" text-anchor="middle">${escapeHtml(loc('Rampa de tensão (V↑ / V↓) • Limitação de corrente • Bypass em regime', 'Voltage ramp (V↑ / V↓) • Current limiting • Run-mode bypass', 'Rampa de tensión (V↑ / V↓) • Límite de corriente • Bypass en régimen'))}</text>
      </svg>`
    },
    {
      id: 'vfd',
      name: loc(
        'Partida com Inversor de Frequência (VFD)',
        'Variable Frequency Drive Starter (VFD)',
        'Arranque con Variador de Frecuencia (VFD)'
      ),
      objective: loc(
        'Controlar partida, velocidade e torque continuamente variando frequência e tensão (PWM).',
        'Continuously control start, speed, and torque by varying output frequency and voltage (PWM).',
        'Controlar continuamente arranque, velocidad y par variando frecuencia y tensión (PWM).'
      ),
      howItWorks: loc(
        'Retifica a rede CA para barramento CC e sintetiza saída trifásica PWM com controle escalar V/f ou vetorial.',
        'Rectifies AC mains to a DC bus and synthesizes three-phase PWM output with V/f scalar or vector control.',
        'Rectifica la red CA a un bus de CC y sintetiza una salida trifásica PWM con control escalar V/f o vectorial.'
      ),
      whenToUse: loc(
        'Controle contínuo de rotação, alto torque desde baixa RPM e economia energética.',
        'Continuous speed control, high torque from low RPM, and energy savings.',
        'Control continuo de velocidad, alto par desde bajas RPM y ahorro energético.'
      ),
      pros: loc(
        'Corrente de partida muito baixa (~1–1,5× In), reversão eletrônica e controle de velocidade.',
        'Very low starting current (~1–1.5× In), electronic reversing, and full speed control.',
        'Corriente de arranque muy baja (~1–1,5× In), inversión electrónica y control de velocidad.'
      ),
      cons: loc(
        'Maior custo; gera harmônicas e exige aterramento/cabos adequados.',
        'Higher cost; generates harmonics and requires proper grounding/shielded cabling.',
        'Mayor coste; genera armónicos y requiere puesta a tierra y cableado adecuados.'
      ),
      components: loc(
        'Proteção de entrada, Inversor (VFD), filtro/reator (quando aplicável), aterramento dedicado.',
        'Input protection, Drive (VFD), line filter/reactor (when required), dedicated grounding.',
        'Protección de entrada, variador (VFD), filtro/reactancia (cuando proceda) y tierra dedicada.'
      ),
      svg: `<svg viewBox="0 0 520 180" style="width:100%;max-width:560px;height:auto;display:block;" role="img" aria-label="${escapeHtml(loc('Diagrama Inversor de Frequência', 'Variable Frequency Drive diagram', 'Diagrama de variador de frecuencia'))}">
        <rect width="520" height="180" rx="10" fill="#12161C" stroke="#303A48"/>
        <rect x="28" y="48" width="100" height="50" rx="8" fill="#1A2028" stroke="#60A5FA"/><text x="78" y="78" fill="#F4F5F7" font-family="monospace" font-size="11.5" text-anchor="middle">${escapeHtml(loc('CA 60 Hz', 'AC 60 Hz', 'CA 50/60Hz'))}</text>
        <rect x="164" y="48" width="192" height="50" rx="8" fill="#1A2028" stroke="#F5CB45"/><text x="260" y="70" fill="#F5CB45" font-family="monospace" font-size="11.5" font-weight="bold" text-anchor="middle">${escapeHtml(loc('VFD (Retif.→CC→IGBT)', 'VFD (Rect.→DC→IGBT)', 'VFD (Rect.→CC→IGBT)'))}</text><text x="260" y="88" fill="#A0A7B2" font-family="monospace" font-size="10" text-anchor="middle">${escapeHtml(loc('Saída PWM (f e V variáveis)', 'PWM Output (variable f & V)', 'Salida PWM (f y V variables)'))}</text>
        <rect x="392" y="48" width="100" height="50" rx="8" fill="#1A2028" stroke="#34D399"/><text x="442" y="78" fill="#34D399" font-family="monospace" font-size="12" font-weight="bold" text-anchor="middle">Motor 3~</text>
        <line x1="128" y1="73" x2="164" y2="73" stroke="#F4F5F7" stroke-width="2.5"/><line x1="356" y1="73" x2="392" y2="73" stroke="#F4F5F7" stroke-width="2.5"/>
        <text x="260" y="140" fill="#A0A7B2" font-family="monospace" font-size="10.8" text-anchor="middle">${escapeHtml(loc('Corrente de partida controlada (1–1,5× In) • Controle contínuo de RPM', 'Controlled starting current (1–1.5× In) • Continuous RPM control', 'Corriente de arranque limitada (1–1,5× In) • Control continuo de RPM'))}</text>
      </svg>`
    }
  ];
}

export const MOTOR_CLOSURES = getMotorClosures('pt-BR');
export const MOTOR_STARTERS = getMotorStarters('pt-BR');

export function renderMotorClosuresSection(el) {
  const loc = getLocale();
  const closures = getMotorClosures(loc);
  const warn = L(
    'Segurança Elétrica (NR-10 / ABNT NBR 5410): Conteúdo educacional de apoio. A ligação definitiva depende sempre da placa de identificação e do manual do fabricante. Execute desenergização, bloqueio e verificação de ausência de tensão antes de qualquer intervenção.',
    'Electrical Safety (NR-10 / ABNT NBR 5410): Educational reference only. Always verify the motor nameplate and manufacturer manual, and perform lockout/tagout and zero-voltage verification before any work.',
    'Seguridad Eléctrica (NR-10 / ABNT NBR 5410): Contenido educativo de apoyo. Verifica siempre la placa del motor y el manual del fabricante, aplicando bloqueo y verificación de ausencia de tensión antes de cualquier intervención.',
    loc
  );

  const leadsLabel = L('pontas', 'leads', 'bornes', loc);
  const terminalsLabel = L('Terminais:', 'Terminals:', 'Bornes:', loc);
  const voltageLabel = L('Tensão:', 'Voltage:', 'Tensión:', loc);
  const principleLabel = L('Princípio:', 'Principle:', 'Principio:', loc);
  const applicationLabel = L('Aplicação:', 'Application:', 'Aplicación:', loc);
  const notesLabel = L('Cuidados:', 'Precautions:', 'Precauciones:', loc);

  el.innerHTML = `
    <div class="alert alert-warning" style="margin-top:0; margin-bottom:18px;">
      <strong>NR-10:</strong> ${escapeHtml(warn)}
    </div>
    <div style="display:grid; gap:18px;">
      ${closures.map((c) => `
        <section class="panel">
          <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px; margin-bottom:12px;">
            <h3 style="margin:0;">${escapeHtml(c.name)}</h3>
            <span class="badge badge-reference">${c.leads} ${escapeHtml(leadsLabel)} • ${escapeHtml(c.connection)}</span>
          </div>
          <div style="margin:12px 0;">${c.svg}</div>
          <div class="table-meta-bar">
            <span><strong>${escapeHtml(terminalsLabel)}</strong> <span class="mono">${escapeHtml(c.terminals)}</span></span>
            <span><strong>${escapeHtml(voltageLabel)}</strong> ${escapeHtml(c.typicalVoltage)}</span>
          </div>
          <p class="text-sm text-secondary" style="margin:6px 0;"><strong>${escapeHtml(principleLabel)}</strong> ${escapeHtml(c.principle)}</p>
          <p class="text-sm text-secondary" style="margin:6px 0;"><strong>${escapeHtml(applicationLabel)}</strong> ${escapeHtml(c.application)}</p>
          <p class="text-xs text-muted" style="margin:0;"><strong>${escapeHtml(notesLabel)}</strong> ${escapeHtml(c.notes)}</p>
        </section>
      `).join('')}
    </div>
  `;
}

export function renderMotorStartersSection(el) {
  const loc = getLocale();
  const starters = getMotorStarters(loc);
  const warn = L(
    'Responsabilidade Técnica (NR-10): Os diagramas abaixo são didáticos e ilustram princípios de potência e comando. Não substituem projeto executivo, dimensionamento de proteções nem validação por profissional habilitado (CREA/CFT).',
    'Technical Responsibility (NR-10): Diagrams illustrate power and control principles for educational reference and do not replace executive engineering design, protection sizing, or licensed professional validation.',
    'Responsabilidad Técnica (NR-10): Los diagramas ilustran principios didácticos de potencia y mando; no sustituyen el proyecto ejecutivo, el dimensionamiento de protecciones ni la validación por un profesional habilitado.',
    loc
  );

  const cmpRows = [
    [
      L('Direta (DOL)', 'Direct-On-Line (DOL)', 'Directo (DOL)', loc),
      '100% (6–8× In)',
      '100%',
      L('Baixa / Baixo', 'Low / Low', 'Baja / Bajo', loc),
      L('Pequena/média potência', 'Small/medium power', 'Pequeña/media potencia', loc)
    ],
    [
      L('Direta c/ Reversão', 'Reversing DOL', 'Directo c/ Inversión', loc),
      '100% (6–8× In)',
      '100%',
      L('Baixa–Média', 'Low–Medium', 'Baja–Media', loc),
      L('Cargas reversíveis', 'Reversible loads', 'Cargas reversibles', loc)
    ],
    [
      L('Estrela–Triângulo', 'Star–Delta (Y–Δ)', 'Estrella–Triángulo', loc),
      '~33%',
      '~33%',
      L('Média', 'Medium', 'Media', loc),
      L('Partida a vazio / carga leve (6 ou 12 pontas)', 'No-load / light-load start (6 or 12 leads)', 'Arranque en vacío / carga ligera (6 o 12 bornes)', loc)
    ],
    [
      L('Compensadora', 'Autotransformer', 'Autotransformador', loc),
      L('~42% a 64% (tap 65/80%)', '~42% to 64% (65/80% tap)', '~42% a 64% (toma 65/80%)', loc),
      L('~42% a 64%', '~42% to 64%', '~42% a 64%', loc),
      L('Média–Alta', 'Medium–High', 'Media–Alta', loc),
      L('Motores 3 pontas / carga média', '3-lead motors / medium load', 'Motores de 3 bornes / carga media', loc)
    ],
    [
      'Soft-Starter',
      L('Limitável (2–4× In)', 'Adjustable (2–4× In)', 'Limitable (2–4× In)', loc),
      L('Controlado por V', 'Voltage-controlled', 'Controlado por V', loc),
      L('Média–Alta', 'Medium–High', 'Media–Alta', loc),
      L('Bombas, ventiladores, partidas suaves', 'Pumps, fans, smooth starts', 'Bombas, ventiladores, arranques suaves', loc)
    ],
    [
      L('Inversor (VFD)', 'Drive (VFD)', 'Variador (VFD)', loc),
      '~100–150% In',
      L('Alto desde baixa RPM', 'High from low RPM', 'Alto desde bajas RPM', loc),
      L('Alta', 'High', 'Alta', loc),
      L('Controle contínuo de velocidade e economia', 'Continuous speed control & energy savings', 'Control continuo de velocidad y ahorro', loc)
    ]
  ];

  const objLabel = L('Objetivo:', 'Objective:', 'Objetivo:', loc);
  const howLabel = L('Funcionamento:', 'Operation:', 'Funcionamiento:', loc);
  const whenLabel = L('Quando utilizar:', 'When to use:', 'Cuándo utilizar:', loc);
  const prosLabel = L('Vantagens', 'Advantages', 'Ventajas', loc);
  const consLabel = L('Limitações', 'Limitations', 'Limitaciones', loc);
  const compLabel = L('Componentes', 'Components', 'Componentes', loc);

  el.innerHTML = `
    <div class="alert alert-warning" style="margin-top:0; margin-bottom:18px;">
      <strong>NR-10:</strong> ${escapeHtml(warn)}
    </div>

    <section class="panel" style="margin-bottom:18px;">
      <h3 style="margin-top:0;">${escapeHtml(L('Comparação Rápida entre Partidas de Motores (Valores de Referência)', 'Quick Comparison of Motor Starters (Reference Values)', 'Comparación Rápida de Arranques de Motores (Valores de Referencia)', loc))}</h3>
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>${escapeHtml(L('Partida', 'Starter', 'Arranque', loc))}</th>
              <th>${escapeHtml(L('Corrente de Partida', 'Starting Current', 'Corriente de Arranque', loc))}</th>
              <th>${escapeHtml(L('Torque de Partida', 'Starting Torque', 'Par de Arranque', loc))}</th>
              <th>${escapeHtml(L('Complexidade / Custo', 'Complexity / Cost', 'Complejidad / Coste', loc))}</th>
              <th>${escapeHtml(L('Aplicação Principal', 'Primary Application', 'Aplicación Principal', loc))}</th>
            </tr>
          </thead>
          <tbody>
            ${cmpRows.map((row) => `
              <tr>
                <td><strong>${escapeHtml(row[0])}</strong></td>
                <td>${escapeHtml(row[1])}</td>
                <td>${escapeHtml(row[2])}</td>
                <td>${escapeHtml(row[3])}</td>
                <td>${escapeHtml(row[4])}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </section>

    <div style="display:grid; gap:18px;">
      ${starters.map((s) => `
        <section class="panel">
          <h3 style="margin:0 0 8px; color:var(--accent);">${escapeHtml(s.name)}</h3>
          <p class="text-sm" style="margin:0 0 10px;"><strong>${escapeHtml(objLabel)}</strong> ${escapeHtml(s.objective)}</p>
          <div style="margin:12px 0;">${s.svg}</div>
          <p class="text-sm text-secondary" style="margin:6px 0;"><strong>${escapeHtml(howLabel)}</strong> ${escapeHtml(s.howItWorks)}</p>
          <p class="text-sm text-secondary" style="margin:6px 0;"><strong>${escapeHtml(whenLabel)}</strong> ${escapeHtml(s.whenToUse)}</p>
          <div class="result-grid" style="margin-top:10px;">
            <div class="result-metric"><div class="result-metric-label">${escapeHtml(prosLabel)}</div><div class="text-xs" style="margin-top:4px;">${escapeHtml(s.pros)}</div></div>
            <div class="result-metric"><div class="result-metric-label">${escapeHtml(consLabel)}</div><div class="text-xs" style="margin-top:4px;">${escapeHtml(s.cons)}</div></div>
            <div class="result-metric"><div class="result-metric-label">${escapeHtml(compLabel)}</div><div class="text-xs" style="margin-top:4px;">${escapeHtml(s.components)}</div></div>
          </div>
        </section>
      `).join('')}
    </div>
  `;
}
