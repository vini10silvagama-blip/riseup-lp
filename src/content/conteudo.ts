// =====================================================================
// TODOS OS TEXTOS DA LANDING PAGE
// Para alterar a copy, edite apenas este arquivo. Os componentes em
// src/components/ só cuidam do layout.
//
// Página principal (StoryBrand): hero → problema → guia (com a história
// ilustrativa) → cases (desligada até haver case real) → plano → pilares →
// conta e esforço do dono → sucesso x fracasso → garantia → fechamento
// (leva para /diagnostico) → FAQ.
// Oferta atual: Comercial Assumido — assumimos o comercial do contato à cadeira.
// Página /diagnostico (link da bio): textos em `paginaDiagnostico`, no fim do arquivo.
// Títulos com palavra em destaque (ciano) usam { antes, destaque, depois }.
// Textos entre colchetes, como [PRAZO], são placeholders pendentes.
// =====================================================================

export type TituloDestaque = { antes: string; destaque?: string; depois?: string };

// Frase central da marca: aparece no hero e no fechamento (diagnóstico)
const fraseCentral = { antes: 'Previsibilidade \nnão é sorte. ', destaque: 'É sistema.' };

// ---------------------------------------------------------------------
// Geral (SEO e links)
// ---------------------------------------------------------------------
export const site = {
  titulo: 'Rise Up Odonto — Previsibilidade não é sorte. É sistema.',
  descricao:
    'Para clínicas independentes de implante que já recebem contatos: assumimos o comercial do contato à cadeira, sem anúncios e sem promessa de número. A entrada é pelo diagnóstico.',
  nomeMarca: 'Rise Up Odonto',
  instagram: '@felipecostainc',
  instagramUrl: 'https://www.instagram.com/felipecostainc/',
};

// Destinos dos links (âncoras das seções)
export const links = {
  quemSomos: '#sobre',
  comoFunciona: '#como-funciona',
  perguntas: '#perguntas',
  // Página própria do diagnóstico (link da bio do Instagram)
  diagnostico: '/diagnostico',
};

// ---------------------------------------------------------------------
// 0. Cabeçalho
// ---------------------------------------------------------------------
export const cabecalho = {
  menu: [
    { texto: 'Quem somos', href: links.quemSomos },
    { texto: 'Como funciona', href: links.comoFunciona },
    { texto: 'Perguntas', href: links.perguntas },
  ],
  botao: { texto: 'Pedir diagnóstico', href: links.diagnostico },
  abrirMenu: 'Abrir menu',
  fecharMenu: 'Fechar menu',
};

// ---------------------------------------------------------------------
// 1. Hero — o que resolvemos, para quem e o próximo passo
// ---------------------------------------------------------------------
export const hero = {
  etiqueta: 'Para clínicas independentes de implante',
  // Nome da oferta, em linha discreta acima do título
  oferta: 'Comercial Assumido · do contato à cadeira',
  // O "\n" marca onde o título quebra a linha no computador (no celular ele quebra sozinho)
  titulo: fraseCentral as TituloDestaque,
  subtitulo:
    'Sua clínica já recebe contatos. O paciente se perde entre o WhatsApp e a cadeira. Nós assumimos esse caminho: atendimento, qualificação, agendamento, confirmação, resgate de faltas e follow-up de orçamentos.',
  botaoPrincipal: { texto: 'Quero meu diagnóstico', href: links.diagnostico },
  notaBotao: 'Sem anúncios e sem promessa de número.',
};

// ---------------------------------------------------------------------
// 2. Problema — o vilão e os vazamentos
// ---------------------------------------------------------------------
export const problema = {
  sobretitulo: 'O problema',
  titulo: 'Depender de indicação não é estratégia. É risco.',
  subtitulo:
    'Você é bom no que faz. Então por que a clínica não cresce com constância? Porque o paciente chega e escapa no meio do caminho: ninguém responde rápido, ninguém acompanha.',
  link: { texto: 'Descobrir onde minha clínica perde', href: links.diagnostico },
  jornadaTitulo: 'Onde o paciente escapa',
  etapas: [
    { nome: 'Resposta lenta', texto: 'O paciente fala com outra clínica.' },
    { nome: 'Preço sem investigar', texto: 'Passam o valor antes de entender o caso.' },
    { nome: 'Faltas', texto: 'Buracos na agenda.' },
    { nome: '“Vou pensar”', texto: 'Orçamento parado, sem ninguém acompanhar.' },
    { nome: 'Zero follow-up', texto: 'Pacientes e orçamentos antigos esquecidos.' },
  ],
};

// ---------------------------------------------------------------------
// 3. Guia — empatia e autoridade (âncora "Quem somos")
// ---------------------------------------------------------------------
export const guia = {
  sobretitulo: 'Quem está com você',
  titulo: 'A gente sabe como é frustrante ter uma equipe técnica ótima e não saber como o mês vai fechar.',
  texto:
    'A franquia briga no preço, o atendimento deixa contato para trás e o paciente vai embora. Sua técnica é boa. Seu comercial precisa acompanhar.',
  autoridade: [
    'Especialização em inside sales para odontologia',
    'Conhecimento profundo do mercado odontológico',
    'Foco em um só problema: o caminho entre o contato e a cadeira',
  ],
  socios: [
    // "foto" é o nome do arquivo em src/assets/socios/ (sem extensão)
    { nome: 'Vinicius Gama', foto: 'vinicius', alt: 'Vinicius Gama, sócio da Rise Up Odonto' },
    { nome: 'Felipe Costa', foto: 'felipe', alt: 'Felipe Costa, sócio da Rise Up Odonto' },
  ],
  // Texto do selo circular (decorativo): um anel contínuo que gira devagar
  selo: { anel: 'PREVISIBILIDADE • É SISTEMA • ' },
  // História ilustrativa (substitui a faixa de clientes: nenhum cliente é citado sem prova).
  // Não é caso real: nada de nome de clínica, depoimento, logo ou resultado de cliente.
  historia: {
    etiqueta: 'História ilustrativa',
    titulo: 'Uma história típica de clínica de implante',
    antes:
      'Ele era bom de implante. Paciente indicava, colega respeitava. Mas todo domingo ele abria a planilha sem saber se o mês ia fechar. Não faltava contato: eram cerca de 180 por mês. O paciente chamava, esperava resposta, avaliava, ouvia o preço e sumia. Tinha orçamento parado havia meses e ninguém ia atrás.',
    depois:
      'Quando o comercial foi assumido, cada contato passou a ter próximo passo, cada falta passou a ser resgatada e cada orçamento parado voltou a ser acompanhado. Toda segunda, o dono passou a saber quantas avaliações entram na semana.',
    nota: 'História ilustrativa com números típicos. O diagnóstico mostra os números reais da sua clínica.',
  },
};

// ---------------------------------------------------------------------
// 3b. Cases (vídeo + prints) — PROVA REAL. Fica DESLIGADA até existir case autorizado.
//
// Para ativar quando o Felipe mandar os arquivos:
//  1. Prints em src/assets/cases/ (PNG/JPG). ANTES de salvar, borrar nomes, telefones, fotos e
//     qualquer dado de paciente. Nunca publicar dado pessoal ou de saúde.
//  2. Vídeo: arquivo em public/cases/ (ex.: '/cases/case-1.mp4') ou link de incorporação
//     (YouTube, Vimeo). Capa opcional em src/assets/cases/.
//  3. Preencher os campos abaixo com o case real e trocar `publicar` para true.
// Resultado é fato passado, com contexto. Nunca vira promessa para a próxima clínica.
// Enquanto `publicar` for false, a seção não aparece no site publicado; no `npm run dev`
// aparece uma prévia com caixas de exemplo, para conferir o layout.
// ---------------------------------------------------------------------
export const cases = {
  publicar: false,
  sobretitulo: 'Prova real',
  titulo: 'Cases',
  subtitulo: 'O que já aconteceu em clínicas que atendemos, com contexto. Resultado passado não é promessa para a sua clínica.',
  principal: {
    titulo: '[TÍTULO DO CASE]',
    video: {
      // 'arquivo' (src = caminho em public/) ou 'embed' (src = link de incorporação)
      tipo: 'arquivo' as 'arquivo' | 'embed',
      src: '',
      // nome do arquivo da capa em src/assets/cases/ (sem pasta); vazio = fundo escuro
      capa: '',
      proporcao: '16/9' as '16/9' | '9/16',
      rotulo: 'Assistir ao case',
      pendente: '[VÍDEO DO CASE]',
    },
    campos: [
      { rotulo: 'Tipo de clínica', valor: '[TIPO DE CLÍNICA]' },
      // só com autorização da clínica; vazio = o campo some
      { rotulo: 'Cidade ou região', valor: '[CIDADE/REGIÃO, SE AUTORIZADO]' },
      { rotulo: 'Problema antes', valor: '[PROBLEMA ANTES]' },
      { rotulo: 'O que foi assumido', valor: '[O QUE FOI ASSUMIDO]' },
      { rotulo: 'Prazo', valor: '[PRAZO]' },
      { rotulo: 'Resultado, com contexto', valor: '[RESULTADO PASSADO COM CONTEXTO]' },
    ],
  },
  printsTitulo: 'Prints da operação',
  // arquivo = nome em src/assets/cases/; alt descreve o que aparece (já sem dados pessoais)
  prints: [
    { arquivo: '', alt: '', legenda: 'Orçamento parado retomado', pendente: '[PRINT DE CONVERSA – dados borrados]' },
    { arquivo: '', alt: '', legenda: 'Falta resgatada no mesmo dia', pendente: '[PRINT DE AGENDA – dados borrados]' },
    { arquivo: '', alt: '', legenda: 'Resumo de segunda-feira', pendente: '[PRINT DO RESUMO SEMANAL – dados borrados]' },
  ],
  avisoPrevia: 'Prévia: esta seção só aparece no modo de desenvolvimento até haver case real autorizado.',
};

// ---------------------------------------------------------------------
// 4. Plano em 3 passos (âncora "Como funciona")
// ---------------------------------------------------------------------
export const comoFunciona = {
  sobretitulo: 'O plano',
  titulo: 'Três passos para ter previsibilidade',
  etapas: [
    {
      nome: 'Diagnóstico do vazamento',
      texto: 'Mostramos onde sua clínica perde paciente, do primeiro contato ao orçamento, e qual vazamento corrigir primeiro.',
    },
    {
      nome: 'Comercial Assumido',
      texto: 'Assumimos o caminho do contato à cadeira: atendimento, qualificação, agendamento, confirmação, resgate de faltas e follow-up de orçamentos parados. Sua equipe cuida do presencial, da avaliação e do fechamento.',
    },
    {
      nome: 'Previsibilidade',
      texto: 'Toda segunda você recebe o resumo da semana. Revisamos os números com você e ajustamos o que ainda vaza.',
    },
  ],
  // Tempo até o primeiro sinal (linha do tempo abaixo dos passos)
  linhaTempo: {
    titulo: 'Tempo até o primeiro sinal',
    etapas: [
      'Diagnóstico e mapa de vazamentos',
      'Operação essencial no ar em até 7 dias',
      'Primeiro resumo na primeira segunda-feira',
      'Revisão do ponto de equilíbrio em 90 dias',
    ],
  },
  // Rise Connect como parte do sistema (faixa escura abaixo dos passos)
  crm: {
    etiqueta: 'Rise Connect',
    texto: 'Quem responde, qualifica, agenda, confirma e faz o follow-up é a Rise Up, com tudo registrado no CRM. Sua equipe registra só o resultado presencial. Seguimos as regras da sua clínica, o Código de Ética Odontológica do CFO e a LGPD.',
  },
};

// ---------------------------------------------------------------------
// 4a. Pilares do Comercial Assumido
// ---------------------------------------------------------------------
export const pilares = {
  sobretitulo: 'Os pilares',
  titulo: { antes: 'O que o ', destaque: 'Comercial Assumido', depois: ' segura' } as TituloDestaque,
  rotuloPilar: 'Pilar',
  itens: [
    {
      nome: 'Atendimento',
      icone: 'mensagem',
      frase: 'Paciente que espera, chama outra clínica.',
      texto: 'Resposta rápida e qualificação no WhatsApp, dentro das regras da clínica, para o contato não esfriar.',
      caixa: 'Quem chamou hoje recebe próximo passo hoje.',
    },
    {
      nome: 'Agenda',
      icone: 'calendario',
      frase: 'Avaliação marcada não é avaliação realizada.',
      texto: 'Confirmação, lembrete e resgate de falta para a cadeira não ficar vazia por esquecimento.',
      caixa: 'Falta não vira buraco. Vira reagendamento.',
    },
    {
      nome: 'Follow-up',
      icone: 'conversao',
      frase: 'Orçamento parado não é orçamento perdido.',
      texto: 'Acompanhamento de quem disse “vou pensar” e reativação da base antiga, com registro no CRM.',
      caixa: 'Nenhum orçamento fica esquecido na gaveta.',
    },
  ],
  fechamento: { antes: 'Três pilares, um caminho só: ', destaque: 'do contato à cadeira.' } as TituloDestaque,
};

// ---------------------------------------------------------------------
// 4b. Viabilidade (sem publicar preço) e esforço do dono
// ---------------------------------------------------------------------
export const viabilidade = {
  conta: {
    sobretitulo: 'Viabilidade',
    titulo: 'A conta é simples',
    texto:
      'Um CRC interno custa salário, encargos, férias, treinamento, rotatividade e só trabalha no horário dele. O Comercial Assumido opera o caminho inteiro, com processo, registro e resumo semanal. Na proposta, comparamos o investimento com o custo da sua estrutura atual, com o valor parado nos seus orçamentos e com a margem de um implante adicional por mês.',
    nota: 'É uma conta com os números da sua clínica, não uma promessa de resultado.',
  },
  esforco: {
    titulo: 'Você não troca de número, não troca de equipe e não vira gestor de CRM.',
    texto:
      'Trabalhamos no WhatsApp oficial da clínica. Sua secretária continua cuidando de quem está na recepção e registra o resultado presencial. Você recebe o resumo semanal e decide só as exceções.',
  },
};

// ---------------------------------------------------------------------
// 4c. Garantia — de operação e de processo, nunca de pacientes ou faturamento
// ---------------------------------------------------------------------
export const garantia = {
  sobretitulo: 'Garantia',
  titulo: { antes: 'Garantia de operação, ', destaque: 'não promessa de milagre.' } as TituloDestaque,
  subtitulo: 'Não garantimos número de pacientes, avaliações ou faturamento. Garantimos o que depende da gente.',
  itens: [
    {
      nome: 'No ar em até 7 dias',
      texto:
        'Operação essencial no ar em até 7 dias após briefing, acessos e regras aprovadas, nas primeiras clínicas. Se faltar algo por nossa responsabilidade, você não paga a mensalidade até ficar pronto.',
    },
    {
      nome: 'Ponto de equilíbrio em 90 dias',
      texto:
        'Se o faturamento rastreado no CRM que passou pela operação não cobrir o valor pago à Rise Up, continuamos operando sem mensalidade até cobrir, respeitadas as condições combinadas de volume, registro no CRM e manutenção das condições comerciais da clínica.',
    },
    {
      nome: 'Rotina cumprida',
      texto: 'Todo contato respondido dentro das regras combinadas, todo orçamento parado acompanhado e resumo semanal entregue.',
    },
  ],
};

// ---------------------------------------------------------------------
// 5. Sucesso x fracasso — a vida do dono com e sem sistema
// ---------------------------------------------------------------------
export const paraQuem = {
  titulo: 'O que muda na sua vida de dono',
  subtitulo: 'É a diferença entre torcer pro mês fechar e já saber como ele vai fechar.',
  sim: {
    titulo: 'Com sistema',
    itens: [
      'Você fecha o mês sem frio na barriga.',
      'Paga a equipe em dia, sem aperto.',
      'Sobra tempo pra família.',
      'A clínica vira referência na sua região.',
    ],
  },
  nao: {
    titulo: 'Sem sistema',
    itens: [
      'Continua esperando indicação pra encher a agenda.',
      'Briga no preço com a franquia da esquina.',
      'Tem cadeira vazia e orçamento parado na gaveta.',
      'Passa o dia apagando incêndio em vez de cuidar da clínica.',
    ],
  },
};

// ---------------------------------------------------------------------
// 6. Fechamento — repete a frase central e leva para a página /diagnostico
// ---------------------------------------------------------------------
export const fechamento = {
  titulo: fraseCentral as TituloDestaque,
  texto: 'Comece descobrindo onde sua clínica está perdendo paciente.',
  botao: { texto: 'Quero meu diagnóstico', href: links.diagnostico },
};

// ---------------------------------------------------------------------
// 7. FAQ (só as objeções que travam a decisão) + rodapé
// ---------------------------------------------------------------------
export const faq = {
  sobretitulo: 'Antes de decidir',
  titulo: 'Respostas diretas, sem promessa.',
  perguntas: [
    {
      q: 'Vocês garantem resultado?',
      a: 'Não garantimos número de pacientes, avaliações, fechamentos ou faturamento. Garantimos a operação: a operação essencial no ar em até 7 dias após briefing, acessos e regras aprovadas, nas primeiras clínicas (se atrasar por nossa responsabilidade, você não paga a mensalidade até ficar pronto), todo contato respondido dentro das regras combinadas, todo orçamento parado acompanhado e resumo semanal entregue. Em 90 dias, revisamos o ponto de equilíbrio: se o faturamento rastreado no CRM que passou pela operação não cobrir o valor pago à Rise Up, seguimos operando sem mensalidade até cobrir, nas condições combinadas.',
    },
    {
      q: 'Para quem é?',
      a: 'Clínicas independentes, de porte médio ou grande, com implante como tratamento principal, equipe de atendimento e um dono que quer vender mais implantes. Atender convênio não exclui: o que importa é você querer vender mais implantes particulares para quem já chega. Só não atendemos franquias.',
    },
    {
      q: 'Vocês fazem anúncios?',
      a: 'Não. Nem anúncios, nem captação, nem redes sociais. Sua clínica já recebe contatos: o Comercial Assumido cuida do que acontece depois que o paciente chama, até ele sentar na cadeira.',
    },
    {
      q: 'Vou ter que trocar minha equipe?',
      a: 'Não. Trabalhamos no WhatsApp oficial da clínica e assumimos o caminho do contato à cadeira. Sua equipe continua com você: cuida da recepção, da avaliação, das condições de pagamento e do fechamento, e registra o resultado presencial no CRM.',
    },
    {
      q: 'Em quanto tempo a clínica fica mais previsível?',
      a: 'Não existe prazo fixo, porque depende do ponto de partida da clínica. O caminho é este: diagnóstico e mapa de vazamentos, operação essencial no ar em até 7 dias, primeiro resumo na primeira segunda-feira e revisão do ponto de equilíbrio em 90 dias. Você acompanha os números desde a primeira semana.',
    },
  ],
};

export const rodape = {
  links: cabecalho.menu,
  direitos: '© 2026 Rise Up Odonto. Todos os direitos reservados.',
};

// =====================================================================
// PÁGINA /diagnostico (link da bio do Instagram)
// Um objetivo só: pedir o diagnóstico. Reaproveita os componentes da
// página principal; cada bloco abaixo tem o mesmo formato do bloco
// equivalente lá em cima.
// =====================================================================
const irParaFormulario = '#formulario';

export const paginaDiagnostico = {
  seo: {
    titulo: 'Diagnóstico de vazamentos — Rise Up Odonto',
    descricao:
      'Para clínicas independentes de implante que já recebem contatos: descubra onde o paciente se perde entre o contato e a cadeira. O diagnóstico é a entrada do Comercial Assumido da Rise Up.',
  },

  // 1. Topo simples: só logo e botão
  topo: {
    menu: [] as { texto: string; href: string }[],
    botao: { texto: 'Pedir diagnóstico', href: irParaFormulario },
  },

  // 2. Hero
  hero: {
    etiqueta: 'Para clínicas independentes de implante',
    titulo: {
      antes: 'Descubra onde sua clínica perde paciente ',
      destaque: 'entre o contato e a cadeira.',
    } as TituloDestaque,
    subtitulo:
      'Sua clínica já recebe contatos. Nós assumimos o comercial do contato à cadeira, sem anúncios e sem promessa de número, e tudo começa aqui: uma reunião para mapear onde o paciente se perde.',
    botaoPrincipal: { texto: 'Quero meu diagnóstico', href: irParaFormulario },
    notaBotao: 'Gratuito e sem compromisso.',
  },

  // 3. Sinais do problema (mesmo formato da seção "Problema")
  sinais: {
    sobretitulo: 'Sinais',
    titulo: 'Algum desses sinais acontece na sua clínica?',
    subtitulo: 'Se você respondeu sim, tem paciente escapando entre o contato e a cadeira.',
    link: { texto: 'Quero descobrir onde perco', href: irParaFormulario },
    jornadaTitulo: 'Sinais de vazamento',
    etapas: [
      { nome: 'O paciente some no WhatsApp', texto: 'A conversa esfria e ninguém retoma.' },
      { nome: 'Orçamento parado no “vou pensar”', texto: 'E ninguém acompanha a decisão.' },
      { nome: 'Faltas na agenda', texto: 'Horários vazios que ninguém recupera.' },
      { nome: 'Ninguém sabe quantas avaliações entram na semana', texto: 'Sem esse número, não existe previsibilidade.' },
    ],
  },

  // 4. O que você recebe: o mapa de vazamentos (exemplos ilustrativos)
  recebe: {
    titulo: 'O que você recebe: o mapa de vazamentos em uma página',
    subtitulo: 'Você enxerga onde o paciente se perde e por onde começar.',
    rotuloSolucao: 'No mapa',
    cards: [
      {
        icone: 'grafico',
        dor: '“Em que etapa eu perco mais?”',
        solucao: 'O funil da sua clínica, do contato ao orçamento fechado.',
        ilustracao: { tipo: 'funil', itens: ['Contatos', 'Agend.', 'Comp.', 'Fech.'] },
      },
      {
        icone: 'lista-check',
        dor: '“O que está mais fraco na operação?”',
        solucao: 'Uma pontuação para cada área: atendimento, agenda e follow-up.',
        ilustracao: { tipo: 'checklist', itens: ['Atendimento 6/10', 'Agenda 8/10', 'Follow-up 3/10'] },
      },
      {
        icone: 'mensagem',
        dor: '“Quanto está parado esperando decisão?”',
        solucao: 'O valor parado em orçamentos sem acompanhamento.',
        ilustracao: { tipo: 'conversa', itens: ['Orçamento enviado', 'Sem retorno há 21 dias'] },
      },
      {
        icone: 'alvo',
        dor: '“Por onde eu começo?”',
        solucao: 'Os 3 vazamentos prioritários, em ordem de impacto.',
        ilustracao: { tipo: 'acompanhamento', itens: ['1º', '2º', '3º'] },
      },
    ],
    manifesto: {
      antes: 'Exemplos ilustrativos. Não prometemos número de pacientes, avaliações ou faturamento. ',
      destaque: 'O mapa é apresentado na reunião, junto com a proposta.',
    } as TituloDestaque,
    botao: { texto: 'Quero meu mapa de vazamentos', href: irParaFormulario },
  },

  // 5. Como funciona em 3 passos (mesmo formato do "Plano")
  passos: {
    sobretitulo: 'Como funciona',
    titulo: 'Três passos, sem complicação',
    etapas: [
      { nome: 'Você pede', texto: 'Preenche o formulário curto aqui da página.' },
      { nome: 'Reunião de coleta', texto: 'Levantamos os dados de atendimento, agenda e orçamentos da sua clínica.' },
      { nome: 'Reunião de apresentação', texto: 'Apresentamos o mapa de vazamentos e a proposta do Comercial Assumido para a sua clínica.' },
    ],
  },

  // 6. Para quem é e para quem não é (ICP do CLAUDE.md)
  paraQuem: {
    titulo: 'Para quem é o diagnóstico',
    subtitulo: 'Não é pra toda clínica. É pra esse perfil aqui.',
    sim: {
      titulo: 'É para você se…',
      itens: [
        'Sua clínica é independente, de porte médio ou grande.',
        'Implante é o tratamento principal.',
        'O dono decide e tem equipe de atendimento.',
        'Recebe contatos e tem orçamentos parados.',
        'Atende convênio e quer vender mais implantes particulares.',
      ],
    },
    nao: {
      titulo: 'Não é para você se…',
      itens: [
        'Sua clínica é uma franquia.',
        'Procura milagre ou promessa de número.',
      ],
    },
  },

  // 7. Formulário em 2 etapas — só existe nesta página (só visual: não envia para nenhum serviço)
  formulario: {
    sobretitulo: 'Diagnóstico',
    titulo: 'Peça seu diagnóstico',
    texto:
      'Você sai sabendo onde perde paciente, qual vazamento corrigir primeiro e se o Comercial Assumido faz sentido para a sua clínica. Preencha em 2 etapas e receba os próximos passos para agendar a reunião.',
  analisamosTitulo: 'O que analisamos',
  analisamos: [
    'Tempo de resposta aos contatos',
    'Agendamentos, faltas e cancelamentos',
    'Orçamentos parados e follow-up',
    'Quanto a clínica depende de indicação',
  ],
  formulario: {
    titulo: 'Solicite seu diagnóstico',
    etapa: (n: number) => `Etapa ${n} de 2`,
    concluido: 'Concluído',
    selecione: 'Selecione',
    etapa1: [
      { nome: 'nome', rotulo: 'Nome', tipo: 'text', placeholder: 'Seu nome…', autocomplete: 'name' },
      { nome: 'whatsapp', rotulo: 'WhatsApp', tipo: 'tel', placeholder: '(00) 00000-0000', autocomplete: 'tel' },
      // Os 3 primeiros campos ocupam a linha inteira; os 2 últimos dividem a linha no computador.
      // Cidade fica na linha inteira para o exemplo não ser cortado.
      { nome: 'cidade', rotulo: 'Cidade/UF', tipo: 'text', placeholder: 'Ex.: Vitória da Conquista/BA', autocomplete: 'address-level2' },
      { nome: 'clinica', rotulo: 'Nome da clínica', tipo: 'text', placeholder: 'Nome da clínica…', autocomplete: 'organization' },
      { nome: 'instagram', rotulo: 'Instagram da clínica', tipo: 'text', placeholder: '@suaclinica', autocomplete: 'off' },
    ],
    continuar: 'Continuar',
    etapa2: [
      { nome: 'tratamento', rotulo: 'Tratamento principal da clínica', opcoes: ['Implante', 'Outro tratamento de alto ticket', 'Clínica geral'] },
      { nome: 'contatos', rotulo: 'Contatos por mês', opcoes: ['Até 50', '50 a 150', '150 a 300', 'Mais de 300', 'Não sei'] },
      { nome: 'responde', rotulo: 'Quem responde os contatos', opcoes: ['Recepção', 'O dono', 'Equipe comercial', 'Ninguém definido'] },
      { nome: 'orcamentos', rotulo: 'Quem acompanha orçamentos parados', opcoes: ['Recepção', 'O dono', 'Equipe comercial', 'Ninguém'] },
      { nome: 'gargalo', rotulo: 'Onde mais perde paciente', opcoes: ['Resposta', 'Agendamento', 'Faltas', 'Orçamento parado', 'Não sei'] },
    ],
    lgpd: 'Autorizo a Rise Up a usar meus dados para contato sobre o diagnóstico, conforme a LGPD.',
    enviar: 'Quero meu diagnóstico',
    voltar: 'Voltar',
    // O formulário ainda não envia dados: a confirmação leva a pessoa a chamar no WhatsApp para agendar
    confirmacaoTitulo: 'Pronto. Falta só agendar a reunião.',
    confirmacaoTexto: 'O próximo passo é chamar a gente no WhatsApp para marcar a reunião de coleta.',
    confirmacaoBotao: {
      texto: 'Chamar no WhatsApp',
      // Leitores de tela: avisa que o link abre em outra aba
      rotuloAcessivel: 'Chamar no WhatsApp (abre em nova aba)',
      href:
        'https://wa.me/5577981124410?text=' +
        encodeURIComponent('Olá, acabei de pedir o diagnóstico da minha clínica pelo site e quero agendar a reunião de coleta.'),
    },
    verDeNovo: 'Ver o formulário de novo',
  },
  },

  // 8. Fechamento com a frase central
  fechamento: {
    titulo: { antes: 'Previsibilidade não é sorte. ', destaque: 'É sistema.' } as TituloDestaque,
    texto: 'Uma reunião é o suficiente pra você enxergar onde o paciente está escapando.',
    botao: { texto: 'Quero meu diagnóstico', href: irParaFormulario },
    // Único direcionamento para o site oficial nesta página (discreto, abaixo do botão)
    linkDiscreto: { pergunta: 'Quer conhecer a Rise Up antes?', texto: 'Visite o site oficial', href: '/' },
  },

  rodape: [{ texto: 'Página inicial', href: '/' }],
};
