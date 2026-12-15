// =====================================================================
// TODOS OS TEXTOS DA LANDING PAGE
// Para alterar a copy, edite apenas este arquivo. Os componentes em
// src/components/ só cuidam do layout.
//
// Página principal (StoryBrand): hero → problema → guia → plano → sucesso x
// fracasso → fechamento (leva para /diagnostico) → FAQ.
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
    'Ajudamos clínicas independentes de implante a parar de perder paciente entre o contato e a cadeira. Peça seu diagnóstico gratuito.',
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
  // O "\n" marca onde o título quebra a linha no computador (no celular ele quebra sozinho)
  titulo: fraseCentral as TituloDestaque,
  subtitulo:
    'Sua clínica já recebe contatos, mas o paciente se perde entre o contato e a cadeira. Assumimos esse caminho com você, do primeiro WhatsApp à avaliação confirmada.',
  botaoPrincipal: { texto: 'Quero meu diagnóstico', href: links.diagnostico },
  notaBotao: 'Gratuito e sem compromisso.',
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
  clientesTitulo: 'Clínicas que já trabalham com a gente',
  // A faixa nunca some. Os logos (até 10) vêm sozinhos da pasta src/assets/clientes/, em ordem
  // alfabética (SVG ou PNG). O texto alternativo vem do nome do arquivo, sem o número inicial:
  // "01-clinica-sorriso.svg" → "Clinica Sorriso". Com menos de 6 logos, os marcadores abaixo completam.
  clientes: [
    '[LOGO CLIENTE 1]',
    '[LOGO CLIENTE 2]',
    '[LOGO CLIENTE 3]',
    '[LOGO CLIENTE 4]',
    '[LOGO CLIENTE 5]',
    '[LOGO CLIENTE 6]',
  ],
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
      texto: 'Mostramos onde sua clínica perde paciente, do primeiro contato ao orçamento, e o que corrigir primeiro.',
    },
    {
      nome: 'Assumimos o comercial',
      texto: 'A gente assume o atendimento, a qualificação, o agendamento e o follow-up. Sua equipe cuida de quem sentou na cadeira.',
    },
    {
      nome: 'Previsibilidade',
      texto: 'Revisamos os números com você toda semana e ajustamos o que ainda vaza.',
    },
  ],
  // Rise Connect como parte do sistema (faixa escura abaixo dos passos)
  crm: {
    etiqueta: 'Rise Connect',
    texto: 'Quem responde, qualifica, agenda, confirma e faz o follow-up é a Rise Up, com tudo registrado no CRM. Seguimos as regras da sua clínica, o Código de Ética Odontológica do CFO e a LGPD.',
  },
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
      a: 'Não garantimos número de pacientes, avaliações ou faturamento. Garantimos a operação: atendimento dentro das regras combinadas, follow-up executado nos orçamentos parados, CRM organizado e resumo semanal para você.',
    },
    {
      q: 'Para quem é?',
      a: 'Clínicas independentes, de porte médio ou grande, com implante como tratamento principal, equipe de atendimento e um dono que quer vender mais implantes. Atender convênio não impede: o sistema converte em implantes particulares os contatos que já chegam. Só não atendemos franquias.',
    },
    {
      q: 'Vocês fazem anúncios?',
      a: 'Não. Sua clínica já recebe contatos. Nosso trabalho é parar de perder os que já chegam.',
    },
    {
      q: 'Vou ter que trocar minha equipe?',
      a: 'Não. A Rise Up assume o comercial digital, do primeiro contato até a cadeira. Sua equipe continua com você e foca no presencial, na avaliação e no fechamento.',
    },
    {
      q: 'Em quanto tempo a clínica fica mais previsível?',
      a: 'Depende do ponto de partida da clínica. Os números são revisados com você toda semana, então você acompanha a evolução desde o início.',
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
      'Descubra onde sua clínica de implante perde paciente entre o contato e a cadeira. Em uma reunião, mapeamos o seu funil. Gratuito e sem compromisso.',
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
    subtitulo: 'Em uma reunião, mapeamos seu funil do contato ao orçamento e identificamos os pontos de vazamento.',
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
      destaque: 'Você sai da reunião sabendo onde perde e o que corrigir primeiro.',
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
      { nome: 'Mapa com a proposta', texto: 'Apresentamos o mapa de vazamentos e a proposta para assumirmos o comercial da sua clínica.' },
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
    texto: 'Preencha em 2 etapas. Ao concluir, você recebe os próximos passos para agendar a reunião.',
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
