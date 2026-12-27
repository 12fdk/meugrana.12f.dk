// Brazilian number formatting and parsing, shared by the build and the browser.
const brl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

export const reais = (v: number) => brl.format(v).replace(/\u00a0/g, " ");

export const porcento = (v: number, casas = 2) =>
  `${v.toLocaleString("pt-BR", { minimumFractionDigits: 0, maximumFractionDigits: casas })}%`;

export const data = (d: Date) =>
  d.toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

/** "jan. 2027" → "jan 2027" */
export const mesCurto = (d: Date) =>
  d.toLocaleDateString("pt-BR", { month: "short", year: "numeric", timeZone: "UTC" }).replace(".", "").replace(" de ", " ");

/** Lê "1.234,56", "R$ 1234,56", "1.234" e "1234.56". Devolve NaN se não for número. */
export function lerNumero(texto: string): number {
  let t = texto.replace(/R\$|%|\s/g, "");
  if (t.includes(",")) t = t.replace(/\./g, "").replace(",", ".");
  else if (/^\d{1,3}(\.\d{3})+$/.test(t)) t = t.replace(/\./g, "");
  return /^\d+(\.\d*)?$/.test(t) ? Number(t) : NaN;
}

export const escapar = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
