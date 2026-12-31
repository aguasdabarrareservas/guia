/* ==========================================================================
   TEXTOS EM PORTUGUÊS
   Mude somente o que está ENTRE ASPAS. Mantenha as aspas e as vírgulas.
   Dentro de um texto, use aspas curvas “assim” em vez de aspas retas.
   Ao mudar algo aqui, faça a mesma mudança em es.js.
   Palavras entre chaves, como {quarto}, são preenchidas pelo aplicativo.
   ========================================================================== */
window.CONTEUDO = window.CONTEUDO || {};
window.CONTEUDO.pt = {

  // ---------- Botões e palavras da interface ----------
  ui: {
    titulo: "Águas da Barra · Guia do hóspede",
    idioma: "Idioma",
    voltar: "Voltar",
    pular: "Ir para o conteúdo",
    menu: "Menu principal",
    copiar: "Copiar",
    copiado: "Copiado",
    copiaManual: "Não foi possível copiar. Toque e segure o texto para copiar.",
    verMapa: "Ver no mapa",
    verReferencia: "Ver ponto de referência no mapa",
    ligar: "Ligar",
    instagram: "Instagram",
    endereco: "Endereço",
    telefone: "Telefone",
    horario: "Horário",
    aPe: "{min} min a pé",
    abreFora: "abre em outra janela",
    semTraducao: "Não encontramos esta tela. Use o menu para continuar.",
    erroArquivo: "Há um erro de digitação em um arquivo da pasta data. Confira aspas e vírgulas da última alteração."
  },

  nav: { inicio: "Início", hospedagem: "Hospedagem", explorar: "Explorar", comer: "Comer", ajuda: "Ajuda" },

  // ---------- Tela inicial ----------
  inicio: {
    titulo: "Bem-vindo(a) à Águas da Barra!",
    sub: "Que sua estadia seja leve e especial.",
    saudacao: { manha: "Bom dia", tarde: "Boa tarde", noite: "Boa noite" },
    noQuarto: "Você está no quarto",
    semQuarto: "Em qual quarto você está?",
    trocar: "Trocar",
    escolher: "Escolher",
    atalhos: {
      hospedagem: "Minha hospedagem",
      chegada: "Check-in e check-out",
      chegadaIn: "Entrada após as",
      chegadaOut: "Saída até às",
      wifi: "Wi-Fi",
      wifiSub: "Redes disponíveis",
      casa: "Guia da casa",
      explorar: "Explore Maragogi",
      explorarSub: "Praias, passeios e transporte",
      comer: "Onde comer e delivery",
      perto: "Perto de você",
      ajuda: "Preciso de ajuda",
      ajudaSub: "Anfitriões e emergências",
      avaliacoes: "Avaliações",
      faq: "Perguntas frequentes",
      volte: "Volte sempre"
    },
    instalarTitulo: "Deixar o guia na tela do celular",
    instalarBotao: "Adicionar à tela inicial",
    instalarIphone: "No iPhone, abra este guia no Safari, toque em Compartilhar e depois em “Adicionar à Tela de Início”.",
    instalarAndroid: "No Android, abra o menu do navegador e toque em “Adicionar à tela inicial” ou “Instalar app”.",
    instalarOffline: "Depois da primeira visita, os textos do guia também abrem sem internet. Mapas, WhatsApp e links externos precisam de conexão."
  },

  // ---------- Minha hospedagem ----------
  hospedagem: {
    titulo: "Minha hospedagem",
    seuQuarto: "Seu quarto",
    itens: {
      chegada: ["Check-in e check-out", "Horários, chave e checklist de saída"],
      wifi: ["Wi-Fi", "Redes disponíveis"],
      casa: ["Guia da casa", "Estacionamento, ar-condicionado, lavanderia e lixo"],
      cozinha: ["Cozinha", "O que tem e o que fica por sua conta"],
      regras: ["Regras da casa", "Para uma estadia tranquila para todos"],
      saber: ["Coisas para saber", "Voltagem, TV, água e limpeza"],
      localizacao: ["Como chegar", "Mapa e ponto de referência"],
      quartos: ["Nossos quartos", "Conheça cada nome"],
      anfitrioes: ["Simone e Zezinho", "Conheça seus anfitriões"],
      faq: ["Perguntas frequentes", "Respostas rápidas"]
    }
  },

  // ---------- Check-in ----------
  checkin: {
    aba: "Check-in",
    titulo: "Check-in",
    hora: "15h",
    horaTexto: "Check-in após as 15h",
    intro: "Para sua comodidade, o check-in na Águas da Barra é realizado de forma autônoma (self check-in), garantindo praticidade e flexibilidade no horário de chegada.",
    cofre: "Ao lado do portão pequeno há um cofre com senha, onde a chave estará disponível para você acessar o espaço com tranquilidade.",
    como: "Como funciona",
    passos: [
      "Ao chegar, localize o cofre ao lado do portão pequeno.",
      "Digite a senha enviada previamente.",
      "Retire a chave e feche o cofre corretamente.",
      "Utilize a chave para abrir a porta, portão e garagem e aproveitar sua estadia."
    ],
    chave: "Após o acesso, pedimos que mantenha a chave com você durante toda a hospedagem.",
    senha: "Por segurança, a senha do cofre não aparece aqui. Ela é enviada pelos anfitriões antes da sua chegada.",
    duvida: "Em caso de qualquer dificuldade ou dúvida, nossos anfitriões estarão disponíveis para ajudar.",
    botao: "Problema com o cofre"
  },

  // ---------- Check-out ----------
  checkout: {
    aba: "Check-out",
    titulo: "Check-out",
    hora: "12h",
    horaTexto: "Check-out até às 12h (meio-dia)",
    intro: "Para que tudo aconteça de forma tranquila, pedimos que, ao se preparar para sair, siga estes passos.",
    progresso: "{feitas} de {total} tarefas",
    itens: [
      "Recolher todos os seus pertences",
      "Deixar a louça lavada",
      "Levar o lixo ao cesto externo, ao lado do portão da garagem",
      "Desligar luzes, TV e ar-condicionado",
      "Trancar a porta ao sair do quarto",
      "Devolver a chave ao cofre, ao lado do portão pequeno",
      "Fechar o cofre corretamente"
    ],
    portao: "O portão pode permanecer destrancado.",
    pronto: "Tudo pronto!",
    prontoTexto: "Com esses cuidados, o check-out estará concluído.",
    recomecar: "Recomeçar checklist",
    duvida: "Em caso de qualquer dúvida ou necessidade, estamos à disposição.",
    avaliar: "Avaliar a estadia"
  },

  // ---------- Wi-Fi ----------
  wifi: {
    titulo: "Wi-Fi",
    intro: "Conexão de internet de 500 Mbps disponível em todos os quartos.",
    rede: "Rede",
    senha: "A senha está disponível dentro do seu quarto.",
    ajuda: "Não encontrou a senha? Fale com os anfitriões."
  },

  // ---------- Guia da casa ----------
  casa: {
    titulo: "Guia da casa",
    itens: [
      { icone: "carro", nome: "Estacionamento", texto: "Disponibilizamos estacionamento no local, em área murada, oferecendo mais segurança e tranquilidade durante sua estadia." },
      { icone: "ar", nome: "Ar-condicionado", texto: "O quarto conta com ar-condicionado para seu conforto. Pedimos apenas a gentileza de desligá-lo ao sair, ajudando no uso consciente de energia." },
      { icone: "lavanderia", nome: "Lavanderia", texto: "Temos um espaço de lavanderia com pia e pequeno varal para uso dos hóspedes. Não dispomos de lavadora de roupas." },
      { icone: "lixo", nome: "Lixo", texto: "O lixo pode ser recolhido diariamente. Pedimos que seja colocado no cesto branco do lado de fora da propriedade, ao lado do portão da garagem." }
    ],
    mais: "Veja também"
  },

  // ---------- Cozinha ----------
  cozinha: {
    titulo: "Cozinha",
    intro: "Todos os quartos contam com cozinha completa, pensada para oferecer praticidade e autonomia durante a sua estadia, permitindo o preparo de refeições simples com conforto.",
    equipTitulo: "Equipamentos",
    equipamentos: ["Fogão de duas bocas", "Cafeteira elétrica", "Liquidificador", "Sanduicheira", "Frigobar"],
    microTitulo: "Atenção ao micro-ondas",
    micro: "Não coloque objetos em cima do micro-ondas, pois ele precisa de ventilação para funcionar com segurança.",
    inicioTitulo: "Para começar a estadia",
    inicio: "Para facilitar o início da estadia, deixamos disponíveis pó de café, açúcar, sal e óleo. Caso seja necessário repor ou utilizar outros itens, a reposição fica por conta do hóspede.",
    capacidade: "De acordo com a categoria do quarto, a acomodação pode receber até quatro pessoas.",
    fecho: "Bom apetite!"
  },

  // ---------- Regras ----------
  regras: {
    titulo: "Regras da casa",
    intro: "Para garantir uma estadia tranquila e agradável para todos, pedimos a gentileza de observar as regras abaixo.",
    itens: [
      { icone: "pessoas", texto: "A hospedagem é permitida somente para hóspedes previamente registrados." },
      { icone: "festa", texto: "Não é permitido realizar festas ou eventos na propriedade." },
      { icone: "silencio", texto: "Pedimos que seja mantido silêncio após as 22h, respeitando os demais hóspedes e a vizinhança." },
      { icone: "desligar", texto: "Ao sair do quarto, lembre-se de desligar luzes, TV e ar-condicionado, além de trancar a porta." },
      { icone: "fumar", texto: "Não é permitido fumar no interior do quarto." },
      { icone: "cuidar", texto: "Cuide do espaço e dos itens disponibilizados como se fossem seus." },
      { icone: "mensagem", texto: "Em caso de qualquer ocorrência, dúvida ou necessidade, entre em contato com os anfitriões." }
    ],
    fecho: "Essas orientações ajudam a manter um ambiente acolhedor, seguro e confortável para todos.",
    superhost: "Como Superhost, nosso objetivo é tornar sua estadia o mais confortável possível!"
  },

  // ---------- Coisas para saber ----------
  saber: {
    titulo: "Coisas para saber",
    itens: [
      { icone: "tomada", nome: "Tomadas 220V", texto: "Todas as tomadas do quarto são 220 volts. Verifique a voltagem dos seus aparelhos antes de conectá-los." },
      { icone: "tv", nome: "Como usar a TV", tv: true, passos: [
        "Ligue a TV com o controle preto maior.",
        "Com o mesmo controle, selecione a entrada da TV.",
        "Escolha o canal com o controle preto menor."
      ], entrada: "No quarto {quarto}, a entrada é {entrada}.", entradaSem: "Entrada de cada quarto", extra: "Para streaming, use só o controle maior. O controle branco é do ar-condicionado." },
      { icone: "agua", nome: "Água", texto: "A água da torneira aqui é potável. No entanto, também disponibilizamos água engarrafada no frigobar para seu conforto na chegada." },
      { icone: "vassoura", nome: "Vassoura, rodo e pá", texto: "Na área da lavanderia, você encontrará vassoura, rodo e pá disponíveis para uso, caso precise durante a estadia." }
    ]
  },

  // ---------- Quartos ----------
  quartos: {
    titulo: "Nossos quartos",
    intro: "Os nomes dos quartos representam sensações e não indicam decoração temática específica.",
    nota: "Você está hospedado(a) no quarto informado na sua chave. Todos os quartos seguem o mesmo padrão de conforto e comodidade.",
    marcar: "Este é o meu quarto",
    atual: "Seu quarto",
    foto: "Foto do quarto {quarto}",
    textos: {
      "Brisa": "O quarto Brisa é um espaço pensado para trazer leveza, descanso e aquela sensação de tranquilidade que acompanha os dias perto do mar.",
      "Maré": "O quarto Maré é inspirado no ritmo calmo e constante do mar, ideal para desacelerar e aproveitar cada momento da estadia.",
      "Onda": "O quarto Onda é inspirado no movimento suave do mar, ideal para quem busca leveza, conforto e renovação durante a estadia.",
      "Areia": "Nosso quarto Areia é um convite ao descanso, à simplicidade e à sensação de estar em um refúgio próximo ao mar.",
      "Coral": "O quarto Coral representa a beleza simples e acolhedora do litoral, oferecendo conforto e praticidade para sua experiência em Maragogi.",
      "Lua": "O quarto Lua foi pensado para transmitir calma e aconchego, perfeito para noites tranquilas e momentos de descanso após um dia de passeio.",
      "Sol": "O quarto Sol é um espaço que simboliza energia, bem-estar e a alegria de viver dias leves em Maragogi.",
      "Praia": "O quarto Praia é um espaço inspirado na tranquilidade dos dias à beira-mar, pensado para oferecer conforto, leveza e uma estadia tranquila."
    }
  },

  // ---------- Anfitriões ----------
  anfitrioes: {
    titulo: "Olá, somos Simone e Zezinho!",
    fotoAlt: "Zezinho e Simone, anfitriões da Águas da Barra",
    textos: [
      "Somos os anfitriões da Águas da Barra e colocamos carinho e dedicação em cada detalhe para que você se sinta verdadeiramente em casa. Com um olhar atento ao conforto, à limpeza e à tranquilidade do espaço, nós cuidamos pessoalmente para que cada estadia seja leve, segura e acolhedora.",
      "Sempre disponíveis para orientar, ajudar e indicar boas opções na região, acreditamos que uma boa hospedagem vai além do lugar: está na atenção, no cuidado e na forma como cada hóspede é recebido.",
      "Seja para uma estadia curta ou mais longa, você será acolhido com simplicidade, respeito e aquele cuidado especial de quem gosta de receber bem."
    ],
    contatos: "Contatos",
    fecho: "Aproveite sua estadia!"
  },

  // ---------- Localização ----------
  localizacao: {
    titulo: "Como chegar",
    intro: "A Águas da Barra está localizada em uma região tranquila e de fácil acesso, próxima a comércios e pontos de apoio.",
    botao: "Abrir no Google Maps",
    carro: ["Chegando de carro", "Recomendamos utilizar o link do Google Maps disponível nesta página, que indicará o melhor trajeto diretamente até a entrada da propriedade."],
    taxi: ["Chegando de transporte público, táxi ou aplicativo", "Como ponto de referência, informe ao motorista o Depósito de Bebidas Siqueira, localizado na rodovia, na entrada da rua. A partir desse ponto, o acesso à hospedagem é simples e rápido."]
  },

  // ---------- Explore Maragogi ----------
  explorar: {
    titulo: "Explore Maragogi",
    abas: { lugares: "Lugares", passeios: "Passeios", transporte: "Transporte" },
    lugares: [
      { id: "centro", nome: "Centro de Maragogi", texto: "O centro da cidade é uma ótima opção para passear, conhecer lojinhas de artesanato, além de encontrar restaurantes, bares e comércio local. Ideal para caminhadas leves e para sentir o clima da cidade." },
      { id: "mosteiro", nome: "Mosteiro de São Bento", texto: "Para quem aprecia história e cultura, o Mosteiro de São Bento é um ponto histórico importante da região, com arquitetura marcante e um ambiente tranquilo para visitação." }
    ],
    praiasTitulo: "Praias dos arredores",
    praiasTexto: "A região conta com praias belíssimas e mais tranquilas, como Barra Grande, Antunes, Xaréu e Ponta de Mangue, ideais para quem busca contato com a natureza e paisagens paradisíacas.",
    praias: [
      { id: "barraGrande", nome: "Barra Grande" },
      { id: "antunes", nome: "Antunes" },
      { id: "xareu", nome: "Xaréu" },
      { id: "pontaDeMangue", nome: "Ponta de Mangue" }
    ],
    mareTitulo: "Consulte a maré antes de sair",
    mareTexto: "Piscinas naturais e Caminho de Moisés dependem da maré baixa.",
    mareBotao: "Ver a maré do dia",
    mareSelo: "Depende da maré baixa",
    passeios: [
      { id: "piscinas", nome: "Piscinas naturais", texto: "Um dos passeios mais procurados da região. As piscinas naturais se formam durante a maré baixa, revelando águas cristalinas e peixinhos. O passeio é realizado de lancha ou catamarã e depende da tábua de marés." },
      { id: "moises", nome: "Caminho de Moisés", texto: "Quando a maré está bem baixa, é possível caminhar pelo mar em um trajeto natural de areia, conhecido como Caminho de Moisés. Uma experiência diferente e muito procurada para fotos e contato com a natureza." },
      { id: "mirante", nome: "Mirante Alto do Cruzeiro", texto: "O mirante oferece uma vista privilegiada da cidade e do mar, sendo um ótimo local para apreciar a paisagem, especialmente ao pôr do sol. Fica no alto do Cruzeiro e o acesso é pago." },
      { id: "buggy", nome: "Passeio de buggy", texto: "Explore as belas praias e conheça a região de forma divertida, em um passeio de buggy pela orla." }
    ],
    contatosTitulo: "Contatos para passeios",
    contatosTexto: "Agende com antecedência, principalmente na alta temporada. São prestadores independentes: combine valores, horários e forma de pagamento direto com eles.",
    contatosPasseios: [
      { id: "flavio", texto: "Compra de passeios", msg: "passeios" },
      { id: "rerysson", texto: "Passeio de buggy", msg: "passeio de buggy" },
      { id: "izaquiel", texto: "Passeio de lancha e filmagens com drone", msg: "passeio de lancha" },
      { id: "fabio", texto: "Passeio de lancha", msg: "passeio de lancha" }
    ],
    contatosMsg: "Olá! Estou hospedado(a) na Águas da Barra e gostaria de informações sobre {passeio}.",
    transporteTitulo: "Como se locomover",
    transporte: [
      { icone: "van", nome: "Vans (transporte coletivo)", texto: "As vans são o meio de transporte mais comum por aqui. Funcionam, em média, das 5h às 18h, fazendo ligação com cidades próximas e praias. É uma opção prática e econômica para o dia a dia." },
      { icone: "moto", nome: "Mototáxi", texto: "Há ponto de mototáxi próximo ao Mercadinho do Amaral, uma alternativa rápida para deslocamentos curtos." },
      { icone: "taxi", nome: "Táxi", texto: "Indicamos o serviço de táxi principalmente para passeios turísticos, como Praia dos Carneiros e Porto de Galinhas, oferecendo mais conforto e praticidade para esse tipo de deslocamento." },
      { icone: "uber", nome: "Uber", texto: "O Uber está disponível na região, porém com menor oferta de veículos, podendo variar conforme o horário." }
    ]
  },

  // ---------- Maré ----------
  mare: {
    titulo: "Maré",
    escolher: "Escolha o dia",
    outraData: "Escolha a data da sua visita",
    hoje: "Hoje",
    baixa: "Maré baixa", alta: "Maré alta",
    resumoHome: "Maré baixa {dia}",
    resumoHoje: "hoje", resumoAmanha: "amanhã",
    semanaAnterior: "Semana anterior", proximaSemana: "Próxima semana", ate: "a",
    as: "às {hora}", mare: "maré",
    legendaAreia: "O número é a altura da maré: quanto menor, mais baixa e mais areia aparece.",
    legendaSinais: "Os sinais valem para as piscinas naturais:",
    arraste: "Arraste pelo gráfico para ver a maré em cada hora. As faixas escuras são a noite.",
    subindo: "subindo", descendo: "descendo",
    grafico: "Gráfico da altura da maré ao longo do dia",
    piscinas: "Piscinas naturais",
    moises: "Caminho de Moisés",
    niveis: {
      piscinas: {
        otima: ["Ótimo dia", "Maré {mare} às {hora}."],
        boa: ["Bom dia", "Maré {mare} às {hora}."],
        fraca: ["Dia fraco", "Maré {mare} às {hora}, não tão baixa. Confirme com quem faz o passeio."],
        nao: ["Não indicado", "A maré não baixa o suficiente no horário dos passeios."]
      },
      moises: {
        otima: ["Bom dia", "Maré {mare} às {hora}. Costuma aparecer. Chegue por volta das {chegar}, uma hora antes."],
        fraca: ["Pode ter água no caminho", "Maré {mare} às {hora}. Pergunte na praia antes de entrar."],
        nao: ["Não indicado", "A maré não baixa o suficiente durante o dia."]
      }
    },
    lerTitulo: "Como ler a maré",
    lerTexto: "O número é a altura do mar em metros, em relação a um nível de referência. Quanto menor o número, mais o mar recua.",
    lerExemplo: "Por exemplo, “0.1 às 10:29” quer dizer que às 10:29 o mar chega ao ponto mais baixo daquele período, com maré 0.1. Depois disso, ele volta a subir.",
    lerFaixas: [
      ["Até 0.2", "Muito baixa.", "Boa para o Caminho de Moisés e para as piscinas naturais."],
      ["0.3 a 0.5", "Baixa.", "Boa para as piscinas. O Caminho pode ter água ou não aparecer."],
      ["0.6", "Pouco baixa.", "Confirme com quem faz o passeio."],
      ["0.7 ou mais", "Alta para os passeios.", "Melhor escolher outro dia ou horário."]
    ],
    lerNota: "Pode aparecer número negativo, como -0.1: a maré está mais baixa ainda. O número não indica a profundidade da água.",
    melhores: "Próximos melhores dias",
    melhoresTexto: "Dias com a maré mais baixa no horário dos passeios.",
    todas: "Todas as marés do dia",
    segurancaTitulo: "Antes de entrar no mar",
    seguranca: [
      "Volte antes de a maré subir. Combine um horário e acompanhe o relógio.",
      "Vá acompanhado e fique perto de outras pessoas.",
      "Use sapatilha: o caminho tem cascalho e conchas.",
      "Siga a orientação de guias e guarda-vidas. Em emergência, ligue 193."
    ],
    fonte: "Previsão da Marinha do Brasil para o Porto de Maceió, a referência oficial mais próxima. Em Maragogi, os horários podem variar, e vento e chuva mudam a maré. As indicações de “bom dia” são uma orientação, não uma garantia.",
    fonteCurta: "Fonte: Marinha do Brasil, Centro de Hidrografia (CHM). Tábua de marés {ano}, Porto de Maceió.",
    oficial: "Ver a tábua oficial",
    comeca: "A tábua deste guia começa em {data}.",
    acabou: "A tábua deste guia ainda não tem esta data. Consulte a tábua oficial."
  },

  // ---------- Perto de você ----------
  perto: {
    titulo: "Perto de você",
    itens: [
      { id: "siqueira", tipo: "Depósito de bebidas", nome: "Siqueira Bebidas", minutos: 2, texto: "Fica na esquina, próximo à propriedade, oferecendo variedade de bebidas para sua conveniência." },
      { id: "amaral", tipo: "Mercadinho", nome: "Mercadinho do Amaral", minutos: 3, texto: "Localizado a duas ruas da hospedagem, é uma opção prática para compras rápidas do dia a dia, como alimentos, bebidas e itens essenciais." },
      { id: "mundoPao", tipo: "Padaria", nome: "Mundo Pão Café", minutos: 3, texto: "Também situada próxima ao Mercadinho do Amaral, ideal para comprar pães fresquinhos e itens para o café da manhã." },
      { id: "farmacia", tipo: "Farmácia", nome: "Farmácia Santa Sophia", minutos: 5, texto: "Localizada próxima ao Mercadinho do Amaral, facilitando o acesso a medicamentos e itens de cuidado pessoal." }
    ]
  },

  // ---------- Onde comer e beber ----------
  comer: {
    titulo: "Onde comer e beber",
    abas: { comer: "Comer", beber: "Beber", delivery: "Delivery" },
    favorito: "Favorito dos anfitriões",
    beberIntro: "Maragogi oferece ótimas opções para quem quer relaxar com um drink, curtir a noite ou fazer uma pausa para um bom café. Nesta lista, reunimos alguns lugares com ambientes agradáveis, ideais para diferentes momentos do dia.",
    ifoodTitulo: "Aqui tem iFood!",
    ifoodTexto: "O aplicativo funciona na região. Os restaurantes disponíveis mudam conforme o dia e o horário.",
    ifoodBotao: "Abrir o iFood",
    enderecoTitulo: "Endereço para a entrega",
    enderecoReferencia: "Referência: rua do Depósito de Bebidas Siqueira",
    enderecoQuarto: "quarto {quarto}",
    deliveryMsg: "Olá! Estou hospedado(a) na Águas da Barra, em Barra Grande, e gostaria de fazer um pedido.",
    deliveryTitulo: "Peça direto pelo WhatsApp",
    deliveryTexto: "Confirme o horário, a área e a taxa de entrega com cada um.",
    delivery: [
      { id: "novaOpcao", tipo: "Pizza" },
      { id: "johnnySmash", tipo: "Hambúrguer" },
      { id: "barao", tipo: "Hambúrguer" },
      { id: "beerHouse", tipo: "" },
      { id: "thiago", tipo: "Sushi" },
      { id: "oliver", tipo: "Sushi" },
      { id: "bigDog", tipo: "" },
      { id: "amaral", tipo: "Mercadinho" },
      { id: "farmacia", tipo: "Farmácia" }
    ],
    comer: [
      { id: "manoa", nome: "Manoa Beach Club", texto: "Receptivo à beira-mar, com boa estrutura, ambiente descontraído e opções de comidas e bebidas para aproveitar o dia com conforto.", horario: "" },
      { id: "casaDaPraia", nome: "Casa da Praia Lounge", texto: "Receptivo com clima acolhedor, cardápio variado e vista para o mar, ideal para refeições tranquilas à beira da praia.", horario: "" },
      { id: "johnny", nome: "Johnny Rockets", texto: "Restaurante de estilo americano, conhecido por hambúrgueres, batatas fritas e milk-shakes, em um ambiente descontraído e familiar.", horario: "11h30 às 23h" },
      { id: "bolachas", nome: "Fábrica de Bolachas Maragogi", texto: "Uma opção gostosa e acessível para o café da manhã, onde você também pode adquirir as famosas bolachas sete capas de Maragogi, um clássico da região.", horario: "6h às 20h" }
    ],
    beber: [
      { id: "russo", nome: "Russo Gastrobar", texto: "Bar com ambiente descontraído, oferecendo drinks variados e opções para jantar, ideal para curtir a noite com boa comida e bons drinks.", horario: "12h às 00h" },
      { id: "alagoana", nome: "Alagoana Botequim Maragogi", texto: "Botequim com clima regional, pratos típicos e petiscos, ideal para uma refeição descontraída acompanhada de boa música e bebidas.", horario: "11h às 23h" },
      { id: "avenida", nome: "Avenida Café e Bistrô", texto: "Local moderno e aconchegante na Orla Marítima, conhecido por seus cafés especiais, tapiocas, crepiocas, sobremesas e jantar regional.", horario: "16h às 23h" }
    ]
  },

  // ---------- Ajuda e emergências ----------
  ajuda: {
    titulo: "Preciso de ajuda",
    emergencias: "Emergências",
    samu: "SAMU", policia: "Polícia", bombeiros: "Bombeiros",
    ligarPara: "Ligar para",
    faleTitulo: "Fale com a gente",
    fale: "Estamos à disposição durante toda a sua estadia.",
    falar: "Falar com os anfitriões",
    assuntosTitulo: "O que aconteceu?",
    abreWhats: "Cada botão abre o WhatsApp com a mensagem pronta. É só enviar.",
    chave: ["Perdi a chave", "Chame a gente no WhatsApp que ajudamos você."],
    cofre: ["Problema com o cofre", "Não force o cofre. Chame a gente no WhatsApp."],
    luz: ["Falta de água ou energia", "Verificamos se é só no apartamento ou em toda a rua e informamos você."],
    acomodacao: ["Preciso de ajuda com a acomodação", "Algo não está perfeito? Conte para a gente durante a estadia. Queremos resolver na hora!"],
    upaTitulo: "Atendimento médico 24h",
    upaNota: "Em uma emergência, ligue primeiro para o SAMU: 192.",
    // Mensagens que já vão escritas no WhatsApp
    msg: {
      abertura: "Olá, Simone e Zezinho!",
      quarto: "Estou no quarto {quarto}.",
      nome: "Aqui é {nome}.",
      geral: "Gostaria de falar com vocês.",
      chave: "Perdi a chave e preciso de ajuda.",
      cofre: "Estou com um problema no cofre da chave. Podem me ajudar?",
      luz: "Estamos sem água ou energia. Podem verificar, por favor?",
      acomodacao: "Preciso de ajuda com a acomodação."
    }
  },

  // ---------- Perguntas frequentes ----------
  faq: {
    titulo: "Perguntas frequentes",
    itens: [
      { p: "Posso fazer um check-in antecipado?", r: "O check-in antecipado pode ser solicitado e está sujeito à disponibilidade. Consulte com antecedência." },
      { p: "Há Wi-Fi em todos os quartos?", r: "Sim. Os nomes das redes estão na página Wi-Fi deste guia, e a senha está dentro do seu quarto.", link: ["wifi", "Abrir a página Wi-Fi"] },
      { p: "Como funciona o descarte do lixo?", r: "O lixo deve ser colocado no cesto branco do lado de fora, ao lado do portão da garagem." },
      { p: "Há estacionamento disponível?", r: "Sim, disponibilizamos estacionamento no local, em área murada." },
      { p: "Como funciona o self check-in?", r: "O acesso é feito por self check-in, com chave disponível em cofre ao lado do portão pequeno. A senha é enviada antes da chegada.", link: ["checkin", "Ver o passo a passo"] },
      { p: "Tem delivery por aqui?", r: "Sim. O iFood funciona na região, e há restaurantes que entregam direto.", link: ["delivery", "Ver as opções de delivery"] },
      { p: "Como ligo a TV?", r: "São dois controles pretos: o maior liga a TV e escolhe a entrada, e o menor troca os canais.", link: ["saber", "Ver o passo a passo"] },
      { p: "Qual a voltagem das tomadas?", r: "Todas as tomadas são 220V." }
    ],
    outra: "Não achou sua resposta?"
  },

  // ---------- Avaliações ----------
  avaliacoes: {
    titulo: "Avaliações de hóspedes",
    depoimentos: [
      "Valeu muito a pena hospedar com Águas da Barra, anfitriões muito acolhedores, me senti em casa, sempre solícitos em responder a tudo que perguntava, com gentileza e presteza. Parabéns! Agradeço toda gentileza dispensada!",
      "A estadia foi ótima! A localização é excelente, dá para ir tranquilamente a pé à praia de Barra Grande e ao Caminho de Moisés. O local é bem limpo e tem tudo o que é necessário para uma boa estadia. A anfitriã é super atenciosa, nos atendeu muito bem e sempre respondia rapidamente quando precisávamos. O local tem garagem com portão, com árvores para fazer sombra."
    ],
    gostou: "Gostou da estadia?",
    onde: "Avalie com 5★ no app em que você reservou.",
    airbnb: "Reservei pelo Airbnb",
    booking: "Reservei pelo Booking",
    google: "Reservei direto com vocês",
    noApp: "Avalie dentro do app em que você reservou.",
    noGoogle: "Avalie no Google."
  },

  // ---------- Volte sempre ----------
  volte: {
    titulo: "Volte sempre!",
    itens: {
      instagram: ["Instagram", "Siga a gente para ver novidades, datas disponíveis e dicas de Maragogi."],
      airbnb: ["Airbnb", "Quer voltar? Reserve sua próxima estadia pelo Airbnb."],
      booking: ["Booking", "Prefere o Booking? Você também encontra a gente por lá."],
      vrbo: ["Vrbo", "Ideal para estadias mais longas ou viagens em grupo."],
      email: ["E-mail", "Fale com a gente para tirar dúvidas ou planejar sua próxima visita."]
    }
  }
};
