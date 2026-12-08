---
name: electrical-engineering
description: Fórmulas elétricas, convenções de unidades, validações físicas e metodologia de dimensionamento preliminar de condutores (ABNT NBR 5410) para o módulo MERIDIAN Electrical.
---

# MERIDIAN Electrical Engineering Skill

## 1. Fórmulas Fundamentais (SI)
- **Lei de Ohm:** $V = R \cdot I$, $I = V / R$, $R = V / I$.
- **Potência Elétrica:**
  - CC / Monofásico resistivo: $P = V \cdot I$
  - Monofásico CA: $P = V \cdot I \cdot \cos\varphi$, $S = V \cdot I$, $Q = \sqrt{S^2 - P^2}$
  - Trifásico CA (equilibrado): $P = \sqrt{3} \cdot V_L \cdot I_L \cdot \cos\varphi$, $S = \sqrt{3} \cdot V_L \cdot I_L$
- **Associação de Resistores:**
  - Série: $R_{eq} = \sum R_i$
  - Paralelo: $R_{eq} = \left(\sum \frac{1}{R_i}\right)^{-1}$
- **Associação de Capacitores:**
  - Paralelo: $C_{eq} = \sum C_i$
  - Série: $C_{eq} = \left(\sum \frac{1}{C_i}\right)^{-1}$
- **Divisor de Tensão:** $V_{out} = V_{in} \cdot \frac{R_2}{R_1 + R_2}$
- **Consumo e Custo:** $E\text{ (kWh)} = \frac{P\text{ (W)} \cdot t\text{ (h)}}{1000}$; $\text{Custo} = E \cdot \text{Tarifa}$
- **Queda de Tensão (aproximação resistiva para cabos até 50 mm²):**
  - Monofásico / Bifásico (2 condutores carregados): $\Delta V = \frac{2 \cdot \rho \cdot L \cdot I \cdot \cos\varphi}{S}$
  - Trifásico (3 condutores carregados): $\Delta V = \frac{\sqrt{3} \cdot \rho \cdot L \cdot I \cdot \cos\varphi}{S}$
  - Percentual: $\Delta V\% = \frac{\Delta V}{V} \cdot 100$
  - Resistividade de referência a 20 °C: Cobre $\rho = 0{,}0172\ \Omega\cdot\text{mm}^2/\text{m}$, Alumínio $\rho = 0{,}0282\ \Omega\cdot\text{mm}^2/\text{m}$ (ou corrigida para temperatura de operação).
- **Motores Elétricos:**
  - Conversão de potência: $1\text{ CV} = 735{,}49875\text{ W} \approx 0{,}7355\text{ kW}$; $1\text{ HP} = 745{,}69987\text{ W} \approx 0{,}7457\text{ kW}$.
  - Rotação síncrona: $n_s = \frac{120 \cdot f}{p}$ (rpm), onde $f$ é frequência (Hz) e $p$ é número de polos (par $\ge 2$).
  - Escorregamento: $s\% = \frac{n_s - n}{n_s} \cdot 100$, com $0 \le n \le n_s$.
  - Corrente nominal de motor trifásico: $I_n = \frac{P_{mec}\text{ (W)}}{\sqrt{3} \cdot V_L \cdot \eta \cdot \cos\varphi}$.

## 2. Dimensionamento Preliminar de Condutores (Referência ABNT NBR 5410)
Critérios mínimos obrigatórios a verificar:
1. **Corrente de projeto ($I_B$):** Calculada a partir de potência, tensão, sistema (monofásico/bifásico/trifásico) e fator de potência.
2. **Fatores de correção:** Temperatura ambiente ($f_t$) e agrupamento de circuitos ($f_g$).
3. **Capacidade de condução corrigida ($I_z'$):** $I_z' = I_z \cdot f_t \cdot f_g \ge I_B$.
4. **Seção mínima normativa:** Iluminação $1{,}5\text{ mm}^2$ (Cu), Força/Tomadas $2{,}5\text{ mm}^2$ (Cu), circuitos de sinalização/controle $0{,}5\text{ mm}^2$ (Cu). Alumínio apenas onde permitido e seção $\ge 16\text{ mm}^2$ (NBR 5410:2004, 6.2.3.8).
5. **Queda de tensão admissível:** Limite usual NBR 5410 (item 6.2.7.1): até 4% em circuitos terminais a partir de origem em rede pública (ou 5% / 7% conforme origem/subestação).
6. **Proteção contra sobrecarga:** Verificar coordenação básica $I_B \le I_n \le I_z'$ com disjuntor comercial padrão.
7. **Aviso obrigatório:** Declarar explicitamente que é ferramenta de apoio preliminar e não substitui projeto elétrico completo (curto-circuito, contatos indiretos, harmônicas) nem profissional habilitado (CREA/CFT).
