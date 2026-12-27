// node --test tools/calc.test.ts   (Node 22.18+ strips the types)
import { test } from "node:test";
import assert from "node:assert/strict";
import * as c from "../src/lib/calc.ts";
import { lerNumero, reais, escapar } from "../src/lib/formato.ts";

const perto = (a: number, b: number, tol = 0.005) =>
  assert.ok(Math.abs(a - b) <= tol, `${a} != ${b}`);
const d = (s: string) => new Date(`${s}T00:00:00Z`);
const iso = (x: Date) => x.toISOString().slice(0, 10);

test("parcela fixa", () => {
  perto(c.parcelaFixa(1200, 12, 0), 100);
  perto(c.parcelaFixa(1000, 12, 2), 94.56);
});

test("taxa embutida inverte a parcela fixa", () => {
  for (const taxa of [0.5, 2, 9.43, 15.19]) {
    perto(c.taxaEmbutida(2000, c.parcelaFixa(2000, 10, taxa), 10), taxa, 1e-6);
  }
  assert.equal(c.taxaEmbutida(1000, 100, 10), 0);
  assert.equal(c.taxaEmbutida(1000, 90, 10), 0);
});

test("rotativo sem e com o teto de 100%", () => {
  const r = c.rotativo(2000, 1100, 15, 3, 0);
  perto(r.saldo, 900);
  perto(r.proximaFatura, 1035);
  perto(r.totalPago, 1035);
  assert.equal(r.atingiuTeto, false);
  const t = c.rotativo(2000, 0, 15, 24, 12);
  perto(t.totalPago, 4000);
  perto(t.jurosTotal, 2000);
  assert.equal(t.atingiuTeto, true);
  assert.equal(c.rotativo(500, 800, 15, 3, 5).saldo, 0);
});

// Tabela "Fatura Due Date" e "Closing Day Logic" do app.
test("ciclo da compra", () => {
  const ciclo = (compra: string, f: number, v: number) => {
    const r = c.cicloDaCompra(d(compra), f, v);
    return [iso(r.fechamento), iso(r.vencimento)];
  };
  assert.deepEqual(ciclo("2026-01-15", 15, 22), ["2026-01-15", "2026-01-22"]);
  assert.deepEqual(ciclo("2026-01-16", 15, 22), ["2026-02-15", "2026-02-22"]);
  assert.deepEqual(ciclo("2026-09-26", 25, 5), ["2026-10-25", "2026-11-05"]);
  assert.deepEqual(ciclo("2026-12-10", 25, 5), ["2026-12-25", "2027-01-05"]);
  assert.deepEqual(ciclo("2026-03-01", 15, 15), ["2026-03-15", "2026-04-15"]);
  assert.deepEqual(ciclo("2026-02-10", 31, 10), ["2026-02-28", "2026-03-10"]);
});

test("melhor dia é o seguinte ao fechamento", () => {
  const m = c.melhorDia(d("2026-12-27"), 25, 5);
  assert.equal(iso(m.dia), "2027-01-26");
  assert.equal(iso(m.vencimento), "2027-03-05");
  assert.equal(m.diasParaPagar, 38);
  assert.equal(iso(c.melhorDia(d("2026-12-26"), 25, 5).dia), "2026-12-26");
  assert.equal(iso(c.melhorDia(d("2026-03-01"), 31, 10).dia), "2026-03-01");
});

test("projeção", () => {
  const p = c.projetarFaturas([{ nome: "a", parcela: 100, faltam: 2 }, { nome: "b", parcela: 50, faltam: 20 }]);
  assert.equal(p.length, 12);
  assert.deepEqual(p.slice(0, 4), [150, 150, 50, 50]);
});

// BRAZILIAN_FINANCE_REFERENCE.md, no repositório do app.
test("salário líquido 2026", () => {
  for (const [bruto, liquido] of [[1500, 1387.5], [3000, 2751.4023], [5000, 4498.4891], [7000, 5463.7396], [10000, 7442.3663]]) {
    perto(c.salarioLiquido(bruto).liquido, liquido);
  }
  perto(c.inss(8475.55), 988.0879);
  perto(c.inss(15000), 988.0879);
  perto(c.irrf(8000), 1037.8545);
  assert.equal(c.irrf(5000, 2), 0);
  perto(c.irrf(6000), 385.1, 0.01); // exemplo com desconto simplificado/legal
  assert.equal(c.salarioLiquido(0).liquido, 0);
});

test("leitura e formatação", () => {
  assert.equal(lerNumero("R$ 1.234,56"), 1234.56);
  assert.equal(lerNumero("1.234"), 1234);
  assert.equal(lerNumero("1234.56"), 1234.56);
  assert.equal(lerNumero("2,5%"), 2.5);
  assert.ok(Number.isNaN(lerNumero("")) && Number.isNaN(lerNumero("abc")) && Number.isNaN(lerNumero("-5")));
  assert.equal(reais(1234.5), "R$ 1.234,50");
  assert.equal(escapar('<img src="x">'), "&lt;img src=&quot;x&quot;&gt;");
});
