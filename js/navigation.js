/* Navegação: menus, botão voltar e troca de telas pelo endereço (#/tela) */
(function (App) {
  const $ = (id) => document.getElementById(id);
  const posicoes = {};  // rolagem de cada tela já visitada
  let passo = 0;        // posição no histórico; sobrevive a recarregar a página

  const rotaDaUrl = () => location.hash.replace(/^#\/?/, "") || "inicio";

  function menus(rota, aceso) {
    const t = App.textos(), n = t.nav, h = t.hospedagem.itens, a = t.inicio.atalhos;
    const item = (r, icone, nome, ligado) => `<a href="#/${r}" ${ligado ? 'aria-current="page"' : ""}>${App.icone(icone)}<span>${nome}</span></a>`;
    $("inferior").innerHTML = [["inicio", "inicio"], ["hospedagem", "hospedagem"], ["explorar", "explorar"], ["comer", "comer"], ["ajuda", "ajuda"]]
      .map(([r, i]) => item(r, i, n[r], r === aceso)).join("");
    $("inferior").setAttribute("aria-label", t.ui.menu);
    const grupo = { checkout: "checkin", passeios: "explorar", mare: "explorar", transporte: "explorar", beber: "comer", delivery: "comer", volte: "avaliacoes" };
    const ligada = grupo[rota] || rota;
    $("lateral").innerHTML = `<a class="lateral-logo" href="#/inicio"><img src="assets/logo.svg" alt="Águas da Barra" width="196" height="35"></a>` + [
      ["inicio", "inicio", n.inicio], ["hospedagem", "hospedagem", a.hospedagem], ["checkin", "chave", a.chegada], ["wifi", "wifi", a.wifi],
      ["casa", "casa", a.casa], ["cozinha", "cozinha", h.cozinha[0]], ["regras", "regras", h.regras[0]], ["saber", "saber", h.saber[0]], ["localizacao", "perto", h.localizacao[0]],
      ["explorar", "explorar", a.explorar], ["comer", "comer", t.comer.titulo], ["perto", "casa", a.perto], ["avaliacoes", "estrela", a.avaliacoes], ["faq", "pergunta", a.faq], ["ajuda", "ajuda", a.ajuda]
    ].map(([r, i, nome]) => item(r, r === "perto" ? "relogio" : i, nome, r === ligada)).join("");
    $("lateral").setAttribute("aria-label", t.ui.menu);
  }

  function barra(rota) {
    const u = App.textos().ui;
    const idioma = (c, nome, curto) => `<button type="button" data-idioma="${c}" lang="${c}" aria-label="${nome}" aria-pressed="${App.idioma === c}">${curto}</button>`;
    $("barra").className = "barra" + (rota === "inicio" ? " sobre-foto" : "");
    $("barra").innerHTML = (rota === "inicio" ? "<span></span>" : `<button type="button" class="voltar" id="voltar">${App.icone("voltar")}<span>${u.voltar}</span></button>`) +
      `<div class="idiomas" role="group" aria-label="${u.idioma}">${idioma("pt", "Português", rota === "inicio" ? "Português" : "PT")}${idioma("es", "Español", rota === "inicio" ? "Español" : "ES")}</div>`;
    const v = $("voltar");
    if (v) v.addEventListener("click", () => {
      if (passo > 0) { history.back(); } else { location.hash = "#/" + (App.rotas[rota] ? App.rotas[rota][1] : "inicio"); }
    });
    $("barra").querySelectorAll("[data-idioma]").forEach((b) => b.addEventListener("click", () => {
      App.definirIdioma(b.dataset.idioma);
      const novo = $("barra").querySelector(`[data-idioma="${App.idioma}"]`);
      if (novo) novo.focus();
    }));
  }

  App.renderizar = function (opcoes) {
    const manter = opcoes && opcoes.manterPosicao;
    const rota = rotaDaUrl(), def = App.rotas[rota], t = App.textos(), main = $("conteudo");
    const y = window.scrollY;
    main.className = "tela-" + (def ? rota : "vazia");
    main.innerHTML = def ? def[0]() : `<p class="aviso-tela">${t.ui.semTraducao}</p><a class="botao" href="#/inicio">${t.nav.inicio}</a>`;
    menus(rota, def ? def[2] : "");
    barra(rota);
    const f = $("flutuante");
    f.href = App.whatsapp("geral");
    f.innerHTML = App.icone("whatsapp");
    f.setAttribute("aria-label", t.ajuda.falar + " (WhatsApp)");
    f.hidden = rota === "ajuda";
    $("pular").textContent = t.ui.pular;
    const h1 = main.querySelector("h1");
    document.title = rota === "inicio" || !h1 ? t.ui.titulo : h1.textContent + " · Águas da Barra";
    App.ligarTela(main, rota);
    if (manter) window.scrollTo(0, y);
  };

  App.iniciarNavegacao = function () {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    const estado = () => (history.state && typeof history.state.passo === "number" ? history.state.passo : null);
    if (estado() === null) history.replaceState({ passo: 0 }, ""); else passo = estado();
    window.addEventListener("hashchange", () => {
      const antes = estado(); // sem número = tela nova; com número = voltou ou avançou
      if (antes === null) { passo += 1; history.replaceState({ passo }, ""); delete posicoes[passo]; } else { passo = antes; }
      App.renderizar();
      window.scrollTo(0, posicoes[passo] || 0);
      const h1 = $("conteudo").querySelector("h1");
      if (h1) h1.focus({ preventScroll: true });
    });
    window.addEventListener("scroll", () => { if (estado() === passo) posicoes[passo] = window.scrollY; }, { passive: true });
    $("pular").addEventListener("click", (e) => { e.preventDefault(); $("conteudo").focus(); });
  };
})(window.App = window.App || {});
