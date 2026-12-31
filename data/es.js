/* ==========================================================================
   TEXTOS EM ESPANHOL (mesma ordem do pt.js)
   Mude somente o que está ENTRE ASPAS. Mantenha as aspas e as vírgulas.
   Dentro de um texto, use aspas curvas “assim” em vez de aspas retas.
   ========================================================================== */
window.CONTEUDO = window.CONTEUDO || {};
window.CONTEUDO.es = {

  // ---------- Botões e palavras da interface ----------
  ui: {
    titulo: "Águas da Barra · Guía del huésped",
    idioma: "Idioma",
    voltar: "Volver",
    pular: "Ir al contenido",
    menu: "Menú principal",
    copiar: "Copiar",
    copiado: "Copiado",
    copiaManual: "No se pudo copiar. Mantén presionado el texto para copiarlo.",
    verMapa: "Ver en el mapa",
    verReferencia: "Ver punto de referencia en el mapa",
    ligar: "Llamar",
    instagram: "Instagram",
    endereco: "Dirección",
    telefone: "Teléfono",
    horario: "Horario",
    aPe: "{min} min a pie",
    abreFora: "se abre en otra ventana",
    semTraducao: "No encontramos esta pantalla. Usa el menú para continuar.",
    erroArquivo: "Hay un error en un archivo de la carpeta data. Revisa las comillas y las comas del último cambio."
  },

  nav: { inicio: "Inicio", hospedagem: "Estancia", explorar: "Explorar", comer: "Comer", ajuda: "Ayuda" },

  // ---------- Tela inicial ----------
  inicio: {
    titulo: "¡Bienvenido(a) a Águas da Barra!",
    sub: "Que tu estancia sea ligera y especial.",
    saudacao: { manha: "Buenos días", tarde: "Buenas tardes", noite: "Buenas noches" },
    noQuarto: "Estás en la habitación",
    semQuarto: "¿En qué habitación estás?",
    trocar: "Cambiar",
    escolher: "Elegir",
    atalhos: {
      hospedagem: "Mi estancia",
      chegada: "Llegada y salida",
      chegadaIn: "Entrada a partir de las",
      chegadaOut: "Salida hasta las",
      wifi: "Wi-Fi",
      wifiSub: "Redes disponibles",
      casa: "Guía de la casa",
      explorar: "Explora Maragogi",
      explorarSub: "Playas, paseos y transporte",
      comer: "Dónde comer y delivery",
      perto: "Cerca de ti",
      ajuda: "Necesito ayuda",
      ajudaSub: "Anfitriones y emergencias",
      avaliacoes: "Opiniones",
      faq: "Preguntas frecuentes",
      volte: "Vuelve pronto"
    },
    instalarTitulo: "Guardar la guía en la pantalla del celular",
    instalarBotao: "Agregar a la pantalla de inicio",
    instalarIphone: "En iPhone, abre esta guía en Safari, toca Compartir y luego “Agregar a Inicio”.",
    instalarAndroid: "En Android, abre el menú del navegador y toca “Agregar a la pantalla principal” o “Instalar app”.",
    instalarOffline: "Después de la primera visita, los textos de la guía también se abren sin internet. Los mapas, WhatsApp y los enlaces externos necesitan conexión."
  },

  // ---------- Minha hospedagem ----------
  hospedagem: {
    titulo: "Mi estancia",
    seuQuarto: "Tu habitación",
    itens: {
      chegada: ["Llegada y salida", "Horarios, llave y lista para la salida"],
      wifi: ["Wi-Fi", "Redes disponibles"],
      casa: ["Guía de la casa", "Estacionamiento, aire acondicionado, lavadero y basura"],
      cozinha: ["Cocina", "Qué hay y qué queda a tu cargo"],
      regras: ["Normas de la casa", "Para una estancia tranquila para todos"],
      saber: ["Bueno de saber", "Voltaje, TV, agua y limpieza"],
      localizacao: ["Cómo llegar", "Mapa y punto de referencia"],
      quartos: ["Nuestras habitaciones", "Conoce cada nombre"],
      anfitrioes: ["Simone y Zezinho", "Conoce a tus anfitriones"],
      faq: ["Preguntas frecuentes", "Respuestas rápidas"]
    }
  },

  // ---------- Check-in ----------
  checkin: {
    aba: "Check-in",
    titulo: "Check-in",
    hora: "15:00",
    horaTexto: "Check-in a partir de las 15:00",
    intro: "Para tu comodidad, el check-in en Águas da Barra es autónomo (self check-in), lo que te da practicidad y flexibilidad en el horario de llegada.",
    cofre: "Junto al portón pequeño hay una caja de seguridad con clave, donde encontrarás la llave para entrar con tranquilidad.",
    como: "Cómo funciona",
    passos: [
      "Al llegar, ubica la caja de seguridad junto al portón pequeño.",
      "Ingresa la clave que te enviamos previamente.",
      "Retira la llave y cierra bien la caja.",
      "Usa la llave para abrir la puerta, el portón y el garaje, ¡y disfruta tu estancia!"
    ],
    chave: "Después de entrar, por favor mantén la llave contigo durante toda tu estancia.",
    senha: "Por seguridad, la clave de la caja no aparece aquí. Los anfitriones te la envían antes de tu llegada.",
    duvida: "Si tienes alguna dificultad o pregunta, estaremos disponibles para ayudarte.",
    botao: "Problema con la caja de seguridad"
  },

  // ---------- Check-out ----------
  checkout: {
    aba: "Check-out",
    titulo: "Check-out",
    hora: "12:00",
    horaTexto: "Check-out hasta las 12:00 (mediodía)",
    intro: "Para que todo salga bien, al prepararte para salir te pedimos que sigas estos pasos.",
    progresso: "{feitas} de {total} tareas",
    itens: [
      "Recoger todas tus pertenencias",
      "Dejar la vajilla lavada",
      "Llevar la basura al cesto exterior, junto al portón del garaje",
      "Apagar las luces, la TV y el aire acondicionado",
      "Cerrar la puerta con llave al salir de la habitación",
      "Dejar la llave en la caja de seguridad, junto al portón pequeño",
      "Cerrar bien la caja de seguridad"
    ],
    portao: "El portón puede quedar sin llave.",
    pronto: "¡Listo!",
    prontoTexto: "Con esto, tu check-out estará completo.",
    recomecar: "Reiniciar la lista",
    duvida: "Si tienes alguna pregunta o necesitas ayuda, no dudes en ponerte en contacto con nosotros.",
    avaliar: "Opinar sobre la estancia"
  },

  // ---------- Wi-Fi ----------
  wifi: {
    titulo: "Wi-Fi",
    intro: "Internet de 500 Mbps disponible en todas las habitaciones.",
    rede: "Red",
    senha: "La contraseña está disponible dentro de tu habitación.",
    ajuda: "¿No encontraste la contraseña? Habla con los anfitriones."
  },

  // ---------- Guia da casa ----------
  casa: {
    titulo: "Guía de la casa",
    itens: [
      { icone: "carro", nome: "Estacionamiento", texto: "Tenemos estacionamiento en el lugar, en un área cerrada con muro, para mayor seguridad y tranquilidad durante tu estancia." },
      { icone: "ar", nome: "Aire acondicionado", texto: "La habitación cuenta con aire acondicionado para tu comodidad. Solo te pedimos que lo apagues al salir, para un uso consciente de la energía." },
      { icone: "lavanderia", nome: "Lavadero", texto: "Hay un área de lavadero con pileta y un pequeño tendedero para uso de los huéspedes. No tenemos lavadora." },
      { icone: "lixo", nome: "Basura", texto: "Puedes sacar la basura todos los días. Por favor, colócala en el cesto blanco que está afuera de la propiedad, junto al portón del garaje." }
    ],
    mais: "Mira también"
  },

  // ---------- Cozinha ----------
  cozinha: {
    titulo: "Cocina",
    intro: "Todas las habitaciones tienen cocina completa, pensada para darte practicidad y autonomía durante tu estancia, para que prepares comidas sencillas con comodidad.",
    equipTitulo: "Equipamiento",
    equipamentos: ["Anafe de dos hornallas", "Cafetera eléctrica", "Licuadora", "Sandwichera", "Frigobar"],
    microTitulo: "Atención con el microondas",
    micro: "No coloques objetos encima del microondas; necesita ventilación para funcionar con seguridad.",
    inicioTitulo: "Para empezar tu estancia",
    inicio: "Para facilitar el inicio de tu estancia, te dejamos café molido, azúcar, sal y aceite. La reposición de estos u otros productos queda a cargo del huésped.",
    capacidade: "Según la categoría de la habitación, el alojamiento recibe hasta cuatro personas.",
    fecho: "¡Buen provecho!"
  },

  // ---------- Regras ----------
  regras: {
    titulo: "Normas de la casa",
    intro: "Para que todos disfruten de una estancia tranquila y agradable, te pedimos que respetes las siguientes normas.",
    itens: [
      { icone: "pessoas", texto: "El alojamiento es solo para los huéspedes registrados previamente." },
      { icone: "festa", texto: "No se permiten fiestas ni eventos en la propiedad." },
      { icone: "silencio", texto: "Por favor, mantén silencio después de las 22 h, por respeto a los demás huéspedes y a los vecinos." },
      { icone: "desligar", texto: "Al salir de la habitación, apaga las luces, la TV y el aire acondicionado, y cierra la puerta con llave." },
      { icone: "fumar", texto: "No está permitido fumar dentro de la habitación." },
      { icone: "cuidar", texto: "Cuida el espacio y los objetos disponibles como si fueran tuyos." },
      { icone: "mensagem", texto: "Ante cualquier problema, duda o necesidad, comunícate con los anfitriones." }
    ],
    fecho: "Estas pautas nos ayudan a mantener un ambiente acogedor, seguro y cómodo para todos.",
    superhost: "Como Superanfitriones, ¡queremos que tu estancia sea lo más cómoda posible!"
  },

  // ---------- Coisas para saber ----------
  saber: {
    titulo: "Bueno de saber",
    itens: [
      { icone: "tomada", nome: "Enchufes de 220 V", texto: "Todos los enchufes de la habitación son de 220 V. Verifica el voltaje de tus aparatos antes de conectarlos." },
      { icone: "tv", nome: "Cómo usar la TV", tv: true, passos: [
        "Enciende la TV con el control negro grande.",
        "Con el mismo control, selecciona la entrada de la TV.",
        "Elige el canal con el control negro pequeño."
      ], entrada: "En la habitación {quarto}, la entrada es {entrada}.", entradaSem: "Entrada de cada habitación", extra: "Para streaming, usa solo el control grande. El control blanco es del aire acondicionado." },
      { icone: "agua", nome: "Agua", texto: "El agua de la canilla es potable. Igualmente, para tu comodidad al llegar, dejamos agua embotellada en el frigobar." },
      { icone: "vassoura", nome: "Escoba, secador de piso y pala", texto: "En el lavadero encontrarás escoba, secador de piso y pala, por si los necesitas durante tu estancia." }
    ]
  },

  // ---------- Quartos ----------
  quartos: {
    titulo: "Nuestras habitaciones",
    intro: "Los nombres de las habitaciones representan sensaciones y no indican una decoración temática.",
    nota: "Tu habitación es la indicada en tu llave. Todas las habitaciones tienen el mismo nivel de confort y comodidades.",
    marcar: "Esta es mi habitación",
    atual: "Tu habitación",
    foto: "Foto de la habitación {quarto}",
    textos: {
      "Brisa": "La habitación Brisa fue pensada para brindarte ligereza, descanso y esa tranquilidad de los días junto al mar.",
      "Maré": "La habitación Maré (marea), inspirada en el ritmo tranquilo y constante del mar, es ideal para desconectar y disfrutar cada momento de tu estancia.",
      "Onda": "La habitación Onda (ola) se inspira en el suave movimiento del mar, ideal para quienes buscan ligereza, comodidad y renovación.",
      "Areia": "La habitación Areia (arena) es una invitación al descanso, a la sencillez y a sentirte en un refugio junto al mar.",
      "Coral": "La habitación Coral representa la belleza sencilla y acogedora del litoral, con comodidad y practicidad para tu experiencia en Maragogi.",
      "Lua": "La habitación Lua (luna) fue pensada para transmitir calma y calidez, perfecta para noches tranquilas y para descansar después de un día de paseo.",
      "Sol": "La habitación Sol simboliza energía, bienestar y la alegría de vivir días ligeros en Maragogi.",
      "Praia": "La habitación Praia (playa) se inspira en la tranquilidad de los días a la orilla del mar, pensada para ofrecer comodidad, ligereza y una estancia tranquila."
    }
  },

  // ---------- Anfitriões ----------
  anfitrioes: {
    titulo: "¡Hola! Somos Simone y Zezinho",
    fotoAlt: "Zezinho y Simone, anfitriones de Águas da Barra",
    textos: [
      "Somos los anfitriones de Águas da Barra y cuidamos cada detalle con cariño para que te sientas realmente como en casa. Con especial atención a la comodidad, la limpieza y la tranquilidad del espacio, nos ocupamos personalmente de que cada estancia sea relajada, segura y acogedora.",
      "Siempre estamos disponibles para orientarte, ayudarte y recomendarte buenas opciones en la región. Creemos que un buen alojamiento va más allá del lugar: está en la atención, el cuidado y la forma en que se recibe a cada huésped.",
      "Ya sea una estancia corta o larga, serás recibido con sencillez, respeto y ese cariño especial de quien disfruta recibir bien."
    ],
    contatos: "Contactos",
    fecho: "¡Disfruta tu estancia!"
  },

  // ---------- Localização ----------
  localizacao: {
    titulo: "Cómo llegar",
    intro: "Águas da Barra está en una zona tranquila y de fácil acceso, cerca de comercios y servicios.",
    botao: "Abrir en Google Maps",
    carro: ["En auto", "Te recomendamos usar el enlace de Google Maps de esta página, que te indicará la mejor ruta hasta la entrada de la propiedad."],
    taxi: ["En transporte público, taxi o aplicación", "Como referencia, indícale al conductor el Depósito de Bebidas Siqueira, sobre la ruta, en la entrada de la calle. Desde allí, llegar al alojamiento es fácil y rápido."]
  },

  // ---------- Explore Maragogi ----------
  explorar: {
    titulo: "Explora Maragogi",
    abas: { lugares: "Lugares", passeios: "Paseos", transporte: "Transporte" },
    lugares: [
      { id: "centro", nome: "Centro de Maragogi", texto: "El centro de la ciudad es ideal para pasear, conocer tiendas de artesanía y encontrar restaurantes, bares y comercio local. Perfecto para caminatas tranquilas y para sentir el ambiente de la ciudad." },
      { id: "mosteiro", nome: "Mosteiro de São Bento", texto: "Para quienes disfrutan de la historia y la cultura, el Monasterio de São Bento es un punto histórico importante de la región, con una arquitectura destacada y un ambiente tranquilo para visitar." }
    ],
    praiasTitulo: "Playas cercanas",
    praiasTexto: "La región tiene playas hermosas y más tranquilas, como Barra Grande, Antunes, Xaréu y Ponta de Mangue, ideales para quienes buscan naturaleza y paisajes paradisíacos.",
    praias: [
      { id: "barraGrande", nome: "Barra Grande" },
      { id: "antunes", nome: "Antunes" },
      { id: "xareu", nome: "Xaréu" },
      { id: "pontaDeMangue", nome: "Ponta de Mangue" }
    ],
    mareTitulo: "Consulta la marea antes de salir",
    mareTexto: "Las piscinas naturales y el Caminho de Moisés dependen de la marea baja.",
    mareBotao: "Ver la marea del día",
    mareSelo: "Depende de la marea baja",
    passeios: [
      { id: "piscinas", nome: "Piscinas naturales", texto: "Uno de los paseos más buscados de la región. Las piscinas naturales se forman con la marea baja y dejan ver aguas cristalinas y peces de colores. El paseo se hace en lancha o catamarán y depende de la tabla de mareas." },
      { id: "moises", nome: "Caminho de Moisés", texto: "Con la marea bien baja, se puede caminar mar adentro por un camino natural de arena, conocido como Caminho de Moisés. Una experiencia distinta y muy buscada para fotos y contacto con la naturaleza." },
      { id: "mirante", nome: "Mirante Alto do Cruzeiro", texto: "El mirador ofrece una vista privilegiada de la ciudad y del mar, ideal para disfrutar del paisaje, sobre todo al atardecer. Está en lo alto del Cruzeiro y la entrada es paga." },
      { id: "buggy", nome: "Paseo en buggy", texto: "Recorre las hermosas playas y conoce la región de forma divertida, en un paseo en buggy por la costa." }
    ],
    contatosTitulo: "Contactos para paseos",
    contatosTexto: "Reserva con anticipación, sobre todo en temporada alta. Son prestadores independientes: acuerda precios, horarios y forma de pago directamente con ellos.",
    contatosPasseios: [
      { id: "flavio", texto: "Compra de paseos", msg: "paseos" },
      { id: "rerysson", texto: "Paseo en buggy", msg: "el paseo en buggy" },
      { id: "izaquiel", texto: "Paseo en lancha y filmaciones con dron", msg: "el paseo en lancha" },
      { id: "fabio", texto: "Paseo en lancha", msg: "el paseo en lancha" }
    ],
    contatosMsg: "¡Hola! Estoy alojado(a) en Águas da Barra y me gustaría recibir información sobre {passeio}.",
    transporteTitulo: "Cómo desplazarse",
    transporte: [
      { icone: "van", nome: "Vans (transporte colectivo)", texto: "Las vans (combis) son el transporte más común en la zona. Funcionan, en promedio, de 5:00 a 18:00 y conectan con ciudades y playas cercanas. Es una opción práctica y económica para el día a día." },
      { icone: "moto", nome: "Mototaxi", texto: "Hay una parada de mototaxi cerca del Mercadinho do Amaral, una opción rápida para trayectos cortos." },
      { icone: "taxi", nome: "Taxi", texto: "Recomendamos el taxi sobre todo para paseos turísticos, como Praia dos Carneiros y Porto de Galinhas, por su mayor comodidad y practicidad." },
      { icone: "uber", nome: "Uber", texto: "Uber funciona en la zona, pero con pocos autos disponibles; la oferta puede variar según el horario." }
    ]
  },

  // ---------- Maré ----------
  mare: {
    titulo: "Marea",
    escolher: "Elige el día",
    outraData: "Elige la fecha de tu visita",
    hoje: "Hoy",
    baixa: "Marea baja", alta: "Marea alta",
    resumoHome: "Marea baja {dia}",
    resumoHoje: "hoy", resumoAmanha: "mañana",
    semanaAnterior: "Semana anterior", proximaSemana: "Próxima semana", ate: "al",
    as: "a las {hora}", mare: "marea",
    legendaAreia: "El número es la altura de la marea: cuanto menor, más baja y más arena aparece.",
    legendaSinais: "Las señales son para las piscinas naturales:",
    arraste: "Desliza por el gráfico para ver la marea en cada hora. Las franjas oscuras son la noche.",
    subindo: "subiendo", descendo: "bajando",
    grafico: "Gráfico de la altura de la marea a lo largo del día",
    piscinas: "Piscinas naturales",
    moises: "Caminho de Moisés",
    niveis: {
      piscinas: {
        otima: ["Excelente día", "Marea {mare} a las {hora}."],
        boa: ["Buen día", "Marea {mare} a las {hora}."],
        fraca: ["Día regular", "Marea {mare} a las {hora}, no tan baja. Confirma con quien hace el paseo."],
        nao: ["No recomendado", "La marea no baja lo suficiente en el horario de los paseos."]
      },
      moises: {
        otima: ["Buen día", "Marea {mare} a las {hora}. Suele aparecer. Llega cerca de las {chegar}, una hora antes."],
        fraca: ["Puede haber agua en el camino", "Marea {mare} a las {hora}. Pregunta en la playa antes de entrar."],
        nao: ["No recomendado", "La marea no baja lo suficiente durante el día."]
      }
    },
    lerTitulo: "Cómo leer la marea",
    lerTexto: "El número es la altura del mar en metros, con respecto a un nivel de referencia. Cuanto menor el número, más se retira el mar.",
    lerExemplo: "Por ejemplo, “0.1 a las 10:29” quiere decir que a las 10:29 el mar llega al punto más bajo de ese período, con marea 0.1. Después vuelve a subir.",
    lerFaixas: [
      ["Hasta 0.2", "Muy baja.", "Buena para el Caminho de Moisés y para las piscinas naturales."],
      ["0.3 a 0.5", "Baja.", "Buena para las piscinas. El Caminho puede tener agua o no aparecer."],
      ["0.6", "Poco baja.", "Confirma con quien hace el paseo."],
      ["0.7 o más", "Alta para los paseos.", "Mejor elegir otro día u horario."]
    ],
    lerNota: "Puede aparecer un número negativo, como -0.1: la marea está más baja todavía. El número no indica la profundidad del agua.",
    melhores: "Próximos mejores días",
    melhoresTexto: "Días con la marea más baja en el horario de los paseos.",
    todas: "Todas las mareas del día",
    segurancaTitulo: "Antes de entrar al mar",
    seguranca: [
      "Vuelve antes de que suba la marea. Fija un horario y controla el reloj.",
      "Ve acompañado y quédate cerca de otras personas.",
      "Usa calzado acuático: el camino tiene grava y conchas.",
      "Sigue las indicaciones de guías y guardavidas. En una emergencia, llama al 193."
    ],
    fonte: "Pronóstico de la Marina de Brasil para el Puerto de Maceió, la referencia oficial más cercana. En Maragogi los horarios pueden variar, y el viento y la lluvia cambian la marea. Las indicaciones de “buen día” son una orientación, no una garantía.",
    fonteCurta: "Fuente: Marina de Brasil, Centro de Hidrografía (CHM). Tabla de mareas {ano}, Puerto de Maceió.",
    oficial: "Ver la tabla oficial",
    comeca: "La tabla de esta guía comienza el {data}.",
    acabou: "La tabla de esta guía todavía no tiene esta fecha. Consulta la tabla oficial."
  },

  // ---------- Perto de você ----------
  perto: {
    titulo: "Cerca de ti",
    itens: [
      { id: "siqueira", tipo: "Depósito de bebidas", nome: "Siqueira Bebidas", minutos: 2, texto: "Está en la esquina, junto a la propiedad, con variedad de bebidas para tu comodidad." },
      { id: "amaral", tipo: "Minimercado", nome: "Mercadinho do Amaral", minutos: 3, texto: "A dos calles del alojamiento, es una opción práctica para compras rápidas del día a día, como alimentos, bebidas y artículos básicos." },
      { id: "mundoPao", tipo: "Panadería", nome: "Mundo Pão Café", minutos: 3, texto: "También está cerca del Mercadinho do Amaral, ideal para comprar pan fresco y cosas para el desayuno." },
      { id: "farmacia", tipo: "Farmacia", nome: "Farmácia Santa Sophia", minutos: 5, texto: "Ubicada cerca del Mercadinho do Amaral, para conseguir medicamentos y artículos de cuidado personal." }
    ]
  },

  // ---------- Onde comer e beber ----------
  comer: {
    titulo: "Dónde comer y beber",
    abas: { comer: "Comer", beber: "Beber", delivery: "Delivery" },
    favorito: "Favorito de los anfitriones",
    beberIntro: "Maragogi tiene muy buenas opciones para relajarse con un trago, disfrutar de la noche o hacer una pausa con un buen café. En esta lista reunimos algunos lugares con ambientes agradables, ideales para distintos momentos del día.",
    ifoodTitulo: "¡Aquí hay iFood!",
    ifoodTexto: "Es una app de delivery muy usada en Brasil y funciona en la zona. Los restaurantes disponibles cambian según el día y el horario.",
    ifoodBotao: "Abrir iFood",
    enderecoTitulo: "Dirección para la entrega",
    enderecoReferencia: "Referência: rua do Depósito de Bebidas Siqueira",
    enderecoQuarto: "quarto {quarto}",
    deliveryMsg: "¡Hola! Estoy alojado(a) en Águas da Barra, en Barra Grande, y me gustaría hacer un pedido.",
    deliveryTitulo: "Pide directo por WhatsApp",
    deliveryTexto: "Confirma el horario, la zona y el costo de entrega con cada uno.",
    delivery: [
      { id: "novaOpcao", tipo: "Pizza" },
      { id: "johnnySmash", tipo: "Hamburguesas" },
      { id: "barao", tipo: "Hamburguesas" },
      { id: "beerHouse", tipo: "" },
      { id: "thiago", tipo: "Sushi" },
      { id: "oliver", tipo: "Sushi" },
      { id: "bigDog", tipo: "" },
      { id: "amaral", tipo: "Minimercado" },
      { id: "farmacia", tipo: "Farmacia" }
    ],
    comer: [
      { id: "manoa", nome: "Manoa Beach Club", texto: "Parador frente al mar, con buena estructura, ambiente relajado y opciones de comida y bebida para disfrutar el día con comodidad.", horario: "" },
      { id: "casaDaPraia", nome: "Casa da Praia Lounge", texto: "Parador con ambiente acogedor, menú variado y vista al mar, ideal para comidas tranquilas junto a la playa.", horario: "" },
      { id: "johnny", nome: "Johnny Rockets", texto: "Restaurante de estilo americano, conocido por sus hamburguesas, papas fritas y malteadas, en un ambiente relajado y familiar.", horario: "de 11:30 a 23:00" },
      { id: "bolachas", nome: "Fábrica de Bolachas Maragogi", texto: "Una opción rica y económica para el desayuno, donde también puedes comprar las famosas galletas “sete capas” de Maragogi, un clásico de la región.", horario: "de 6:00 a 20:00" }
    ],
    beber: [
      { id: "russo", nome: "Russo Gastrobar", texto: "Bar con ambiente relajado, tragos variados y opciones para cenar, ideal para disfrutar la noche con buena comida y buenos tragos.", horario: "de 12:00 a 00:00" },
      { id: "alagoana", nome: "Alagoana Botequim Maragogi", texto: "Bar con estilo regional, platos típicos y picadas, ideal para una comida relajada con buena música y bebidas.", horario: "de 11:00 a 23:00" },
      { id: "avenida", nome: "Avenida Café e Bistrô", texto: "Lugar moderno y acogedor en la costanera, famoso por sus cafés especiales, tapiocas, crepiocas, postres y cenas regionales.", horario: "de 16:00 a 23:00" }
    ]
  },

  // ---------- Ajuda e emergências ----------
  ajuda: {
    titulo: "Necesito ayuda",
    emergencias: "Emergencias",
    samu: "Ambulancia", policia: "Policía", bombeiros: "Bomberos",
    ligarPara: "Llamar a",
    faleTitulo: "Habla con nosotros",
    fale: "Estamos disponibles durante toda tu estancia.",
    falar: "Hablar con los anfitriones",
    assuntosTitulo: "¿Qué pasó?",
    abreWhats: "Cada botón abre WhatsApp con el mensaje listo. Solo tienes que enviarlo.",
    chave: ["Perdí la llave", "Escríbenos por WhatsApp y te ayudamos."],
    cofre: ["Problema con la caja de seguridad", "No fuerces la caja. Escríbenos por WhatsApp."],
    luz: ["Falta de agua o de luz", "Verificamos si es solo en el apartamento o en toda la calle y te informamos."],
    acomodacao: ["Necesito ayuda con el alojamiento", "¿Algo no está perfecto? Cuéntanos durante tu estancia. ¡Queremos resolverlo en el momento!"],
    upaTitulo: "Atención médica 24 h",
    upaNota: "En una emergencia, llama primero a la ambulancia (SAMU): 192.",
    // Mensagens que já vão escritas no WhatsApp
    msg: {
      abertura: "¡Hola, Simone y Zezinho!",
      quarto: "Estoy en la habitación {quarto}.",
      nome: "Soy {nome}.",
      geral: "Me gustaría hablar con ustedes.",
      chave: "Perdí la llave y necesito ayuda.",
      cofre: "Tengo un problema con la caja de seguridad de la llave. ¿Me pueden ayudar?",
      luz: "Estamos sin agua o sin luz. ¿Pueden verificar, por favor?",
      acomodacao: "Necesito ayuda con el alojamiento."
    }
  },

  // ---------- Perguntas frequentes ----------
  faq: {
    titulo: "Preguntas frecuentes",
    itens: [
      { p: "¿Puedo hacer check-in antes?", r: "Puedes pedir un check-in anticipado, sujeto a disponibilidad. Consúltanos con anticipación." },
      { p: "¿Hay Wi-Fi en todas las habitaciones?", r: "Sí. Los nombres de las redes están en la página Wi-Fi de esta guía, y la contraseña está dentro de tu habitación.", link: ["wifi", "Abrir la página Wi-Fi"] },
      { p: "¿Dónde dejo la basura?", r: "En el cesto blanco que está afuera, junto al portón del garaje." },
      { p: "¿Hay estacionamiento?", r: "Sí, tenemos estacionamiento en el lugar, en un área cerrada con muro." },
      { p: "¿Cómo funciona el self check-in?", r: "La llave está en una caja de seguridad junto al portón pequeño. Te enviamos la clave antes de tu llegada.", link: ["checkin", "Ver el paso a paso"] },
      { p: "¿Hay delivery en la zona?", r: "Sí. iFood funciona en la zona y hay restaurantes que entregan directo.", link: ["delivery", "Ver las opciones de delivery"] },
      { p: "¿Cómo enciendo la TV?", r: "Hay dos controles negros: el grande enciende la TV y elige la entrada, y el pequeño cambia los canales.", link: ["saber", "Ver el paso a paso"] },
      { p: "¿Qué voltaje tienen los enchufes?", r: "Todos los enchufes son de 220 V." }
    ],
    outra: "¿No encontraste tu respuesta?"
  },

  // ---------- Avaliações ----------
  avaliacoes: {
    titulo: "Opiniones de los huéspedes",
    depoimentos: [
      "Valió mucho la pena hospedarse en Águas da Barra. Anfitriones muy acogedores, me sentí como en casa; siempre respondían todo con amabilidad y rapidez. ¡Felicidades y gracias por todo!",
      "¡La estancia fue excelente! La ubicación es muy buena: se puede ir a pie sin problema a la playa de Barra Grande y al Caminho de Moisés. El lugar está muy limpio y tiene todo lo necesario para una buena estancia. La anfitriona es muy atenta, nos atendió muy bien y siempre respondía rápido cuando la necesitábamos. Tiene garaje con portón y árboles que dan sombra."
    ],
    gostou: "¿Te gustó tu estancia?",
    onde: "Déjanos 5★ en la app donde reservaste.",
    airbnb: "Reservé por Airbnb",
    booking: "Reservé por Booking",
    google: "Reservé directo con ustedes",
    noApp: "Opina dentro de la app donde reservaste.",
    noGoogle: "Opina en Google."
  },

  // ---------- Volte sempre ----------
  volte: {
    titulo: "¡Vuelve pronto!",
    itens: {
      instagram: ["Instagram", "Síguenos para ver novedades, fechas disponibles y consejos de Maragogi."],
      airbnb: ["Airbnb", "¿Quieres volver? Reserva tu próxima estancia por Airbnb."],
      booking: ["Booking", "¿Prefieres Booking? También nos encuentras allí."],
      vrbo: ["Vrbo", "Ideal para estancias largas o viajes en grupo."],
      email: ["Correo", "Escríbenos para consultas o para planear tu próxima visita."]
    }
  }
};
