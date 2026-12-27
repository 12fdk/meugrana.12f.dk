// HTML of each calculator's result. Runs at build time (the page ships with a
// real worked example, no layout shift) and again in the browser on input.
import * as c from "./calc";
import { data, escapar, mesCurto, porcento, reais } from "./formato";

const linha = (rotulo: string, valor: string) => `<div><dt>${rotulo}</dt><dd>${valor}</dd></div>`;

/** The result is laid out like the thing it describes: a card bill. */
function fatura(titulo: string, total: string, linhas: string[], nota = ""): string {
  return `<p class="fatura-titulo">${titulo}</p><p class="fatura-total">${total}</p><dl>${linhas.join("")}</dl>${
    nota ? `<p class="fatura-nota">${nota}</p>` : ""
  }`;
}

export function resParcelas(valor: number, n: number, taxa: number): string {
  const p = c.parcelaFixa(valor, n, taxa);
  const juros = p * n - valor;
  return fatura(
    "Valor de cada parcela",
    `${n}x de ${reais(p)}`,
    [
      linha("Valor da compra", reais(valor)),
      linha("Juros no total", reais(juros)),
      linha("Total que você paga", reais(p * n)),
    ],
    juros > 0.005
      ? `Os juros deixam a compra ${porcento((juros / valor) * 100, 1)} mais cara.`
      : "Sem juros, o total é igual ao preço da compra.",
  );
}

export function resAvista(avista: number, parcela: number, n: number, rende: number): string {
  const total = parcela * n;
  const taxa = c.taxaEmbutida(avista, parcela, n);
  const hoje = c.valorPresente(parcela, n, rende);
  const dif = avista - hoje;
  const titulo =
    Math.abs(dif) < 0.01 ? "Dá no mesmo" : dif > 0 ? "Parcelar sai mais barato" : "Pagar à vista sai mais barato";
  return fatura(titulo, Math.abs(dif) < 0.01 ? reais(0) : `${reais(Math.abs(dif))} de diferença`, [
    linha("Total parcelado", reais(total)),
    linha("Diferença para o preço à vista", reais(total - avista)),
    linha("Juros embutidos", taxa > 0 ? `${porcento(taxa)} ao mês` : "nenhum"),
    linha("Equivale a", taxa > 0 ? `${porcento(c.taxaAnual(taxa), 1)} ao ano` : "0% ao ano"),
  ], `Conta feita com o seu dinheiro rendendo ${porcento(rende)} ao mês enquanto você paga as parcelas.`);
}

export function resRotativo(f: number, pago: number, tr: number, n: number, tp: number): string {
  const r = c.rotativo(f, pago, tr, n, tp);
  if (r.saldo === 0) {
    return fatura("Fatura paga por inteiro", reais(0), [linha("Vai para o rotativo", reais(0))], "Sem saldo em aberto, não há juros do rotativo.");
  }
  return fatura(
    "Volta na próxima fatura",
    reais(r.proximaFatura),
    [
      linha("Ficou sem pagar", reais(r.saldo)),
      linha("Juros de um mês no rotativo", reais(r.jurosRotativo)),
      linha(`Se parcelar em ${n}x`, `${n}x de ${reais(r.parcela)}`),
      linha("Total pago no fim", reais(r.totalPago)),
      linha("Juros no total", reais(r.jurosTotal)),
    ],
    r.atingiuTeto
      ? "O teto legal entrou em ação: os juros param quando chegam a 100% da dívida original."
      : "IOF, multa e juros de mora não entram nesta conta.",
  );
}

export function resMelhorDia(compra: Date, fecha: number, vence: number): string {
  const ciclo = c.cicloDaCompra(compra, fecha, vence);
  const m = c.melhorDia(compra, fecha, vence);
  return fatura("Próximo melhor dia de compra", data(m.dia), [
    linha("Prazo para pagar nesse dia", `${m.diasParaPagar} dias`),
    linha("Vence em", data(m.vencimento)),
    linha(`Comprando em ${data(compra)}`, `vence em ${data(ciclo.vencimento)}`),
    linha("Prazo nesse caso", `${ciclo.diasParaPagar} dias`),
  ], "Confira a data de fechamento no app do banco: ela pode mudar de um mês para o outro.");
}

export function resSalario(bruto: number, dependentes: number, outros: number): string {
  const s = c.salarioLiquido(bruto, dependentes, outros);
  return fatura("Cai na sua conta", reais(Math.max(0, s.liquido)), [
    linha("Salário bruto", reais(s.bruto)),
    linha("INSS", `− ${reais(s.inss)}`),
    linha("IRRF", s.irrf > 0 ? `− ${reais(s.irrf)}` : "isento"),
    linha("Outros descontos", s.outros > 0 ? `− ${reais(s.outros)}` : reais(0)),
  ], `Tabelas de ${c.ANO_TABELAS}. Os descontos oficiais somam ${porcento(bruto > 0 ? ((s.inss + s.irrf) / bruto) * 100 : 0, 1)} do bruto.`);
}

export function resFaturas(compras: c.Compra[], hoje: Date, renda = 0): string {
  const meses = c.projetarFaturas(compras);
  const max = Math.max(...meses, 1);
  const livre = meses.findIndex((v) => v === 0);
  const nome = (k: number) => mesCurto(c.dataNoMes(hoje.getUTCFullYear(), hoje.getUTCMonth() + 1 + k, 1));
  const barras = meses
    .map((v, k) => `<li><span>${nome(k)}</span><i style="--v:${((v / max) * 100).toFixed(1)}%"></i><b>${reais(v)}</b></li>`)
    .join("");
  const maior = [...compras].sort((a, b) => b.parcela * b.faltam - a.parcela * a.faltam)[0];
  return (
    fatura("Já comprometido na próxima fatura", reais(meses[0]), [
      linha("Soma das próximas 12 faturas", reais(meses.reduce((a, b) => a + b, 0))),
      linha("Primeiro mês sem parcelas", livre === -1 ? "depois de 12 meses" : nome(livre)),
      ...(renda > 0 ? [linha("Parte da sua renda", porcento((meses[0] / renda) * 100, 1))] : []),
      ...(maior ? [linha("Parcelamento que mais pesa", escapar(maior.nome || "Compra sem nome"))] : []),
    ]) + `<ol class="fatura-meses">${barras}</ol>`
  );
}
