/* Início do aplicativo: identifica o quarto, liga os botões e o modo offline */
(function (App) {
  const C = window.CONFIG, textos = window.CONTEUDO || {};

  // Se um arquivo de conteúdo tiver erro de digitação, avisa em vez de abrir uma tela vazia
  if (!C || !textos.pt || !textos.es) {
    const t = textos.pt || textos.es;
    document.getElementById("conteudo").innerHTML = `<p class="aviso-tela">${t ? t.ui.erroArquivo : "Há um erro de digitação em um arquivo da pasta data. Confira aspas e vírgulas da última alteração."}<br><br>WhatsApp: (82) 99115-8615</p>`;
    return;
  }

  // ---------- Quarto e nome pelo endereço: ?quarto=Brisa&nome=Ana ----------
  const simples = (s) => (s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().toLowerCase();
  const achar = (nome) => C.quartos.find((q) => simples(q) === simples(nome)) || null;
  const url = new URLSearchParams(location.search);
  App.definirQuarto = (nome) => { App.quarto = achar(nome); if (App.quarto) App.guardar("adb-quarto", App.quarto); };
  App.quarto = achar(App.ler("adb-quarto"));
  if (achar(url.get("quarto"))) App.definirQuarto(url.get("quarto"));
  App.hospede = (url.get("nome") || "").trim().slice(0, 40); // não fica guardado

  // ---------- Aviso curto na parte de baixo ----------
  let relogio;
  function avisar(texto) {
    const el = document.getElementById("toast");
    el.textContent = texto;
    el.classList.add("visivel");
    clearTimeout(relogio);
    relogio = setTimeout(() => el.classList.remove("visivel"), 2400);
  }
  async function copiar(texto) {
    try { await navigator.clipboard.writeText(texto); return true; } catch (e) { /* tenta o modo antigo */ }
    const campo = document.createElement("textarea");
    campo.value = texto;
    campo.setAttribute("readonly", "");
    campo.style.cssText = "position:fixed;opacity:0";
    document.body.appendChild(campo);
    campo.select();
    let ok = false;
    try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    campo.remove();
    return ok;
  }

  // ---------- Botões de cada tela ----------
  let convite = null;
  App.ligarTela = function (raiz, rota) {
    const u = App.textos().ui;
    raiz.querySelectorAll("[data-copiar]").forEach((b) => b.addEventListener("click", async () => {
      const ok = await copiar(b.dataset.copiar);
      avisar(ok ? u[b.dataset.aviso] : u.copiaManual);
      if (!ok) return;
      const s = b.querySelector("span"), antes = s.textContent;
      s.textContent = u.copiado;
      setTimeout(() => { s.textContent = antes; }, 2400);
    }));
    raiz.querySelectorAll("[data-quarto]").forEach((b) => b.addEventListener("click", () => {
      App.definirQuarto(b.dataset.quarto);
      location.hash = "#/inicio";
    }));
    if (rota === "checkout") App.checklistLigar(raiz);
    if (rota === "mare") App.mareLigar(raiz);
    const instalar = raiz.querySelector("#instalar");
    if (instalar) {
      instalar.hidden = !convite;
      instalar.addEventListener("click", async () => { if (!convite) return; convite.prompt(); await convite.userChoice; convite = null; instalar.hidden = true; });
    }
  };
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    convite = e;
    const b = document.getElementById("instalar");
    if (b) b.hidden = false;
  });

  App.aplicarIdioma();
  App.iniciarNavegacao();
  App.renderizar();

  // Modo offline: funciona só no site publicado (https) ou em localhost
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    navigator.serviceWorker.register("sw.js").catch(() => { /* sem offline, o guia segue normal */ });
  }
})(window.App = window.App || {});
