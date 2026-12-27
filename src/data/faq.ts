// FAQ content in Portuguese (pt-BR). Rendered by Faq.astro, which drives the
// section markup AND the FAQPage JSON-LD.
//
// Answers must match what the app actually does — every claim below was
// checked against the app source (~/Git/meugrana) on 2026-07-30.
export interface FaqEntry {
  key: string;
  questionPt: string;
  answerPt: string;
}

export const faq: FaqEntry[] = [
  {
    key: "faq.q1",
    questionPt: "O MeuGrana é grátis? O que está incluído no plano gratuito?",
    answerPt:
      "Sim, o MeuGrana é grátis para baixar e usar. O plano gratuito inclui o dashboard mensal, registro de transações e acompanhamento de parcelas. O Premium desbloqueia cartões e parcelas ilimitados, projeção de 12 meses, categorias personalizadas, relatórios, exportação CSV e widgets extras — pagamento único de R$ 19,90 (acesso vitalício).",
  },
  {
    key: "faq.q13",
    questionPt: "Existe teste grátis do Premium?",
    answerPt:
      "Existe. Quando você cadastra sua primeira parcela ou seu primeiro cartão, começam 7 dias de Premium liberado — sem cartão de crédito, sem cobrança e sem renovação automática. Quando o período termina, nada é cobrado e nada some: o app continua funcionando no plano gratuito, com todos os seus lançamentos no lugar. Se quiser manter os recursos Premium, é uma compra única de R$ 19,90.",
  },
  {
    key: "faq.q8",
    questionPt: "O Premium é assinatura? Preciso cancelar depois?",
    answerPt:
      "Não é assinatura. O Premium do MeuGrana é uma compra única de R$ 19,90 pela App Store: você paga uma vez, o acesso é vitalício e não há nada para cancelar depois. Versões antigas do app chegaram a oferecer planos mensal e anual — quem assinou naquela época mantém o acesso e pode cancelar quando quiser em Ajustes → seu nome → Assinaturas.",
  },
  {
    key: "faq.q14",
    questionPt: "Preciso criar conta, informar e-mail ou CPF?",
    answerPt:
      "Não. Você baixa o app e já começa a usar — sem cadastro, sem e-mail, sem CPF e sem senha. Não existe uma “conta MeuGrana”: o app é seu e os dados são seus.",
  },
  {
    key: "faq.q2",
    questionPt: "Preciso conectar meu banco?",
    answerPt:
      "Não. O MeuGrana não usa Open Finance nem pede acesso ao seu banco. Você registra seus gastos manualmente em segundos — e seus dados ficam só no seu aparelho.",
  },
  {
    key: "faq.q4",
    questionPt: "Funciona offline?",
    answerPt:
      "Sim. O MeuGrana é offline-first: registrar gastos, ver parcelas e consultar o dashboard funciona sem internet.",
  },
  {
    key: "faq.q3",
    questionPt: "Meus dados ficam seguros? Onde são armazenados?",
    answerPt:
      "Seus lançamentos, cartões e informações de salário ficam armazenados no seu iPhone e, se você ativar a sincronização Premium, no seu iCloud pessoal — a que nós não temos acesso. Nenhum dado financeiro seu é enviado para os nossos servidores. Coletamos apenas estatísticas de uso anônimas (quais telas são abertas, por exemplo), que não incluem valores, nomes de lojas nem nada que identifique você.",
  },
  {
    key: "faq.q5",
    questionPt: "O que é a projeção de faturas e como funciona?",
    answerPt:
      "O MeuGrana soma todas as parcelas futuras de cada cartão e mostra quanto você vai pagar em cada fatura nos próximos 12 meses — antes de a fatura fechar, sem surpresas.",
  },
  {
    key: "faq.q15",
    questionPt: "Como o app sabe em qual fatura cada parcela vai cair?",
    answerPt:
      "Pelo dia de fechamento do cartão, que você informa ao cadastrá-lo. Compra feita antes do fechamento entra na fatura que já está aberta; feita depois, escorrega para a fatura seguinte. O MeuGrana aplica essa mesma regra a cada parcela, mês a mês — é por isso que a projeção bate com o que o banco cobra, em vez de simplesmente dividir o valor pelos meses do calendário.",
  },
  {
    key: "faq.q16",
    questionPt: "E se o parcelamento tiver juros? O que eu lanço no app?",
    answerPt:
      "Lance o valor total que você vai realmente pagar, ou seja, a soma de todas as parcelas — não o preço à vista. Assim cada parcela fica com o valor certo e a projeção das próximas faturas sai correta. Vale a dica: se a soma das parcelas for maior que o preço à vista, o parcelamento tem juros embutidos, mesmo quando é anunciado como “sem juros”.",
  },
  {
    key: "faq.q17",
    questionPt: "Dá para ver quanto do limite do cartão as parcelas já comprometem?",
    answerPt:
      "Dá. Ao cadastrar o cartão você informa o limite, e o MeuGrana mostra quanto da fatura já está tomado pelas parcelas em andamento e quanto ainda sobra. Costuma ser o número que mais assusta quem parcela muito: boa parte do limite do mês que vem já está gasta antes de o mês começar.",
  },
  {
    key: "faq.q6",
    questionPt: "Posso acompanhar vários cartões?",
    answerPt:
      "Sim. Adicione seus cartões de crédito com dia de fechamento e vencimento e veja parcelas e faturas por cartão. No Premium, cartões ilimitados.",
  },
  {
    key: "faq.q18",
    questionPt: "O que acontece quando eu termino de pagar um parcelamento?",
    answerPt:
      "O MeuGrana avança as parcelas sozinho conforme os meses passam — você não precisa marcar nada como pago. Na última parcela o app comemora com você, o parcelamento some das projeções seguintes e as faturas futuras ficam mais leves na hora. No plano gratuito, ele também libera espaço na sua cota de parcelamentos ativos.",
  },
  {
    key: "faq.q10",
    questionPt: "O app entende PIX, boleto e vale-refeição?",
    answerPt:
      "Sim. PIX, boleto, vale-refeição e outros métodos de pagamento brasileiros são nativos no MeuGrana — junto com INSS, IRRF e 13º salário no perfil de renda.",
  },
  {
    key: "faq.q19",
    questionPt: "Dá para lançar um gasto a partir de um print ou da foto do comprovante?",
    answerPt:
      "Dá. Compartilhe a imagem, o PDF ou o texto do comprovante com o MeuGrana pelo menu de compartilhamento do iPhone: o app lê o valor e o nome do estabelecimento e já abre o lançamento preenchido para você conferir e salvar. O reconhecimento acontece inteiro dentro do aparelho — a imagem não é enviada para lugar nenhum.",
  },
  {
    key: "faq.q20",
    questionPt: "Como registro contas fixas, como aluguel, luz e academia?",
    answerPt:
      "Marque o lançamento como recorrente e escolha o dia do mês. O MeuGrana repete a conta automaticamente todos os meses e pode te lembrar quando a data chegar, então aluguel, luz, internet e mensalidade da academia entram no resumo do mês sem você digitar tudo de novo.",
  },
  {
    key: "faq.q21",
    questionPt: "Dá para controlar gastos com assinaturas, tipo Netflix e Spotify?",
    answerPt:
      "Dá — e costuma ser a maior surpresa do mês. Cadastre cada assinatura como um gasto recorrente na categoria Streaming e o app soma tudo: aquelas mensalidades de R$ 20 ou R$ 50 que ninguém lembra viram um número só, e aí fica fácil decidir o que vale a pena manter.",
  },
  {
    key: "faq.q11",
    questionPt: "Lancei um gasto no mês errado. Dá para apagar ou corrigir?",
    answerPt:
      "Dá sim. Você pode apagar qualquer lançamento a qualquer momento — mas quase sempre não precisa: é só editar o lançamento e mudar a data. Todo gasto, receita ou compra parcelada tem uma data que você define, e é ela que decide em qual mês ele aparece. Corrigiu a data, o valor sai do mês errado e entra no mês certo automaticamente.",
  },
  {
    key: "faq.q12",
    questionPt: "Posso lançar gastos de meses anteriores para ter um panorama do ano?",
    answerPt:
      "Pode. Ao registrar um gasto ou uma receita você escolhe a data — inclusive de meses que já passaram. O lançamento entra no mês correspondente e o dashboard e os gráficos por categoria daquele mês são recalculados. Assim dá para preencher o histórico do ano aos poucos e comparar os meses; no Premium, os relatórios e tendências reúnem tudo em uma visão anual.",
  },
  {
    key: "faq.q22",
    questionPt: "O app calcula meu salário líquido, com INSS e IRRF?",
    answerPt:
      "Calcula. No perfil de renda você informa o salário bruto e o MeuGrana desconta INSS e IRRF pelas faixas vigentes, soma vale-refeição, vale-transporte e outros benefícios e mostra quanto de fato entra na sua conta. Dá para incluir o 13º salário e escolher se ele cai de uma vez em dezembro ou dividido entre novembro e dezembro.",
  },
  {
    key: "faq.q23",
    questionPt: "O MeuGrana avisa antes do fechamento e do vencimento da fatura?",
    answerPt:
      "Avisa. Você recebe um lembrete três dias antes de cada cartão fechar — a última chance de segurar uma compra para a fatura seguinte —, um aviso quando o vencimento se aproxima e outro no dia de pagar. O app também avisa quando um mês à frente vem pesado demais e quando um parcelamento chega ao fim. Todos os lembretes são opcionais e configuráveis.",
  },
  {
    key: "faq.q24",
    questionPt: "Tem widget para a tela de início?",
    answerPt:
      "Tem. Um widget mostra o resumo do mês (o que entrou, o que saiu e o que sobrou) e outro mostra a próxima fatura a vencer, direto na tela de início ou na tela de bloqueio. O plano gratuito inclui o widget de resumo; o Premium libera todos.",
  },
  {
    key: "faq.q25",
    questionPt: "Tem modo escuro?",
    answerPt:
      "Tem. Nos ajustes do app, o Premium libera a escolha entre claro, escuro e automático (acompanhando a aparência do iPhone).",
  },
  {
    key: "faq.q9",
    questionPt: "Posso exportar meus dados?",
    answerPt:
      "Sim. Com o Premium você exporta suas transações em CSV para usar em planilhas ou levar para onde quiser.",
  },
  {
    key: "faq.q26",
    questionPt: "Dá para importar meus dados de outro app ou de uma planilha?",
    answerPt:
      "Ainda não existe importação automática. Na prática, quase ninguém precisa: comece cadastrando os cartões e só os parcelamentos que ainda estão correndo — são alguns minutos de trabalho e isso já reconstrói as suas próximas 12 faturas. O histórico antigo você preenche aos poucos, se quiser. No sentido contrário, o Premium exporta tudo em CSV para a planilha.",
  },
  {
    key: "faq.q27",
    questionPt: "Comprei o Premium. Vale nos meus outros iPhones? E se eu trocar de aparelho?",
    answerPt:
      "Vale, desde que você use o mesmo ID Apple: em Ajustes → Restaurar compras o acesso volta sem pagar de novo. Para levar junto os lançamentos, ative a sincronização via iCloud (Premium) — os dados viajam pela sua conta pessoal do iCloud, nunca pelos nossos servidores.",
  },
  {
    key: "faq.q28",
    questionPt: "O MeuGrana substitui a planilha de gastos mensais?",
    answerPt:
      "Substitui — e sem a parte chata. Na planilha, você mantém fórmulas, abas e a projeção das parcelas na unha, e quase sempre para de atualizar depois de algumas semanas. O MeuGrana já nasce sabendo o que é parcela, fatura e dia de fechamento, e registra um gasto em segundos no celular, na hora da compra. Se ainda quiser sua planilha para outra coisa, o Premium exporta tudo em CSV.",
  },
  {
    key: "faq.q29",
    questionPt: "Qual a diferença entre o MeuGrana e apps como Mobills ou Organizze?",
    answerPt:
      "São apps mais amplos, com conexão bancária e cobrança por assinatura — e atendem bem quem quer isso. O MeuGrana foi construído em volta de um problema específico: as parcelas. Ele projeta a fatura de cada cartão pelos próximos 12 meses, não pede acesso ao seu banco, funciona offline e custa uma compra única de R$ 19,90 em vez de mensalidade. Se você quer o extrato bancário importado automaticamente, eles resolvem melhor; se você quer saber quanto das suas próximas faturas já está comprometido, o MeuGrana resolve melhor.",
  },
  {
    key: "faq.q7",
    questionPt: "Tem versão para Android?",
    answerPt: "Ainda não. O MeuGrana é exclusivo para iPhone (iOS 17 ou superior) no momento.",
  },
];
