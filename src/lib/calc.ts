// Pure maths behind the calculators. No DOM, no formatting: tested by
// tools/calc.test.ts, run with `node --test tools/calc.test.ts`.

// ── Parcelas ────────────────────────────────────────────────────────────────

/** Parcela fixa (tabela Price), primeira parcela após um período. Taxa em % ao mês. */
export function parcelaFixa(valor: number, n: number, taxa: number): number {
  const i = taxa / 100;
  return i === 0 ? valor / n : (valor * i) / (1 - (1 + i) ** -n);
}

/** Valor de hoje de `n` parcelas iguais, com a primeira após um período. */
export function valorPresente(parcela: number, n: number, taxa: number): number {
  const i = taxa / 100;
  return i === 0 ? parcela * n : (parcela * (1 - (1 + i) ** -n)) / i;
}

/** Taxa mensal (%) embutida no parcelamento. 0 quando o total não passa do preço à vista. */
export function taxaEmbutida(avista: number, parcela: number, n: number): number {
  if (parcela * n <= avista + 0.005) return 0;
  let lo = 0;
  let hi = 1;
  while (valorPresente(parcela, n, hi) > avista && hi < 1e6) hi *= 2;
  for (let k = 0; k < 100; k += 1) {
    const mid = (lo + hi) / 2;
    if (valorPresente(parcela, n, mid) > avista) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}

export const taxaAnual = (mensal: number) => ((1 + mensal / 100) ** 12 - 1) * 100;

// ── Rotativo ────────────────────────────────────────────────────────────────

export interface Rotativo {
  saldo: number;
  jurosRotativo: number;
  proximaFatura: number;
  parcela: number;
  jurosTotal: number;
  totalPago: number;
  /** Juros sem o limite da Lei 14.690/2023, para mostrar quando o teto atua. */
  atingiuTeto: boolean;
}

/**
 * Um ciclo de rotativo e, depois, parcelamento do saldo em `n` vezes.
 * Juros e encargos não podem passar de 100% da dívida original
 * (Lei 14.690/2023, art. 28). IOF, multa e mora ficam de fora.
 */
export function rotativo(
  fatura: number,
  pago: number,
  taxaRotativo: number,
  n: number,
  taxaParcelamento: number,
): Rotativo {
  const saldo = Math.max(0, fatura - pago);
  const jurosRotativo = Math.min(saldo, (saldo * taxaRotativo) / 100);
  const proximaFatura = saldo + jurosRotativo;
  const semTeto = parcelaFixa(proximaFatura, n, taxaParcelamento) * n;
  const totalPago = Math.min(semTeto, saldo * 2);
  return {
    saldo,
    jurosRotativo,
    proximaFatura,
    parcela: totalPago / n,
    jurosTotal: totalPago - saldo,
    totalPago,
    atingiuTeto: semTeto > saldo * 2 + 0.005 || (saldo * taxaRotativo) / 100 > saldo,
  };
}

// ── Ciclo da fatura ─────────────────────────────────────────────────────────

const diasNoMes = (ano: number, mes: number) => new Date(Date.UTC(ano, mes + 1, 0)).getUTCDate();

/** Data em UTC; dia 31 vira o último dia em meses curtos. `mes` pode passar de 11. */
export function dataNoMes(ano: number, mes: number, dia: number): Date {
  const a = ano + Math.floor(mes / 12);
  const m = ((mes % 12) + 12) % 12;
  return new Date(Date.UTC(a, m, Math.min(dia, diasNoMes(a, m))));
}

const DIA_MS = 86_400_000;
export const diasEntre = (a: Date, b: Date) => Math.round((b.getTime() - a.getTime()) / DIA_MS);

export interface CicloCompra {
  fechamento: Date;
  vencimento: Date;
  diasParaPagar: number;
}

/** Vencimento da fatura que fecha em `mes`: no mesmo mês se vem depois do fechamento. */
function vencimentoDe(ano: number, mes: number, diaFecha: number, diaVence: number): Date {
  return dataNoMes(ano, diaVence > diaFecha ? mes : mes + 1, diaVence);
}

/** Em qual fatura a compra entra. Compra no dia do fechamento ainda entra na que fecha. */
export function cicloDaCompra(compra: Date, diaFecha: number, diaVence: number): CicloCompra {
  const ano = compra.getUTCFullYear();
  let mes = compra.getUTCMonth();
  if (compra > dataNoMes(ano, mes, diaFecha)) mes += 1;
  const vencimento = vencimentoDe(ano, mes, diaFecha, diaVence);
  return {
    fechamento: dataNoMes(ano, mes, diaFecha),
    vencimento,
    diasParaPagar: diasEntre(compra, vencimento),
  };
}

/** Próximo melhor dia: o dia seguinte ao fechamento, a partir de `hoje`. */
export function melhorDia(hoje: Date, diaFecha: number, diaVence: number): CicloCompra & { dia: Date } {
  let dia = hoje;
  for (let k = -1; k <= 1; k += 1) {
    const fecha = dataNoMes(hoje.getUTCFullYear(), hoje.getUTCMonth() + k, diaFecha);
    dia = new Date(fecha.getTime() + DIA_MS);
    if (dia >= hoje) break;
  }
  return { dia, ...cicloDaCompra(dia, diaFecha, diaVence) };
}

// ── Projeção de fatura ──────────────────────────────────────────────────────

export interface Compra {
  nome: string;
  parcela: number;
  faltam: number;
}

/** Total de parcelas em cada uma das próximas `meses` faturas. */
export function projetarFaturas(compras: Compra[], meses = 12): number[] {
  return Array.from({ length: meses }, (_, k) =>
    compras.reduce((soma, c) => soma + (k < c.faltam ? c.parcela : 0), 0),
  );
}

// ── Salário líquido ─────────────────────────────────────────────────────────

/**
 * Tabelas de 2026. INSS: Portaria Interministerial MPS/MF nº 13, de 9/1/2026.
 * IRRF: Receita Federal, "Tributação de 2026" (Leis 15.191/2025 e 15.270/2025).
 * Quando sair a portaria de 2027, troque os números e o ANO_TABELAS aqui e os
 * casos de teste em tools/calc.test.ts.
 */
export const ANO_TABELAS = 2026;

export const FAIXAS_INSS = [
  { ate: 1621.0, aliquota: 7.5 },
  { ate: 2902.84, aliquota: 9 },
  { ate: 4354.27, aliquota: 12 },
  { ate: 8475.55, aliquota: 14 },
];

export const FAIXAS_IRRF = [
  { ate: 2428.8, aliquota: 0, deduzir: 0 },
  { ate: 2826.65, aliquota: 7.5, deduzir: 182.16 },
  { ate: 3751.05, aliquota: 15, deduzir: 394.16 },
  { ate: 4664.68, aliquota: 22.5, deduzir: 675.49 },
  { ate: Infinity, aliquota: 27.5, deduzir: 908.73 },
];

export const DEDUCAO_DEPENDENTE = 189.59;
export const DESCONTO_SIMPLIFICADO = 607.2;

export function inss(bruto: number): number {
  let total = 0;
  let de = 0;
  for (const f of FAIXAS_INSS) {
    if (bruto <= de) break;
    total += ((Math.min(bruto, f.ate) - de) * f.aliquota) / 100;
    de = f.ate;
  }
  return total;
}

export function irrf(bruto: number, dependentes = 0): number {
  const deducao = Math.max(inss(bruto) + dependentes * DEDUCAO_DEPENDENTE, DESCONTO_SIMPLIFICADO);
  const base = Math.max(0, bruto - deducao);
  const faixa = FAIXAS_IRRF.find((f) => base <= f.ate)!;
  const imposto = Math.max(0, (base * faixa.aliquota) / 100 - faixa.deduzir);
  if (bruto <= 5000) return 0;
  const reducao = bruto <= 7350 ? Math.max(0, 978.62 - 0.133145 * bruto) : 0;
  return Math.max(0, imposto - reducao);
}

export interface Salario {
  bruto: number;
  inss: number;
  irrf: number;
  outros: number;
  liquido: number;
}

export function salarioLiquido(bruto: number, dependentes = 0, outros = 0): Salario {
  const i = inss(bruto);
  const r = irrf(bruto, dependentes);
  return { bruto, inss: i, irrf: r, outros, liquido: bruto - i - r - outros };
}
