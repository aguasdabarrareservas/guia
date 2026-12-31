/* Maré do dia: lê data/mares.js e monta a tela, o gráfico e o resumo da tela inicial */
(function (App) {
  const C = window.CONFIG || {};
  const dias = {};
  (window.MARES || "").trim().split("\n").forEach((linha) => {
    const p = linha.trim().split(/\s+/);
    if (!/^\d{4}-\d\d-\d\d$/.test(p[0])) return;
    const m = [];
    for (let i = 1; i + 1 < p.length; i += 2) m.push({ hora: p[i].slice(0, 2) + ":" + p[i].slice(2), altura: Number(p[i + 1]) });
    dias[p[0]] = m;
  });
  const datas = Object.keys(dias).sort();
  // Uma maré é baixa quando fica abaixo da vizinha
  datas.forEach((d) => dias[d].forEach((m, i, l) => { m.baixa = m.altura < (l[i + 1] || l[i - 1]).altura; }));

  const T = () => App.textos().mare;
  const loc = () => (App.idioma === "es" ? "es" : "pt-BR");
  const min = (h) => Number(h.slice(0, 2)) * 60 + Number(h.slice(3));
  const hhmm = (n) => String(Math.floor(n / 60)).padStart(2, "0") + ":" + String(n % 60).padStart(2, "0");
  // A maré é falada com uma casa: 0.0, 0.1, 0.2... As avaliações usam o mesmo número que aparece na tela.
  const arred = (n) => Math.round(n * 10) / 10 + 0;
  const mare = (n) => arred(n).toFixed(1);
  const somar = (d, n) => { const x = new Date(d + "T12:00:00Z"); x.setUTCDate(x.getUTCDate() + n); return x.toISOString().slice(0, 10); };
  const data = (d, op) => new Intl.DateTimeFormat(loc(), Object.assign({ timeZone: "UTC" }, op)).format(new Date(d + "T12:00:00Z"));
  // Data e hora de Maragogi, mesmo se o celular estiver em outro fuso
  function agora() {
    const p = {};
    new Intl.DateTimeFormat("en-CA", { timeZone: "America/Maceio", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" })
      .formatToParts(new Date()).forEach((x) => { p[x.type] = x.value; });
    return { dia: `${p.year}-${p.month}-${p.day}`, minuto: Number(p.hour) * 60 + Number(p.minute) };
  }

  function menorNoHorario(d, c) {
    const l = (dias[d] || []).filter((m) => m.baixa && min(m.hora) >= min(c.das) && min(m.hora) <= min(c.ate));
    return l.sort((a, b) => a.altura - b.altura)[0] || null;
  }
  function avaliar(d, qual) {
    const c = C.criteriosMare[qual], m = menorNoHorario(d, c);
    const a = m && arred(m.altura);
    if (!m || a > c.limite) return { nivel: "nao", m };
    if (a <= c.otima) return { nivel: "otima", m };
    return { nivel: c.boa !== undefined && a <= c.boa ? "boa" : "fraca", m };
  }
  App.mareAvaliar = avaliar; // usado também nos testes

  // ---------- Resumo na tela inicial ----------
  App.mareResumo = function () {
    const n = agora(), t = T(), c = C.criteriosMare && C.criteriosMare.piscinas;
    if (!c) return "";
    let d = n.dia, m = dias[d] && menorNoHorario(d, { das: "06:00", ate: "17:00" }), quando = t.resumoHoje;
    if (!m || min(m.hora) < n.minuto) { d = somar(n.dia, 1); m = dias[d] && menorNoHorario(d, { das: "06:00", ate: "17:00" }); quando = t.resumoAmanha; }
    if (!m) return "";
    return `<a class="painel-mare" href="#/mare">${App.icone("mare")}<span><h2>${App.preencher(t.resumoHome, { dia: quando })}</h2><small>${t.piscinas}: ${t.niveis.piscinas[avaliar(d, "piscinas").nivel][0].toLowerCase()}</small></span><b>${mare(m.altura)}<small>${App.preencher(t.as, { hora: m.hora })}</small></b></a>`;
  };

  // ---------- Curva entre as marés da véspera, do dia e do dia seguinte ----------
  function curva(d) {
    const pontos = [];
    [-1, 0, 1].forEach((k) => (dias[somar(d, k)] || []).forEach((m) => pontos.push([min(m.hora) + k * 1440, m.altura])));
    return (m) => {
      for (let i = 0; i + 1 < pontos.length; i++) {
        const [a, ha] = pontos[i], [b, hb] = pontos[i + 1];
        if (m >= a && m <= b) return ha + (hb - ha) * (1 - Math.cos(Math.PI * (m - a) / (b - a))) / 2;
      }
      return null; // antes da primeira ou depois da última maré da tábua
    };
  }
  const L = 720, ALTO = 230, TOPO = 40, BASE = 184;
  const px = (m) => (m / 1440) * L, py = (h) => BASE - ((h + 0.2) / 2.8) * (BASE - TOPO);
  function grafico(d) {
    const h = curva(d), f = (v) => v.toFixed(1), pts = [];
    for (let m = 0; m <= 1440; m += 10) { const a = h(m); if (a !== null) pts.push([px(m), py(a)]); }
    const traco = pts.map(([a, b], i) => (i ? "L" : "M") + f(a) + " " + f(b)).join("");
    const area = `${traco}L${f(pts[pts.length - 1][0])} ${BASE + 8}L${f(pts[0][0])} ${BASE + 8}Z`;
    const marcas = dias[d].filter((m) => m.baixa).map((m) => {
      const x = Math.min(L - 84, Math.max(84, px(min(m.hora))));
      return `<circle cx="${f(px(min(m.hora)))}" cy="${f(py(m.altura))}" r="6"/><text x="${f(x)}" y="${f(py(m.altura) - 18)}">${mare(m.altura)} ${App.preencher(T().as, { hora: m.hora })}</text>`;
    }).join("");
    const eixo = [3, 6, 9, 12, 15, 18, 21].map((x) => `<text x="${px(x * 60)}" y="${ALTO - 12}">${x}h</text>`).join("");
    return `<svg class="grafico" viewBox="0 0 ${L} ${ALTO}" role="img" aria-label="${T().grafico}">
      <rect class="g-noite" x="0" y="0" width="${px(330)}" height="${BASE + 8}"/><rect class="g-noite" x="${px(1050)}" y="0" width="${L - px(1050)}" height="${BASE + 8}"/>
      <path class="g-area" d="${area}"/><path class="g-linha" d="${traco}"/><g class="g-baixa">${marcas}</g><g class="g-eixo">${eixo}</g>
      <g id="g-cursor"><line x1="0" x2="0" y1="12" y2="${BASE + 8}"/><circle r="11"/></g></svg>`;
  }

  // ---------- Tela ----------
  let escolhido = null, inicio = null;
  const JANELA = { das: "06:00", ate: "17:00" };
  const primeira = datas[0], ultima = datas[datas.length - 1];
  const limitar = (d) => { const max = somar(ultima, -6); return d < primeira ? primeira : d > max ? max : d; };

  function semana(n) {
    const t = T(), lista = Array.from({ length: 7 }, (_, i) => somar(inicio, i));
    const op = { day: "numeric", month: "short" };
    const curto = (d) => data(d, op).replace(/ de /g, " ").replace(/\./g, "");
    return `
      <div class="semana-topo">
        <button type="button" data-semana="-7" aria-label="${t.semanaAnterior}" ${inicio <= primeira ? "disabled" : ""}>${App.icone("voltar")}</button>
        <strong aria-live="polite">${curto(lista[0])} ${t.ate} ${curto(lista[6])}</strong>
        <button type="button" data-semana="7" aria-label="${t.proximaSemana}" ${inicio >= limitar(ultima) ? "disabled" : ""}>${App.icone("seta")}</button>
      </div>
      <div class="semana" role="group" aria-label="${t.escolher}">${lista.map((d) => {
        const m = menorNoHorario(d, JANELA), nv = avaliar(d, "piscinas").nivel;
        const agua = m ? Math.min(92, Math.max(6, (m.altura + 0.1) * 90)) : 92;
        const nome = d === n.dia ? t.hoje : data(d, { weekday: "short" }).replace(".", "");
        const rotulo = `${data(d, { weekday: "long", day: "numeric", month: "long" })}. ${m ? `${t.baixa} ${mare(m.altura)}, ${m.hora}` : ""}. ${t.piscinas}: ${t.niveis.piscinas[nv][0]}`;
        return `<button type="button" data-dia="${d}" aria-pressed="${d === escolhido}" aria-label="${rotulo}">
          <span class="s-nome">${nome}</span><b>${Number(d.slice(8))}</b>
          <span class="s-praia"><span class="s-agua" style="height:${agua.toFixed(0)}%"><svg viewBox="0 0 60 8" preserveAspectRatio="none"><path d="M0 5C10 0 20 0 30 4S50 8 60 3V8H0Z"/></svg></span>${nv === "otima" || nv === "boa" ? `<span class="s-bom">${App.icone(nv === "otima" ? "estrela" : "ok")}</span>` : ""}</span>
          <span class="s-altura">${m ? mare(m.altura) : "–"}</span><span class="s-hora">${m ? m.hora : ""}</span></button>`;
      }).join("")}</div>
      <p class="legenda"><span>${t.legendaAreia} ${t.legendaSinais}</span><span class="chave">${App.icone("estrela")}${t.niveis.piscinas.otima[0]}</span><span class="chave">${App.icone("ok")}${t.niveis.piscinas.boa[0]}</span></p>
      <details class="todas como-ler"><summary><span>${t.lerTitulo}</span>${App.icone("seta")}</summary>
        <p>${t.lerTexto}</p><p>${t.lerExemplo}</p>
        <table class="tabela-ler"><tbody>${t.lerFaixas.map((f) => `<tr><th scope="row">${f[0]}</th><td><strong>${f[1]}</strong> ${f[2]}</td></tr>`).join("")}</tbody></table>
        <p class="nota">${t.lerNota}</p></details>`;
  }

  function dia(n) {
    const t = T(), d = escolhido;
    const passeio = (q) => {
      const r = avaliar(d, q), tx = t.niveis[q][r.nivel];
      const v = r.m ? { hora: r.m.hora, mare: mare(r.m.altura), chegar: hhmm(Math.max(0, min(r.m.hora) - 60)) } : {};
      return `<li class="n-${r.nivel}"><h3>${t[q]}</h3><p class="veredito">${App.icone(r.nivel === "otima" ? "estrela" : r.nivel === "boa" ? "ok" : r.nivel === "fraca" ? "alerta" : "saber")}${tx[0]}</p><p>${App.preencher(tx[1], v)}</p></li>`;
    };
    const c = C.criteriosMare.piscinas, ini = d > n.dia ? d : n.dia;
    const bons = datas.filter((x) => x >= ini && avaliar(x, "piscinas").nivel === "otima").slice(0, 6);
    const m = menorNoHorario(d, JANELA), comeco = d === n.dia ? n.minuto : m ? min(m.hora) : 720;
    return `
      <h2 class="mare-data">${data(d, { weekday: "long", day: "numeric", month: "long" })}</h2>
      <div class="regua">
        <p class="leitura" id="leitura" aria-hidden="true"></p>
        ${grafico(d)}
        <input type="range" id="hora-mare" min="0" max="1435" step="5" value="${comeco - (comeco % 5)}" aria-label="${t.arraste}">
      </div>
      <p class="fonte">${App.preencher(t.fonteCurta, { ano: d.slice(0, 4) })}</p>
      <p class="nota dica">${t.arraste}</p>
      <ul class="vereditos">${passeio("moises")}${passeio("piscinas")}</ul>
      <details class="todas"><summary><span>${t.todas}</span>${App.icone("seta")}</summary>
        <table class="tabela-mare"><tbody>${dias[d].map((x) => `<tr class="${x.baixa ? "baixa" : ""}"><th scope="row">${x.baixa ? t.baixa : t.alta}</th><td>${x.hora}</td><td>${mare(x.altura)}</td></tr>`).join("")}</tbody></table></details>
      ${bons.length ? `<h2>${t.melhores}</h2><p>${t.melhoresTexto}</p><div class="melhores">${bons.map((b) => `<button type="button" data-dia="${b}" data-longe aria-pressed="${b === d}"><strong>${data(b, { weekday: "short" }).replace(".", "")} ${b.slice(8)}/${b.slice(5, 7)}</strong><span>${mare(menorNoHorario(b, c).altura)} ${App.preencher(t.as, { hora: menorNoHorario(b, c).hora })}</span></button>`).join("")}</div>` : ""}`;
  }

  App.mareTela = function (topo) {
    const n = agora(), t = T();
    const link = C.tabuaDeMares ? `<a class="botao contorno" href="${App.seguro(C.tabuaDeMares)}" target="_blank" rel="noopener">${App.icone("externo")}${t.oficial}</a>` : "";
    if (!datas.length || n.dia > ultima) return topo(t.titulo, "estrela.png") + `<p class="intro">${t.acabou}</p>${link}`;
    if (!escolhido) { escolhido = n.dia < primeira ? primeira : n.dia; inicio = limitar(escolhido); }
    return topo(t.titulo, "estrela.png") + `
      ${n.dia < primeira ? `<p>${App.preencher(t.comeca, { data: data(primeira, { day: "numeric", month: "long", year: "numeric" }) })}</p>` : ""}
      <label class="outra-data"><span>${t.outraData}</span><input type="date" id="data-mare" min="${primeira}" max="${ultima}" value="${escolhido}"></label>
      <div id="mare-semana">${semana(n)}</div>
      <div id="mare-dia">${dia(n)}</div>
      <section class="alerta">${App.icone("alerta")}<div><h2>${t.segurancaTitulo}</h2><ul class="pontos">${t.seguranca.map((s) => `<li>${s}</li>`).join("")}</ul></div></section>
      <p class="nota">${t.fonte}</p>${link}`;
  };

  App.mareLigar = function (raiz) {
    const campo = raiz.querySelector("#data-mare");
    if (!campo) return;
    const areaSemana = raiz.querySelector("#mare-semana"), areaDia = raiz.querySelector("#mare-dia");

    function ligarRegua() {
      const regua = raiz.querySelector("#hora-mare"), leitura = raiz.querySelector("#leitura"), cursor = raiz.querySelector("#g-cursor");
      const h = curva(escolhido), t = T();
      const mostrar = () => {
        const m = Number(regua.value), a = h(m), depois = h(m + 5);
        cursor.style.display = a === null ? "none" : "";
        if (a === null) { leitura.textContent = hhmm(m); return; }
        cursor.setAttribute("transform", `translate(${px(m).toFixed(1)} 0)`);
        cursor.querySelector("circle").setAttribute("cy", py(a).toFixed(1));
        // O texto da maré some enquanto o marcador passa por ele: o mesmo dado está no topo do gráfico.
        raiz.querySelectorAll(".g-baixa text").forEach((x) => { x.style.visibility = Math.abs(x.getAttribute("x") - px(m)) < 100 ? "hidden" : ""; });
        const sentido = depois === null ? "" : depois > a ? t.subindo : t.descendo;
        leitura.innerHTML = `<b>${hhmm(m)}</b><span>${t.mare} <strong>${mare(a)}</strong></span><span>${sentido}</span>`;
        regua.setAttribute("aria-valuetext", `${hhmm(m)}, ${t.mare} ${mare(a)}, ${sentido}`);
      };
      regua.addEventListener("input", mostrar);
      mostrar();
    }
    function ir(d, opcoes) {
      if (!dias[d]) return;
      const foco = opcoes && opcoes.foco;
      escolhido = d;
      campo.value = d;
      if (d < inicio || d > somar(inicio, 6)) inicio = limitar(d);
      const n = agora();
      areaSemana.innerHTML = semana(n);
      areaDia.innerHTML = dia(n);
      ligarRegua();
      if (foco) { const b = areaSemana.querySelector(foco); if (b && !b.disabled) b.focus({ preventScroll: true }); }
    }
    campo.addEventListener("change", () => ir(campo.value));
    raiz.querySelectorAll("#mare-semana, #mare-dia").forEach((area) => area.addEventListener("click", (e) => {
      const s = e.target.closest("[data-semana]"), b = e.target.closest("[data-dia]");
      if (s) { inicio = limitar(somar(inicio, Number(s.dataset.semana))); ir(inicio, { foco: `[data-semana="${s.dataset.semana}"]` }); }
      if (b) { ir(b.dataset.dia, { foco: `[data-dia="${b.dataset.dia}"]` }); if ("longe" in b.dataset) window.scrollTo({ top: 0 }); }
    }));
    ligarRegua();
  };
})(window.App = window.App || {});
