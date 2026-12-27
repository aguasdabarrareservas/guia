/* Checklist de saída: marca tarefas, guarda no aparelho e sobe a "maré" do progresso */
(function (App) {
  const VALIDADE = 7 * 24 * 60 * 60 * 1000; // recomeça sozinho após 7 dias
  const chave = () => "adb-checkout-" + (App.quarto || "geral");
  let memoria = {};

  function ler() {
    const total = App.textos().checkout.itens.length;
    let salvo = null;
    try { salvo = JSON.parse(App.ler(chave())); } catch (e) { salvo = null; }
    if (!salvo) salvo = memoria[chave()];
    if (!salvo || Date.now() - salvo.quando > VALIDADE) return Array(total).fill(false);
    return Array.from({ length: total }, (_, i) => Boolean(salvo.itens[i]));
  }
  function gravar(itens) {
    const dado = { quando: Date.now(), itens };
    memoria[chave()] = dado;
    App.guardar(chave(), JSON.stringify(dado));
  }

  App.checklistHtml = function () {
    const t = App.textos().checkout;
    const itens = ler();
    return `
      <section class="maregrama" id="mare">
        <div class="agua" aria-hidden="true"><svg viewBox="0 0 1200 40" preserveAspectRatio="none"><path d="M0 22C150 2 280 2 420 18S700 38 860 20 1090 4 1200 18V40H0Z"/></svg></div>
        <p class="mare-texto" id="mare-texto"></p>
        <div class="so-leitor" role="progressbar" id="mare-barra" aria-valuemin="0" aria-valuemax="${itens.length}" aria-labelledby="mare-texto"></div>
      </section>
      <ul class="tarefas">
        ${t.itens.map((texto, i) => `
          <li><label class="tarefa">
            <input type="checkbox" data-tarefa="${i}" ${itens[i] ? "checked" : ""}>
            <span class="caixa" aria-hidden="true">${App.icone("ok")}</span>
            <span>${texto}</span>
          </label></li>`).join("")}
      </ul>
      <p class="nota">${t.portao}</p>
      <div class="concluido" id="concluido" role="status" hidden>
        <img src="assets/elementos/borboleta.svg" alt="" width="56" height="48">
        <div><h2>${t.pronto}</h2><p>${t.prontoTexto}</p>
        <a class="botao" href="#/avaliacoes">${App.icone("estrela")}${t.avaliar}</a></div>
      </div>
      <button class="botao texto" type="button" id="recomecar">${App.icone("recomecar")}${t.recomecar}</button>`;
  };

  App.checklistLigar = function (raiz) {
    const t = App.textos().checkout;
    const caixas = [...raiz.querySelectorAll("[data-tarefa]")];
    const atualizar = () => {
      const feitas = caixas.filter((c) => c.checked).length;
      const total = caixas.length;
      raiz.querySelector("#mare").style.setProperty("--nivel", feitas / total);
      raiz.querySelector("#mare-texto").textContent = App.preencher(t.progresso, { feitas, total });
      raiz.querySelector("#mare-barra").setAttribute("aria-valuenow", feitas);
      raiz.querySelector("#concluido").hidden = feitas < total;
      raiz.querySelector("#recomecar").hidden = feitas === 0;
    };
    caixas.forEach((c) => c.addEventListener("change", () => { gravar(caixas.map((x) => x.checked)); atualizar(); }));
    raiz.querySelector("#recomecar").addEventListener("click", () => {
      caixas.forEach((c) => { c.checked = false; });
      gravar(caixas.map(() => false));
      atualizar();
      caixas[0].focus();
    });
    atualizar();
  };
})(window.App = window.App || {});
