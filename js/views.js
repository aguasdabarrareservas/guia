/* Telas do aplicativo. Os textos vêm da pasta data; aqui fica só a montagem. */
(function (App) {
  const C = window.CONFIG;
  const ico = (n) => App.icone(n);
  const T = () => App.textos();

  // ---------- Peças reutilizadas ----------
  App.seguro = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const attr = (s) => App.seguro(s);
  const fora = 'target="_blank" rel="noopener"';
  const foto = (arquivo, alt, classe) => arquivo ? `<img class="${classe || "foto"}" src="assets/images/${arquivo}" alt="${attr(alt || "")}" loading="lazy" decoding="async">` : "";
  const elemento = (nome) => `<img class="elemento" src="assets/elementos/${nome}" alt="">`;
  const telefone = (n) => {
    const d = n.replace(/\D/g, "");
    return "tel:" + (d.length >= 10 ? "+55" + d : d);
  };

  App.whatsapp = function (assunto) {
    const m = T().ajuda.msg;
    const partes = [m.abertura];
    if (App.hospede) partes.push(App.preencher(m.nome, { nome: App.hospede }));
    if (App.quarto) partes.push(App.preencher(m.quarto, { quarto: App.quarto }));
    partes.push(m[assunto || "geral"]);
    return `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(partes.join(" "))}`;
  };
  const mapa = (id, nome) => {
    const l = C.locais[id] || {};
    return l.maps || "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(nome + ", " + (l.endereco || "Maragogi - AL"));
  };
  const botaoMapa = (id, nome) => {
    const l = C.locais[id] || {};
    const texto = l.mapsReferencia ? T().ui.verReferencia : T().ui.verMapa;
    return `<a class="botao contorno" href="${attr(mapa(id, nome))}" ${fora} aria-label="${attr(texto + ": " + nome)}">${ico("perto")}${texto}</a>`;
  };
  const topo = (titulo, el) => `<div class="topo"><h1 tabindex="-1">${titulo}</h1>${el ? elemento(el) : ""}</div>`;
  const abas = (lista, atual) => `<div class="abas" role="navigation">${lista.map(([rota, nome]) =>
    `<a href="#/${rota}" ${rota === atual ? 'aria-current="page"' : ""}>${nome}</a>`).join("")}</div>`;
  const linha = (rota, icone, titulo, sub) => `<li><a class="linha" href="#/${rota}"><span class="bolha">${ico(icone)}</span><span class="linha-texto"><strong>${titulo}</strong>${sub ? `<small>${sub}</small>` : ""}</span>${ico("seta")}</a></li>`;
  const blocos = (itens) => `<ul class="blocos">${itens.map((i) => i.tv ? tv(i) : `
    <li><span class="bolha">${ico(i.icone)}</span><div>${i.nome ? `<h2>${i.nome}</h2>` : ""}${i.texto ? `<p>${i.texto}</p>` : ""}${i.lista ? `<ul class="pontos">${i.lista.map((x) => `<li>${x}</li>`).join("")}</ul>` : ""}</div></li>`).join("")}</ul>`;
  const botaoWhats = (assunto, texto, classe) => `<a class="botao ${classe || ""}" href="${attr(App.whatsapp(assunto))}" ${fora}>${ico("whatsapp")}${texto}</a>`;
  const linhaFora = (url, icone, titulo, sub) => `<li><a class="linha" href="${attr(url)}" ${fora}><span class="bolha">${ico(icone)}</span><span class="linha-texto"><strong>${titulo}</strong>${sub ? `<small>${sub}</small>` : ""}</span>${ico("externo")}</a></li>`;

  // ---------- Início ----------
  function inicio() {
    const t = T().inicio, a = t.atalhos;
    const h = new Date().getHours();
    const saud = t.saudacao[h >= 5 && h < 12 ? "manha" : h >= 12 && h < 18 ? "tarde" : "noite"];
    const nome = App.hospede ? `, ${App.seguro(App.hospede)}` : "";
    const quarto = App.quarto
      ? `<p class="quarto"><span>${t.noQuarto} <strong>${App.quarto}</strong></span><a href="#/quartos">${t.trocar}</a></p>`
      : `<p class="quarto"><span>${t.semQuarto}</span><a href="#/quartos">${t.escolher}</a></p>`;
    const atalho = (rota, icone, texto) => `<a class="atalho" href="#/${rota}"><span class="bolha">${ico(icone)}</span><span>${texto}</span></a>`;
    return `
      <section class="capa">
        <div class="capa-foto">
          <img src="assets/images/${C.fotos.capa}" alt="Caminho de Moisés, Maragogi" fetchpriority="high">
          <img class="capa-logo" src="assets/logo-branca.svg" alt="Águas da Barra, Maragogi, Alagoas">
          <svg class="capa-onda" viewBox="0 0 1200 90" preserveAspectRatio="none" aria-hidden="true"><path d="M0 40C170-6 300 2 480 38S820 88 980 44 1140 18 1200 30V90H0Z"/></svg>
        </div>
        <div class="capa-texto">
          <p class="saudacao">${saud}${nome}</p>
          <h1 tabindex="-1">${t.titulo}</h1>
          <p class="sub">${t.sub}</p>
          ${quarto}
        </div>
      </section>
      <div class="atalhos">
        ${atalho("hospedagem", "hospedagem", a.hospedagem)}
        ${atalho("casa", "casa", a.casa)}
        <a class="painel-horas" href="#/checkin">
          <h2>${a.chegada}</h2>
          <span class="hora"><small>${a.chegadaIn}</small><b>${T().checkin.hora}</b></span>
          <span class="hora"><small>${a.chegadaOut}</small><b>${T().checkout.hora}</b></span>
        </a>
        <a class="painel-wifi" href="#/wifi">${ico("wifi")}<span><h2>${a.wifi}</h2><small>${a.wifiSub}</small></span></a>
        <a class="painel-foto" href="#/explorar">${foto(C.fotos.explorar, "")}<span><h2>${a.explorar}</h2><small>${a.explorarSub}</small></span></a>
        ${App.mareResumo()}
        ${atalho("comer", "comer", a.comer)}
        ${atalho("perto", "perto", a.perto)}
        <a class="painel-ajuda" href="#/ajuda">${ico("ajuda")}<span><h2>${a.ajuda}</h2><small>${a.ajudaSub}</small></span></a>
        ${atalho("avaliacoes", "estrela", a.avaliacoes)}
        ${atalho("faq", "pergunta", a.faq)}
      </div>
      <details class="instalar">
        <summary>${ico("baixar")}<span>${t.instalarTitulo}</span></summary>
        <div>
          <button class="botao" type="button" id="instalar" hidden>${t.instalarBotao}</button>
          <p>${t.instalarIphone}</p><p>${t.instalarAndroid}</p><p>${t.instalarOffline}</p>
        </div>
      </details>`;
  }

  // ---------- Hospedagem ----------
  const fotoQuarto = (q) => foto((C.fotosQuartos || {})[q], T().quartos.foto.replace("{quarto}", q));
  function hospedagem() {
    const t = T().hospedagem, i = t.itens;
    const icones = { chegada: ["checkin", "chave"], wifi: ["wifi", "wifi"], casa: ["casa", "casa"], cozinha: ["cozinha", "cozinha"], regras: ["regras", "regras"], saber: ["saber", "saber"], localizacao: ["localizacao", "perto"], quartos: ["quartos", "hospedagem"], anfitrioes: ["anfitrioes", "anfitrioes"], faq: ["faq", "pergunta"] };
    return topo(t.titulo, "folha.png") + `
      <div class="duas">
        <figure class="figura">${App.quarto ? fotoQuarto(App.quarto) : foto(C.fotos.casa, "")}
          ${App.quarto ? `<figcaption><strong>${t.seuQuarto}: ${App.quarto}</strong>${T().quartos.textos[App.quarto] || ""}</figcaption>` : ""}</figure>
        <ul class="linhas">${Object.keys(icones).map((k) => linha(icones[k][0], icones[k][1], i[k][0], i[k][1])).join("")}</ul>
      </div>`;
  }
  const abasChegada = (atual) => abas([["checkin", T().checkin.aba], ["checkout", T().checkout.aba]], atual);
  function checkin() {
    const t = T().checkin;
    return topo(T().inicio.atalhos.chegada, "pegadas.png") + abasChegada("checkin") + `
      <h2 class="titulo-hora">${t.horaTexto}</h2><p class="intro">${t.intro}</p><p>${t.cofre}</p>
      <section class="faixa"><h2>${t.como}</h2>
        <ol class="passos">${t.passos.map((p) => `<li>${p}</li>`).join("")}</ol></section>
      <p class="destaque">${ico("chave")}<span>${t.chave}</span></p>
      <p class="destaque">${ico("cofre")}<span>${t.senha}</span></p>
      <p>${t.duvida}</p>${botaoWhats("cofre", t.botao)}`;
  }
  function checkout() {
    const t = T().checkout;
    return topo(T().inicio.atalhos.chegada, "pegadas.png") + abasChegada("checkout") + `<h2 class="titulo-hora">${t.horaTexto}</h2><p class="intro">${t.intro}</p>` + App.checklistHtml() +
      `<p>${t.duvida}</p>${botaoWhats("geral", T().ajuda.falar, "contorno")}`;
  }
  function wifi() {
    const t = T().wifi;
    return topo(t.titulo) + `<p class="intro">${t.intro}</p>
      <div class="redes">${C.redesWifi.map((r) => `
        <section class="rede"><dl><dt>${t.rede}</dt><dd>${App.seguro(r)}</dd></dl></section>`).join("")}</div>
      <p class="destaque intro">${ico("cofre")}<span>${t.senha}</span></p>
      <p>${t.ajuda}</p>${botaoWhats("geral", T().ajuda.falar, "contorno")}`;
  }
  function casa() {
    const t = T().casa, i = T().hospedagem.itens;
    return topo(t.titulo, "folha.png") + `<div class="duas"><figure class="figura">${foto(C.fotos.casa, "")}</figure><div>${blocos(t.itens)}</div></div>
      <h2 class="titulo-lista">${t.mais}</h2>
      <ul class="linhas">${linha("cozinha", "cozinha", ...i.cozinha)}${linha("saber", "saber", ...i.saber)}${linha("regras", "regras", ...i.regras)}</ul>`;
  }
  function cozinha() {
    const t = T().cozinha;
    return topo(t.titulo) + `<figure class="figura larga">${foto(C.fotos.cozinha, "")}</figure>
      <p class="intro">${t.intro}</p>
      <h2>${t.equipTitulo}</h2><ul class="equip">${t.equipamentos.map((e) => `<li>${ico("ok")}${e}</li>`).join("")}</ul>
      <section class="alerta">${ico("alerta")}<div><h2>${t.microTitulo}</h2><p>${t.micro}</p></div></section>
      <h2>${t.inicioTitulo}</h2><p>${t.inicio}</p><p>${t.capacidade}</p><p class="fecho">${t.fecho}</p>`;
  }
  function regras() {
    const t = T().regras;
    return topo(t.titulo) + `<p class="intro">${t.intro}</p>${blocos(t.itens)}<p>${t.fecho}</p><p class="fecho">${t.superhost}</p>`;
  }
  function tv(i) {
    const e = C.tvEntrada || {}, q = App.quarto;
    const lista = C.quartos.filter((x) => e[x]);
    const entrada = q ? (e[q] ? `<p class="tv-entrada">${ico("tv")}<strong>${App.preencher(i.entrada, { quarto: q, entrada: e[q] })}</strong></p>` : "")
      : lista.length ? `<p><strong>${i.entradaSem}</strong></p><ul class="pontos">${lista.map((x) => `<li>${x}: ${e[x]}</li>`).join("")}</ul>` : "";
    return `<li><span class="bolha">${ico("tv")}</span><div><h2>${i.nome}</h2><ol class="numerada">${i.passos.map((x) => `<li>${x}</li>`).join("")}</ol>${entrada}<p>${i.extra}</p></div></li>`;
  }
  const saber = () => topo(T().saber.titulo) + blocos(T().saber.itens);
  function quartos() {
    const t = T().quartos;
    return topo(t.titulo, "flor.png") + `<p class="intro">${t.nota}</p>
      <ul class="quartos">${C.quartos.map((q) => `
        <li class="${q === App.quarto ? "atual" : ""}">${fotoQuarto(q)}<h2>${q}</h2><p>${t.textos[q] || ""}</p>
        ${q === App.quarto ? `<span class="selo">${ico("ok")}${t.atual}</span>` : `<button class="botao contorno" type="button" data-quarto="${attr(q)}" aria-label="${attr(t.marcar + ": " + q)}">${t.marcar}</button>`}</li>`).join("")}</ul>
      <p class="nota">${t.intro}</p>`;
  }
  function anfitrioes() {
    const t = T().anfitrioes;
    return topo(t.titulo, "flor.png") + `<div class="duas"><figure class="figura">${foto(C.fotos.anfitrioes, t.fotoAlt)}</figure><div>
      ${t.textos.map((p) => `<p>${p}</p>`).join("")}
      <h2>${t.contatos}</h2>
      <ul class="linhas">
        ${linhaFora(App.whatsapp("geral"), "whatsapp", C.whatsappExibido, "WhatsApp")}
        ${C.telefoneSecundario ? `<li><a class="linha" href="${telefone(C.telefoneSecundario)}"><span class="bolha">${ico("telefone")}</span><span class="linha-texto"><strong>${C.telefoneSecundario}</strong><small>${T().ui.telefone}</small></span></a></li>` : ""}
        <li><a class="linha" href="mailto:${C.email}"><span class="bolha">${ico("email")}</span><span class="linha-texto"><strong>${C.email.replace("@", "<wbr>@")}</strong></span></a></li>
        ${linhaFora(C.instagram, "instagram", C.instagramExibido, "Instagram")}
      </ul><p class="fecho">${t.fecho}</p></div></div>`;
  }
  function localizacao() {
    const t = T().localizacao;
    return topo(t.titulo, "pegadas.png") + `<p class="intro">${t.intro}</p>
      <section class="faixa endereco"><p><strong>${C.endereco}</strong></p>
        <div class="botoes"><a class="botao" href="${attr(C.mapsHospedagem)}" ${fora}>${ico("perto")}${t.botao}</a>
        <button class="botao contorno" type="button" data-copiar="${attr(C.endereco)}" data-aviso="copiado">${ico("copiar")}<span>${T().ui.copiar}</span></button></div></section>
      ${blocos([{ icone: "carro", nome: t.carro[0], texto: t.carro[1] }, { icone: "taxi", nome: t.taxi[0], texto: t.taxi[1] }])}`;
  }

  // ---------- Explorar ----------
  const abasExplorar = (atual) => { const a = T().explorar.abas; return abas([["explorar", a.lugares], ["passeios", a.passeios], ["transporte", a.transporte]], atual); };
  const avisoMare = () => { const t = T().explorar; return `
    <section class="mare-aviso">${elemento("estrela.png")}<div><h2>${t.mareTitulo}</h2><p>${t.mareTexto}</p>
      <a class="botao" href="#/mare">${ico("mare")}${t.mareBotao}</a></div></section>`; };
  const lugar = (l) => { const c = C.locais[l.id] || {}; return `
    <article class="lugar ${c.foto ? "" : "sem-foto"}">${foto(c.foto, "")}<div>
      <h2>${l.nome}</h2>${c.mare ? `<span class="selo">${ico("mare")}${T().explorar.mareSelo}</span>` : ""}<p>${l.texto}</p>
      ${c.semMapa ? "" : botaoMapa(l.id, l.nome)}</div></article>`; };
  function explorar() {
    const t = T().explorar;
    return topo(t.titulo, "coqueiro.png") + abasExplorar("explorar") + `
      <figure class="figura larga">${foto(C.fotos.explorarTopo, "")}</figure>
      <div class="lugares pares">${t.lugares.map(lugar).join("")}</div>
      <section class="praias">${foto(C.fotos.explorar, "")}<div><h2>${t.praiasTitulo}</h2><p>${t.praiasTexto}</p>
        <ul class="linhas">${t.praias.map((p) => linhaFora(mapa(p.id, p.nome), "perto", p.nome)).join("")}</ul></div></section>`;
  }
  function contatosPasseios() {
    const t = T().explorar;
    return `<section class="faixa" id="contatos-passeios"><h2>${t.contatosTitulo}</h2><p>${t.contatosTexto}</p>
      <ul class="contatos">${t.contatosPasseios.map((p) => { const c = (C.contatosPasseios || {})[p.id]; if (!c || !c.whatsapp) return "";
        const url = `https://wa.me/${c.whatsapp}?text=${encodeURIComponent(App.preencher(t.contatosMsg, { passeio: p.msg }))}`;
        return `<li><p><strong>${c.nome}</strong><br>${p.texto}<br>${c.exibido}</p><div class="botoes">
          <a class="botao" href="${attr(url)}" ${fora} aria-label="${attr("WhatsApp: " + c.nome)}">${ico("whatsapp")}WhatsApp</a>
          ${c.instagram ? `<a class="botao contorno" href="${attr(c.instagram)}" ${fora} aria-label="${attr("Instagram: " + c.nome)}">${ico("instagram")}Instagram</a>` : ""}</div></li>`; }).join("")}</ul></section>`;
  }
  const passeios = () => topo(T().explorar.titulo, "jangada.png") + abasExplorar("passeios") + avisoMare() + `<div class="lugares">${T().explorar.passeios.map(lugar).join("")}</div>` + contatosPasseios();
  const transporte = () => topo(T().explorar.titulo, "coqueiro.png") + abasExplorar("transporte") + `<h2 class="titulo-lista">${T().explorar.transporteTitulo}</h2>` + blocos(T().explorar.transporte);

  // ---------- Perto, comer e beber ----------
  function perto() {
    const t = T().perto;
    return topo(t.titulo, "pegadas.png") + `<div class="lugares">${t.itens.map((l) => { const c = C.locais[l.id] || {}; return `
      <article class="lugar lado">${foto(c.foto, l.nome) || `<span class="foto vazia">${ico(c.icone || "perto")}</span>`}<div>
        <p class="tipo">${l.tipo}</p><h2>${l.nome}</h2><p class="distancia">${ico("relogio")}${App.preencher(T().ui.aPe, { min: l.minutos })}</p>
        <p>${l.texto}</p>${botaoMapa(l.id, l.nome)}</div></article>`; }).join("")}</div>`;
  }
  const favorito = (id) => (C.favoritos || []).includes(id);
  const favoritosPrimeiro = (lista) => [...lista].sort((a, b) => favorito(b.id) - favorito(a.id));
  const estabelecimento = (l) => { const c = C.locais[l.id] || {}, u = T().ui; return `
    <article class="lugar lado">${foto(c.foto, l.nome) || `<span class="foto vazia">${ico("comer")}</span>`}<div>
      <h2>${l.nome}</h2>${favorito(l.id) ? `<span class="selo">${ico("anfitrioes")}${T().comer.favorito}</span>` : ""}<p>${l.texto}</p>
      <dl class="fatos">
        ${c.endereco ? `<dt>${u.endereco}</dt><dd>${c.endereco}</dd>` : ""}
        ${l.horario ? `<dt>${u.horario}</dt><dd>${l.horario}</dd>` : ""}
        ${c.telefone ? `<dt>${u.telefone}</dt><dd>${c.telefone}</dd>` : ""}
      </dl>
      <div class="botoes">${botaoMapa(l.id, l.nome)}
        ${c.telefone ? `<a class="botao contorno" href="${telefone(c.telefone)}" aria-label="${attr(u.ligar + ": " + l.nome)}">${ico("telefone")}${u.ligar}</a>` : ""}
        ${c.instagram ? `<a class="botao contorno" href="${attr(c.instagram)}" ${fora} aria-label="${attr("Instagram: " + l.nome)}">${ico("instagram")}${u.instagram}</a>` : ""}</div>
    </div></article>`; };
  const abasComer = (atual) => abas([["comer", T().comer.abas.comer], ["beber", T().comer.abas.beber], ["delivery", T().comer.abas.delivery]], atual);
  const comer = () => topo(T().comer.titulo) + abasComer("comer") + `<div class="lugares">${favoritosPrimeiro(T().comer.comer).map(estabelecimento).join("")}</div>`;
  const beber = () => topo(T().comer.titulo) + abasComer("beber") + `<p class="intro">${T().comer.beberIntro}</p><div class="lugares">${favoritosPrimeiro(T().comer.beber).map(estabelecimento).join("")}</div>`;

  function delivery() {
    const t = T().comer, u = T().ui;
    const entrega = C.endereco + (App.quarto ? ", " + App.preencher(t.enderecoQuarto, { quarto: App.quarto }) : "") + ". " + t.enderecoReferencia + ".";
    return topo(t.titulo) + abasComer("delivery") + `
      <section class="ifood"><h2>${t.ifoodTitulo}</h2><p>${t.ifoodTexto}</p>
        ${C.ifood ? `<a class="botao" href="${attr(C.ifood)}" ${fora}>${ico("comer")}${t.ifoodBotao}</a>` : ""}</section>
      <section class="entrega"><h2>${t.enderecoTitulo}</h2><p>${entrega}</p>
        <button class="botao contorno" type="button" data-copiar="${attr(entrega)}" data-aviso="copiado">${ico("copiar")}<span>${u.copiar}</span></button></section>
      <h2 class="titulo-lista">${t.deliveryTitulo}</h2><p>${t.deliveryTexto}</p>
      <ul class="pedidos">${t.delivery.map((d) => { const c = (C.delivery || {})[d.id]; if (!c) return ""; return `
        <li><p><strong>${c.nome}</strong>${d.tipo ? `<span>${d.tipo}</span>` : ""}${c.telefone ? `<span>${c.telefone}</span>` : ""}</p><div class="botoes">
          ${c.whatsapp ? `<a class="botao" href="${attr(`https://wa.me/${c.whatsapp}?text=${encodeURIComponent(t.deliveryMsg)}`)}" ${fora} aria-label="${attr("WhatsApp: " + c.nome)}">${ico("whatsapp")}WhatsApp</a>` : ""}
          ${c.telefone && !c.whatsapp ? `<a class="botao contorno" href="${telefone(c.telefone)}" aria-label="${attr(u.ligar + ": " + c.nome)}">${ico("telefone")}${u.ligar}</a>` : ""}
          ${c.instagram ? `<a class="botao contorno" href="${attr(c.instagram)}" ${fora} aria-label="${attr("Instagram: " + c.nome)}">${ico("instagram")}Instagram</a>` : ""}</div></li>`; }).join("")}</ul>`;
  }

  // ---------- Ajuda ----------
  function ajuda() {
    const t = T().ajuda, e = C.emergencias, u = C.upa;
    const num = (nome, n) => `<a href="${telefone(n)}" aria-label="${attr(t.ligarPara + " " + nome + ", " + n)}"><b>${n}</b><span>${nome}</span></a>`;
    const assunto = (k, icone) => linhaFora(App.whatsapp(k), icone, t[k][0], t[k][1]);
    return topo(t.titulo) + `
      <section class="emergencia"><h2>${t.emergencias}</h2><div class="numeros">${num(t.samu, e.samu)}${num(t.policia, e.policia)}${num(t.bombeiros, e.bombeiros)}</div></section>
      <h2>${t.faleTitulo}</h2><p>${t.fale}</p>${botaoWhats("geral", t.falar, "grande")}
      <p class="nota">WhatsApp: ${C.whatsappExibido}</p>
      <h2 class="titulo-lista">${t.assuntosTitulo}</h2><p>${t.abreWhats}</p>
      <ul class="linhas">${assunto("chave", "chave")}${assunto("cofre", "cofre")}${assunto("luz", "luz")}${assunto("acomodacao", "hospedagem")}</ul>
      <section class="faixa"><h2>${t.upaTitulo}</h2><p><strong>${u.nome}</strong><br>${u.endereco}<br>${u.telefone}</p><p>${t.upaNota}</p>
        <div class="botoes">${u.telefone ? `<a class="botao contorno" href="${telefone(u.telefone)}" aria-label="${attr(T().ui.ligar + ": " + u.nome)}">${ico("telefone")}${T().ui.ligar}</a>` : ""}
        ${u.maps ? `<a class="botao contorno" href="${attr(u.maps)}" ${fora} aria-label="${attr(T().ui.verMapa + ": " + u.nome)}">${ico("perto")}${T().ui.verMapa}</a>` : ""}</div></section>`;
  }
  function faq() {
    const t = T().faq;
    return topo(t.titulo) + `<div class="acordeao">${t.itens.map((i) => `
      <details><summary><span>${i.p}</span>${ico("seta")}</summary><div><p>${i.r}</p>${i.link ? `<a class="botao contorno" href="#/${i.link[0]}">${i.link[1]}</a>` : ""}</div></details>`).join("")}</div>
      <h2 class="titulo-lista">${t.outra}</h2>${botaoWhats("geral", T().ajuda.falar)}`;
  }
  function avaliacoes() {
    const t = T().avaliacoes, l = C.avaliacoes;
    const canal = (url, icone, titulo, semLink) => url ? linhaFora(url, icone, titulo, icone === "google" ? t.noGoogle : "") :
      `<li class="linha parada"><span class="bolha">${ico(icone)}</span><span class="linha-texto"><strong>${titulo}</strong><small>${semLink}</small></span></li>`;
    return topo(t.titulo, "flor.png") + `
      <div class="depoimentos">${t.depoimentos.map((d) => `<blockquote>“${d}”</blockquote>`).join("")}</div>
      <section class="faixa"><h2>${t.gostou}</h2><p>${t.onde}</p>
      <ul class="linhas">${canal(l.airbnb, "airbnb", t.airbnb, t.noApp)}${canal(l.booking, "calendario", t.booking, t.noApp)}${l.google ? canal(l.google, "google", t.google) : ""}</ul></section>
      <ul class="linhas">${linha("volte", "calendario", T().volte.titulo)}</ul>`;
  }
  function volte() {
    const t = T().volte, i = t.itens, r = C.reservas;
    return topo(t.titulo, "borboleta.svg") + `<figure class="figura larga">${foto(C.fotos.boasVindas, "")}</figure><ul class="linhas">
      ${C.instagram ? linhaFora(C.instagram, "instagram", C.instagramExibido, i.instagram[1]) : ""}
      ${r.airbnb ? linhaFora(r.airbnb, "airbnb", ...i.airbnb) : ""}${r.booking ? linhaFora(r.booking, "calendario", ...i.booking) : ""}${r.vrbo ? linhaFora(r.vrbo, "calendario", ...i.vrbo) : ""}
      <li><a class="linha" href="mailto:${C.email}"><span class="bolha">${ico("email")}</span><span class="linha-texto"><strong>${C.email.replace("@", "<wbr>@")}</strong><small>${i.email[1]}</small></span></a></li></ul>`;
  }

  /* Cada rota: tela, tela anterior e item do menu inferior que fica aceso */
  App.rotas = {
    inicio: [inicio, null, "inicio"],
    hospedagem: [hospedagem, "inicio", "hospedagem"],
    checkin: [checkin, "hospedagem", "hospedagem"], checkout: [checkout, "hospedagem", "hospedagem"],
    wifi: [wifi, "hospedagem", "hospedagem"], casa: [casa, "hospedagem", "hospedagem"], cozinha: [cozinha, "hospedagem", "hospedagem"],
    regras: [regras, "hospedagem", "hospedagem"], saber: [saber, "hospedagem", "hospedagem"], quartos: [quartos, "hospedagem", "hospedagem"],
    anfitrioes: [anfitrioes, "hospedagem", "hospedagem"], localizacao: [localizacao, "hospedagem", "hospedagem"], faq: [faq, "hospedagem", "hospedagem"],
    explorar: [explorar, "inicio", "explorar"], passeios: [passeios, "inicio", "explorar"], transporte: [transporte, "inicio", "explorar"],
    mare: [() => App.mareTela(topo), "passeios", "explorar"],
    comer: [comer, "inicio", "comer"], beber: [beber, "inicio", "comer"], delivery: [delivery, "inicio", "comer"], perto: [perto, "inicio", "explorar"],
    ajuda: [ajuda, "inicio", "ajuda"], avaliacoes: [avaliacoes, "inicio", "inicio"], volte: [volte, "avaliacoes", "inicio"]
  };
})(window.App = window.App || {});
