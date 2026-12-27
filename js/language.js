/* Idioma: escolhe, guarda e devolve os textos de data/pt.js ou data/es.js */
(function (App) {
  const CHAVE = "adb-idioma";
  const IDIOMAS = { pt: "pt-BR", es: "es" };

  // Memória do navegador. Em janela privada pode falhar, por isso o try/catch.
  App.guardar = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* segue sem guardar */ } };
  App.ler = (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } };

  function inicial() {
    const url = new URLSearchParams(location.search).get("lang");
    if (IDIOMAS[url]) { App.guardar(CHAVE, url); return url; }
    const salvo = App.ler(CHAVE);
    if (IDIOMAS[salvo]) return salvo;
    return (navigator.language || "").toLowerCase().startsWith("es") ? "es" : "pt";
  }

  App.idioma = inicial();
  App.textos = () => window.CONTEUDO[App.idioma];
  App.definirIdioma = function (novo) {
    if (!IDIOMAS[novo]) return;
    App.idioma = novo;
    App.guardar(CHAVE, novo);
    App.aplicarIdioma();
    App.renderizar({ manterPosicao: true });
  };
  App.aplicarIdioma = function () {
    document.documentElement.lang = IDIOMAS[App.idioma];
  };
  // Troca {chave} pelo valor informado
  App.preencher = (texto, valores) => texto.replace(/\{(\w+)\}/g, (m, k) => (k in valores ? valores[k] : m));
})(window.App = window.App || {});
