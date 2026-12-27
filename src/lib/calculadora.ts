// Browser side of the calculators: read fields, validate, re-render, track.
import { lerNumero } from "./formato";

interface Campo {
  min?: number;
  max?: number;
  inteiro?: boolean;
}

type Umami = { track: (evento: string, dados?: Record<string, unknown>) => void };
export const rastrear = (evento: string, dados: Record<string, unknown>) =>
  (window as unknown as { umami?: Umami }).umami?.track(evento, dados);

/** Reads a field. Shows the error next to it and returns null when invalid. */
export function lerCampo(input: HTMLInputElement, { min = 0, max = 1e9, inteiro = false }: Campo = {}): number | null {
  const v = lerNumero(input.value);
  const vazio = input.value.trim() === "" && !input.required;
  const ok = vazio || (v >= min && v <= max && (!inteiro || Number.isInteger(v)));
  const erro = document.getElementById(`${input.id}-erro`);
  input.setAttribute("aria-invalid", String(!ok));
  if (erro) erro.textContent = ok ? "" : `Digite um número${inteiro ? " inteiro" : ""} de ${min.toLocaleString("pt-BR")} a ${max.toLocaleString("pt-BR")}.`;
  return ok ? (vazio ? 0 : v) : null;
}

/**
 * Wires a calculator form. `calcular` returns the result HTML, or null while a
 * field is invalid (the last good result stays on screen, dimmed).
 */
export function iniciar(calcular: () => string | null) {
  const form = document.querySelector<HTMLFormElement>("form[data-calculadora]")!;
  const saida = document.querySelector<HTMLElement>("[data-resultado]")!;
  const nome = form.dataset.calculadora!;
  let usada = false;
  let concluida = 0;

  const atualizar = () => {
    const html = calcular();
    saida.toggleAttribute("data-antigo", html === null);
    if (html !== null) saida.innerHTML = html;
    return html !== null;
  };

  form.addEventListener("submit", (e) => e.preventDefault());
  form.addEventListener("input", () => {
    if (!usada) rastrear("calculadora-inicio", { calculadora: nome });
    usada = true;
    const ok = atualizar();
    // One result event per page view, once the person stops typing. No amounts.
    clearTimeout(concluida);
    if (ok && concluida !== -1) {
      concluida = window.setTimeout(() => {
        rastrear("calculadora-resultado", { calculadora: nome });
        concluida = -1;
      }, 1500);
    }
  });
  return atualizar;
}
