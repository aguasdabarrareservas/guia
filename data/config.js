/* ==========================================================================
   CONFIGURAÇÕES: telefones, links, endereços e fotos
   --------------------------------------------------------------------------
   Como editar:
   - Mude somente o que está ENTRE ASPAS. Mantenha as aspas e as vírgulas.
   - Campo vazio ("") = o botão não aparece no aplicativo.
   - Textos do aplicativo ficam em pt.js (português) e es.js (espanhol).
   - Itens marcados com CONFIRMAR estão na lista de pendências do guia.
   ========================================================================== */
window.CONFIG = {

  // ----- Contatos dos anfitriões -----
  whatsapp: "5582991158615",               // só números, com 55 + DDD
  whatsappExibido: "(82) 99115-8615",
  telefoneSecundario: "(82) 99331-5188",
  email: "aguasdabarra.reservas@gmail.com",
  instagram: "https://www.instagram.com/aguasdabarra",
  instagramExibido: "@aguasdabarra",

  // ----- Wi-Fi: só o nome das redes. A senha fica apenas dentro dos quartos. -----
  redesWifi: ["aguasdabarra 2.4", "aguasdabarra_2"],

  // ----- Endereço da hospedagem -----
  endereco: "Rua Sucupira, s/n, Barra Grande - Maragogi/AL",
  // Mesmo ponto do link do manual. CONFIRMAR: no Google o nome ainda aparece com "Kitnet".
  mapsHospedagem: "https://www.google.com/maps/place/%C3%81guas+da+Barra+-+Kitnet+-+R.+Sucupira+-+Barra+Grande,+Maragogi+-+AL,+57955-000/@-8.9808296,-35.1933781,15z/data=!4m6!3m5!1s0x70061927535815b:0x86c8f40c9208e7ab!8m2!3d-8.9808296!4d-35.1933781!16s%2Fg%2F11y1y_gcfv",

  // ----- Tábua de marés -----
  // Os horários ficam em mares.js. Este é o link da tábua oficial.
  tabuaDeMares: "https://www.marinha.mil.br/chm/tabuas-de-mare-2027",
  // Altura máxima da maré (0.1, 0.2, 0.3...) e horário para cada passeio. Ajuste pela experiência
  // de vocês. Se mudar aqui, revise também "lerFaixas" em pt.js e es.js.
  criteriosMare: {
    piscinas: { otima: 0.3, boa: 0.5, limite: 0.6, das: "06:00", ate: "15:00" },
    moises:   { otima: 0.2, limite: 0.4, das: "06:00", ate: "16:00" }
  },

  // ----- Contatos para passeios (WhatsApp só com números, 55 + DDD) -----
  // O que cada um faz está em pt.js e es.js, na parte "contatosPasseios".
  contatosPasseios: {
    flavio:   { nome: "Flávio Rodrigo", whatsapp: "5582991286123", exibido: "(82) 99128-6123", instagram: "" },
    rerysson: { nome: "Rerysson", whatsapp: "5582991406395", exibido: "(82) 99140-6395", instagram: "https://instagram.com/passeio_de_buggy_maragogi" },
    izaquiel: { nome: "Izaquiel", whatsapp: "5582982184834", exibido: "(82) 98218-4834", instagram: "https://instagram.com/emmaragogi" },
    fabio:    { nome: "Fábio", whatsapp: "5582994006029", exibido: "(82) 99400-6029", instagram: "" }
  },

  // ----- Delivery -----
  ifood: "https://www.ifood.com.br",
  // O tipo de cada um está em pt.js e es.js, na parte "delivery". Telefone vazio = não aparece.
  // Com whatsapp preenchido (só números, 55 + DDD), aparece o botão de mensagem. Vazio = botão de ligar.
  delivery: {
    novaOpcao: { nome: "Pizzaria Nova Opção", telefone: "(82) 98143-5887", whatsapp: "5582981435887", instagram: "https://instagram.com/pizzaria_nova_opc" },
    johnnySmash: { nome: "Johnny Smash Burger", telefone: "(82) 98200-2030", whatsapp: "5582982002030", instagram: "https://www.instagram.com/johnnysmashburger" },
    barao:     { nome: "Barão Burguer", telefone: "(82) 99369-3278", whatsapp: "5582993693278", instagram: "https://instagram.com/baraoburgueer_" },
    beerHouse: { nome: "Beer House", telefone: "(82) 98192-8434", whatsapp: "5582981928434", instagram: "https://instagram.com/beerhousemaragogi" },
    thiago:    { nome: "Thiago Sushi", telefone: "(81) 98593-0843", whatsapp: "5581985930843", instagram: "https://www.instagram.com/sushiduthiagogarden" },
    oliver:    { nome: "Oliver Sushi", telefone: "(82) 99106-7544", whatsapp: "5582991067544", instagram: "https://instagram.com/oliver_sushi_maragogi" },
    bigDog:    { nome: "Big Dog Madrugada", telefone: "(82) 98160-5355", whatsapp: "5582981605355", instagram: "https://instagram.com/bigdogmadrugada" },
    amaral:    { nome: "Mercadinho do Amaral", telefone: "(81) 98735-1228", whatsapp: "5581987351228", instagram: "" },
    farmacia:  { nome: "Farmácia Santa Sophia", telefone: "(82) 99179-9042", whatsapp: "5582991799042", instagram: "" }
  },

  // ----- Entrada da TV em cada quarto (vazio = o guia não informa o número) -----
  tvEntrada: {
    "Brisa": "HDMI 3",
    "Maré":  "HDMI 1",
    "Onda":  "HDMI 1",
    "Areia": "HDMI 1",
    "Praia": "HDMI 3"
  },

  // ----- Favoritos dos anfitriões (ganham um selo e aparecem primeiro) -----
  favoritos: ["manoa", "bolachas", "russo", "avenida"],

  // ----- Avaliações -----
  // O manual só traz link de avaliação do Google. Nos outros dois, o hóspede avalia
  // no app em que reservou. Se tiver um link próprio, cole entre as aspas.
  avaliacoes: {
    airbnb: "",                            // CONFIRMAR
    booking: "",                           // CONFIRMAR
    google: "https://g.page/r/CavnCJIM9MiGEBM/review"
  },

  // ----- Reservar de novo (tela "Volte sempre") -----
  reservas: {
    airbnb: "https://www.airbnb.com.br/rooms/948462447896839837",
    booking: "https://www.booking.com/Share-2wZL1j",
    vrbo: "https://www.vrbo.com/pt-br/imovel/p9910641"
  },

  // ----- Emergências -----
  emergencias: { samu: "192", policia: "190", bombeiros: "193" },
  upa: {
    nome: "UPA 24h Maragogi",
    endereco: "AL-101, km 126, nº 600, Centro",
    telefone: "(82) 93296-1526",
    maps: "https://www.google.com/maps/search/?api=1&query=UPA%2024h%20Maragogi&query_place_id=ChIJj3FrUVv1AAcRh0oaHALqWL8"
  },

  // ----- Quartos em uso (os nomes usados nos QR Codes) -----
  // Coral, Lua e Sol já têm texto em pt.js e es.js: para ativar, basta incluir o nome aqui.
  quartos: ["Brisa", "Maré", "Onda", "Areia", "Praia"],

  // Foto de cada quarto (arquivo em assets/images). Vazio = o quarto aparece só com o texto.
  fotosQuartos: {
    "Brisa": "quarto-brisa.webp",
    "Maré":  "quarto-mare.webp",
    "Onda":  "quarto-onda-areia.webp",
    "Areia": "quarto-onda-areia.webp",
    "Praia": "quarto.webp"
  },

  // ----- Fotos gerais (arquivos da pasta assets/images) -----
  fotos: {
    capa: "hero-maragogi.webp",
    explorar: "praia.webp",
    explorarTopo: "vista-maragogi.webp",
    casa: "area-externa.webp",
    cozinha: "cozinha.webp",
    boasVindas: "mesa.webp",
    anfitrioes: "anfitrioes.webp"
  },

  /* ----- Locais -----
     foto:      arquivo em assets/images ("" = mostra um ícone no lugar)
     endereco:  aparece no cartão
     telefone:  aparece com botão de ligar
     instagram: link completo
     maps:      link do Google Maps. Vazio = o app pesquisa pelo nome + endereço.
     O texto e o horário de cada local ficam em pt.js e es.js. */
  locais: {
    // Lugares para visitar
    centro:     { foto: "", maps: "https://www.google.com/maps/search/?api=1&query=Centro%2C%20Maragogi%20-%20AL" },
    mosteiro:   { foto: "", maps: "https://www.google.com/maps/search/?api=1&query=Mosteiro%20de%20S%C3%A3o%20Bento%2C%20Maragogi%20-%20AL" },
    barraGrande:{ maps: "https://www.google.com/maps/search/?api=1&query=Praia%20de%20Barra%20Grande%2C%20Maragogi%20-%20AL" },
    antunes:    { maps: "https://www.google.com/maps/search/?api=1&query=Praia%20de%20Antunes%2C%20Maragogi%20-%20AL" },
    xareu:      { maps: "https://www.google.com/maps/search/?api=1&query=Praia%20de%20Xar%C3%A9u%2C%20Maragogi%20-%20AL" },
    pontaDeMangue: { maps: "https://www.google.com/maps/search/?api=1&query=Praia%20Ponta%20de%20Mangue%2C%20Maragogi%20-%20AL" },

    // Passeios
    piscinas:   { foto: "piscinas-naturais.webp", mare: true, semMapa: true },
    buggy:      { foto: "", semMapa: true },
    moises:     { foto: "caminho-de-moises.webp", mare: true, maps: "https://www.google.com/maps/search/?api=1&query=Caminho%20de%20Mois%C3%A9s%2C%20Maragogi%20-%20AL" },
    mirante:    { foto: "vista-maragogi.webp", maps: "https://www.google.com/maps/search/?api=1&query=Mirante%20Alto%20do%20Cruzeiro%2C%20Maragogi%20-%20AL" },

    // Perto de você
    amaral:     { foto: "mercadinho-do-amaral.webp", maps: "https://www.google.com/maps/search/?api=1&query=Mercadinho%20do%20Amaral%20Maragogi&query_place_id=ChIJUQeXKThgAAcRGC4MGTWkpGA" },
    // A filial de Barra Grande não aparece no Google (lá só consta a do Centro).
    // Por isso o botão leva ao Mercadinho do Amaral, que fica perto dela.
    mundoPao:   { foto: "mundo-pao-cafe.webp", mapsReferencia: true, maps: "https://www.google.com/maps/search/?api=1&query=Mercadinho%20do%20Amaral%20Maragogi&query_place_id=ChIJUQeXKThgAAcRGC4MGTWkpGA" },
    farmacia:   { foto: "", icone: "farmacia", maps: "https://www.google.com/maps/search/?api=1&query=Farm%C3%A1cia%20Santa%20Sophia%20Maragogi&query_place_id=ChIJF2_FgelhAAcRFEjrJdGfos0" },
    siqueira:   { foto: "siqueira-bebidas.webp", maps: "https://www.google.com/maps/search/?api=1&query=Siqueira%20Bebidas%20Maragogi&query_place_id=ChIJCUzKGA1hAAcRxHpG-R07GKA" },

    // Onde comer
    manoa: {
      foto: "manoa.webp",
      endereco: "R. da Praia - Costa do Sol, Maragogi - AL, 57955-000",
      telefone: "(82) 98752-8426",
      instagram: "https://instagram.com/manoabeachclub",
      maps: "https://www.google.com/maps/search/?api=1&query=Restaurante%20Manoa%20Beach%20Club%20Maragogi&query_place_id=ChIJWwmrrRNhAAcRpIFc9nm_mvY"
    },
    casaDaPraia: {
      foto: "casa-da-praia.webp",
      endereco: "R. da Praia, 344 - Barra Grande, Maragogi - AL, 57958-000",
      telefone: "(82) 98158-5135",
      instagram: "https://instagram.com/casadapraiamaragogi",
      maps: "https://www.google.com/maps/search/?api=1&query=Casa%20da%20Praia%20Lounge%20Maragogi&query_place_id=ChIJi38wGONhAAcRFISxt-ZCn8Y"
    },
    johnny: {
      foto: "johnny-rockets.webp",
      endereco: "AL-101, 55 - Loja 12 - Barra Grande, Maragogi - AL, 57955-000",
      telefone: "", instagram: "",
      maps: "https://www.google.com/maps/search/?api=1&query=Johnny%20Rockets%20Maragogi&query_place_id=ChIJIclDkrv1AAcRbHSCnzWWHfQ"
    },
    bolachas: {
      foto: "fabrica-de-bolachas.webp",
      endereco: "AL-101, km 126 - 900 - Centro, Maragogi - AL, 57955-000",
      telefone: "", instagram: "", maps: ""
    },

    // Onde beber
    russo: {
      foto: "russo-gastrobar.webp",
      endereco: "Av. Sen. Rui Palmeira, 467 - Orla, Maragogi - AL, 57955-000",
      telefone: "", instagram: "", maps: ""
    },
    alagoana: {
      foto: "alagoana.webp",
      endereco: "Av. Sen. Rui Palmeira - Maragogi, AL, 57955-000",
      telefone: "", instagram: "",
      maps: "https://www.google.com/maps/search/?api=1&query=Alagoana%20Botequim%20Maragogi&query_place_id=ChIJj0ILbAD1AAcRKMdj2_Qt2GE"
    },
    avenida: {
      foto: "avenida-cafe.webp",
      endereco: "Av. Sen. Rui Palmeira - Maragogi, AL, 57955-000",
      telefone: "", instagram: "",
      maps: "https://www.google.com/maps/search/?api=1&query=Avenida%20Bistr%C3%B4%20e%20Caf%C3%A9%20Maragogi&query_place_id=ChIJ76DWqTL1AAcRZbZxTnqsTNg"
    }
  }
};
