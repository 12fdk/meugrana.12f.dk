// Search landing pages: calculators and app pages. One list feeds the hub,
// the footer, the related links, sitemap.xml and llms.txt.
export interface Pagina {
  slug: string;
  tipo: "calculadora" | "app";
  /** Short name for links and breadcrumbs. */
  nome: string;
  /** <title>, up to 60 characters. */
  title: string;
  /** Meta description, up to 160 characters. */
  description: string;
  h1: string;
  /** Slugs of other pages in this list. */
  relacionadas: string[];
  /** Slugs of blog posts. */
  posts: string[];
  atualizado: string;
}

export const paginas: Pagina[] = [
  {
    slug: "simulador-de-fatura",
    tipo: "calculadora",
    nome: "Simulador de fatura",
    title: "Simulador de fatura do cartão: próximos 12 meses",
    description:
      "Some suas parcelas e veja quanto da fatura do cartão já está comprometido em cada um dos próximos 12 meses. Grátis, sem cadastro e direto no navegador.",
    h1: "Simulador de fatura do cartão para os próximos 12 meses",
    relacionadas: ["calculadora-de-parcelas", "controle-de-parcelas", "melhor-dia-de-compra-do-cartao"],
    posts: ["quanto-da-fatura-esta-comprometida", "como-organizar-compras-parceladas", "parcelas-ocupam-limite-do-cartao"],
    atualizado: "2026-12-27",
  },
  {
    slug: "calculadora-de-parcelas",
    tipo: "calculadora",
    nome: "Calculadora de parcelas",
    title: "Calculadora de parcelas: simule com e sem juros",
    description:
      "Calcule o valor da parcela, os juros e o total de uma compra parcelada de 1 a 120 vezes. Funciona com ou sem juros e mostra quanto a compra encarece.",
    h1: "Calculadora de parcelas com e sem juros",
    relacionadas: ["a-vista-ou-parcelado", "simulador-de-fatura", "controle-de-parcelas"],
    posts: ["parcelamento-com-juros-ou-sem-juros", "vale-a-pena-parcelar", "parcela-de-emprestimo-no-orcamento"],
    atualizado: "2026-12-27",
  },
  {
    slug: "a-vista-ou-parcelado",
    tipo: "calculadora",
    nome: "À vista ou parcelado",
    title: "À vista ou parcelado? Calculadora de juros embutidos",
    description:
      "Compare o preço à vista com o parcelado: a calculadora mostra os juros embutidos por mês e por ano e diz qual opção sai mais barata para você.",
    h1: "À vista ou parcelado: descubra os juros embutidos",
    relacionadas: ["calculadora-de-parcelas", "simulador-de-fatura", "controle-de-gastos"],
    posts: ["vale-a-pena-parcelar", "parcelamento-com-juros-ou-sem-juros", "como-evitar-compras-por-impulso"],
    atualizado: "2026-12-27",
  },
  {
    slug: "calculadora-juros-do-rotativo",
    tipo: "calculadora",
    nome: "Juros do rotativo",
    title: "Calculadora de juros do rotativo do cartão",
    description:
      "Pagou só uma parte da fatura? Calcule os juros do rotativo, quanto volta na próxima fatura e o total se parcelar, já com o teto legal de 100%.",
    h1: "Calculadora de juros do rotativo do cartão de crédito",
    relacionadas: ["simulador-de-fatura", "lembrete-de-fatura", "calculadora-de-parcelas"],
    posts: ["como-sair-do-rotativo-do-cartao", "minimo-do-cartao-o-que-oculta", "fatura-do-cartao-veio-alta-o-que-fazer"],
    atualizado: "2026-12-27",
  },
  {
    slug: "melhor-dia-de-compra-do-cartao",
    tipo: "calculadora",
    nome: "Melhor dia de compra",
    title: "Melhor dia de compra do cartão: calcule o seu",
    description:
      "Informe o fechamento e o vencimento do cartão e veja o melhor dia de compra, em qual fatura a compra entra e quantos dias você tem para pagar.",
    h1: "Qual é o melhor dia de compra do seu cartão?",
    relacionadas: ["lembrete-de-fatura", "simulador-de-fatura", "controle-de-cartao-de-credito"],
    posts: ["fechamento-da-fatura-como-funciona", "quantos-cartoes-de-credito-ter", "parcelas-ocupam-limite-do-cartao"],
    atualizado: "2026-12-27",
  },
  {
    slug: "calculadora-salario-liquido",
    tipo: "calculadora",
    nome: "Salário líquido",
    title: "Calculadora de salário líquido com INSS e IRRF",
    description:
      "Calcule o salário líquido CLT com INSS, IRRF, dependentes e outros descontos. Inclui a isenção do imposto de renda para quem ganha até R$ 5 mil por mês.",
    h1: "Calculadora de salário líquido com INSS e IRRF",
    relacionadas: ["controle-de-gastos", "simulador-de-fatura", "calculadora-de-parcelas"],
    posts: ["regra-50-30-20", "como-planejar-o-13-salario", "vale-refeicao-orcamento-mensal"],
    atualizado: "2026-12-27",
  },
  {
    slug: "controle-de-parcelas",
    tipo: "app",
    nome: "Controle de parcelas",
    title: "App de controle de parcelas do cartão para iPhone",
    description:
      "O MeuGrana reúne as parcelas de todos os seus cartões, mostra quanto falta e quando cada uma acaba. Grátis para começar, sem conectar o banco.",
    h1: "App de controle de parcelas do cartão",
    relacionadas: ["simulador-de-fatura", "controle-de-cartao-de-credito", "app-de-financas-sem-assinatura"],
    posts: ["melhor-app-para-controlar-parcelas", "como-organizar-compras-parceladas", "meus-cartoes-ou-meugrana"],
    atualizado: "2026-12-27",
  },
  {
    slug: "controle-de-cartao-de-credito",
    tipo: "app",
    nome: "Controle de cartão de crédito",
    title: "App para controle de cartão de crédito no iPhone",
    description:
      "Acompanhe fatura, limite, fechamento e vencimento de cada cartão de crédito em um app para iPhone. Sem senha do banco e sem cadastro.",
    h1: "App para controle de cartão de crédito",
    relacionadas: ["melhor-dia-de-compra-do-cartao", "lembrete-de-fatura", "controle-de-parcelas"],
    posts: ["quantos-cartoes-de-credito-ter", "limite-baixo-cartao-credito", "cartao-adicional-controlar-gastos-familia"],
    atualizado: "2026-12-27",
  },
  {
    slug: "controle-de-gastos",
    tipo: "app",
    nome: "Controle de gastos",
    title: "App de controle de gastos no iPhone, sem conectar banco",
    description:
      "Anote gastos em PIX, boleto, cartão e vale-refeição e veja o resumo do mês por categoria. App de controle de gastos grátis para iPhone, que funciona offline.",
    h1: "App de controle de gastos para iPhone",
    relacionadas: ["calculadora-salario-liquido", "app-de-financas-sem-assinatura", "controle-de-parcelas"],
    posts: ["como-anotar-gastos-no-celular", "planilha-de-gastos-mensais-alternativa", "app-de-financas-sem-conectar-banco"],
    atualizado: "2026-12-27",
  },
  {
    slug: "lembrete-de-fatura",
    tipo: "app",
    nome: "Lembrete de fatura",
    title: "Lembrete de fatura: aviso de fechamento e vencimento",
    description:
      "Receba no iPhone o lembrete de fechamento e de vencimento da fatura de cada cartão. Evite atraso, multa e rotativo sem conectar o banco.",
    h1: "Lembrete de fatura do cartão no iPhone",
    relacionadas: ["melhor-dia-de-compra-do-cartao", "calculadora-juros-do-rotativo", "controle-de-cartao-de-credito"],
    posts: ["fechamento-da-fatura-como-funciona", "fatura-do-cartao-veio-alta-o-que-fazer", "minimo-do-cartao-o-que-oculta"],
    atualizado: "2026-12-27",
  },
  {
    slug: "app-de-financas-sem-assinatura",
    tipo: "app",
    nome: "App sem assinatura",
    title: "App de finanças sem assinatura: pague uma vez",
    description:
      "Procura um app de finanças sem mensalidade? O MeuGrana é grátis para começar e o Premium é compra única, com acesso vitalício. Veja o que cada plano inclui.",
    h1: "App de finanças sem assinatura e sem mensalidade",
    relacionadas: ["controle-de-gastos", "controle-de-parcelas", "a-vista-ou-parcelado"],
    posts: ["mobills-ou-organizze-qual-escolher", "assinatura-mensal-ou-anual", "como-controlar-gastos-com-assinaturas"],
    atualizado: "2026-12-27",
  },
];

export const paginaUrl = (slug: string) => `/${slug}/`;
export const HUB_URL = "/calculadoras/";
export const calculadoras = paginas.filter((p) => p.tipo === "calculadora");
export const paginasApp = paginas.filter((p) => p.tipo === "app");

export function pagina(slug: string): Pagina {
  const p = paginas.find((x) => x.slug === slug);
  if (!p) throw new Error(`paginas.ts: slug desconhecido "${slug}"`);
  return p;
}

/** Tools and app pages that point at a blog post, so the post can link back. */
export const paginasDoPost = (post: string) => paginas.filter((p) => p.posts.includes(post));
