/* CogniFlux — núcleo
   Utilidades, entrada (toque + 4 botões físicos), foco, sons, voz, temporizador e ciclo dos jogos.
   JavaScript "simples" (sem ?. ou ??) para rodar em Chrome/WebView antigos do tablet. */
(function () {
  'use strict';
  var CF = window.CF = {};
  CF.jogos = []; CF.porId = {}; CF.jogo = null; CF.tela = 'inicio'; CF.aoAcao = null; CF.foco = null;
  CF.timers = []; CF.ultimo = Date.now(); CF.ultimoJogo = null; CF.tTimer = null;
  CF.cfg = { rodadas: 100, som: true, voz: false, telaCheia: /Android/i.test(navigator.userAgent) };
  CF.SOBE = 3;    // acertos de primeira seguidos para subir um nível de dificuldade
  CF.DESCE = 2;   // dificuldades seguidas para descer um nível
  CF.ELOGIOS = ['Muito bem!', 'Isso mesmo!', 'Correto!', 'Parabéns!', 'Excelente!'];

  /* Os 4 botões do totem chegam como teclas 1 a 4 (o ESP32 age como teclado Bluetooth; no PC use o teclado).
     1 = anterior, 2 = próximo, 3 = OK, 4 = início/voltar. Setas, Enter e Esc também funcionam no PC. */
  CF.ACOES = {
    '1': 'ant', '2': 'prox', '3': 'ok', '4': 'voltar',
    ArrowLeft: 'ant', ArrowUp: 'ant', ArrowRight: 'prox', ArrowDown: 'prox',
    Enter: 'ok', ' ': 'ok', Escape: 'voltar', Backspace: 'voltar'
  };

  /* ---------- utilidades ---------- */
  CF.$ = function (id) { return document.getElementById(id); };
  CF.h = function (tag, cls, conteudo, onclick) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (conteudo !== undefined && conteudo !== null) {
      if (conteudo.nodeType) e.appendChild(conteudo);
      else if (Array.isArray(conteudo)) conteudo.forEach(function (c) { if (c !== null && c !== undefined) e.appendChild(c.nodeType ? c : document.createTextNode(c)); });
      else e.textContent = conteudo;
    }
    if (onclick) e.onclick = onclick;
    return e;
  };
  CF.dest = function (emoji, texto, extra) {
    var d = CF.h('div', 'dest' + (extra ? ' ' + extra : ''));
    if (emoji) d.appendChild(CF.h('span', 'em', emoji));
    if (texto) d.appendChild(CF.h('span', 'tx', texto));
    return d;
  };
  function indiceAleatorio(limite) {
    if (limite <= 1) return 0;
    var fonte = window.crypto;
    if (!fonte || typeof fonte.getRandomValues !== 'function') fonte = window.msCrypto;
    if (limite <= 4294967296 && fonte && typeof fonte.getRandomValues === 'function') {
      var universo = 4294967296, maximo = universo - universo % limite, valor = new Uint32Array(1);
      do { fonte.getRandomValues(valor); } while (valor[0] >= maximo);
      return valor[0] % limite;
    }
    return Math.floor(Math.random() * limite);
  }
  CF.aleat = function (a, b) { return a + indiceAleatorio(b - a + 1); };
  CF.um = function (arr) { return arr[indiceAleatorio(arr.length)]; };
  CF.chance = function (probabilidade) {
    if (probabilidade <= 0) return false;
    if (probabilidade >= 1) return true;
    return indiceAleatorio(1000000) < probabilidade * 1000000;
  };
  CF.emb = function (arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = indiceAleatorio(i + 1); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  };
  CF.amostra = function (arr, n) { return CF.emb(arr).slice(0, n); };                 // sem repetir
  CF.sorteio = function (arr, n) {
    var r = [];
    while (r.length < n) {
      var lote = CF.emb(arr);
      if (r.length && lote.length > 1 && lote[0] === r[r.length - 1]) {
        var anteriores = [];
        for (var j = 1; j < lote.length; j++) if (lote[j] !== r[r.length - 1]) anteriores.push(j);
        if (anteriores.length) {
          var k = anteriores[indiceAleatorio(anteriores.length)], t = lote[0];
          lote[0] = lote[k]; lote[k] = t;
        }
      }
      r = r.concat(lote);
    }
    return r.slice(0, n);
  }; // repete o banco sem repetir o item na transição entre embaralhamentos
  CF.proximos = function (res, n, extras) {   // alternativas erradas "parecidas" com a resposta
    var c = [res + 1, res - 1, res + 2, res - 2, res + 10, res - 10].concat(extras || []), r = [];
    CF.emb(c).forEach(function (v) { if (v >= 0 && v !== res && r.indexOf(v) < 0) r.push(v); });
    return r.slice(0, n);
  };
  CF.agendar = function (fn, ms) {
    var t = setTimeout(function () { var k = CF.timers.indexOf(t); if (k >= 0) CF.timers.splice(k, 1); fn(); }, ms);
    CF.timers.push(t); return t;
  };
  CF.cancelar = function () { CF.timers.forEach(clearTimeout); CF.timers = []; };
  /* Sorteia um item do banco (ordenado do mais fácil ao mais difícil): quanto maior o nível, mais do banco entra no sorteio.
     hist guarda os últimos itens para não repetir. */
  CF.item = function (banco, nivel, hist) {
    var fr = 0.4 + 0.6 * Math.min(nivel, 9) / 9;
    var pool = banco.slice(0, Math.max(5, Math.ceil(banco.length * fr)));
    var livres = pool.filter(function (x) { return hist.indexOf(x) < 0; });
    var it = CF.um(livres.length ? livres : pool);
    hist.push(it); if (hist.length > Math.min(12, pool.length - 1)) hist.shift();
    return it;
  };
  CF.nops = function (nivel, max) { return Math.min(1 + Math.floor(nivel / 2), max || 4); };   // nº de alternativas erradas
  CF.opcoesSeq = function (seq, pool) {                  // opções da memória de sequência: a ordem + até 2 distratores (máx. 8)
    var ids = seq.map(function (x) { return x.id; });
    var extra = pool.filter(function (x) { return ids.indexOf(x.id) < 0; });
    return CF.emb(seq.concat(CF.amostra(extra, Math.max(0, Math.min(2, 8 - seq.length)))));
  };

  /* ---------- telas ---------- */
  CF.mostrar = function (nome) {
    var ts = document.querySelectorAll('.tela');
    for (var k = 0; k < ts.length; k++) {
      var t = ts[k];
      if (t.id === 'tela-' + nome) { t.classList.remove('saindo'); t.classList.add('ativa'); }
      else if (t.classList.contains('ativa')) {
        t.classList.remove('ativa'); t.classList.add('saindo');
        (function (x) { setTimeout(function () { x.classList.remove('saindo'); }, 320); })(t);
      }
    }
    CF.tela = nome; CF.foco = null; document.body.className = 'em-' + nome;
  };
  CF.msg = function (t, tipo) { var m = CF.$('msg'); m.textContent = t || ''; m.className = tipo || ''; };
  CF.instr = function (t) { CF.$('instr').textContent = t; CF.falar(t); };
  CF.limparPalco = function () { var p = CF.$('palco'); p.innerHTML = ''; CF.foco = null; return p; };

  /* ---------- temporizador do jogo ---------- */
  CF.tempoTxt = function (ms) {
    var J = CF.jogo, s = ms !== undefined ? Math.floor(ms / 1000) : (J && J.ini ? Math.floor(((J.fimT || Date.now()) - J.ini) / 1000) : 0);
    return Math.floor(s / 60) + ':' + (s % 60 < 10 ? '0' : '') + (s % 60);
  };
  CF.pararTimer = function () { if (CF.tTimer) { clearInterval(CF.tTimer); CF.tTimer = null; } };
  CF.iniciarTimer = function () {
    CF.pararTimer();
    CF.tTimer = setInterval(function () { var e = CF.$('tempo'); if (e) e.textContent = CF.tempoTxt(); }, 1000);
  };
  CF.hud = function (feitos) {
    var J = CF.jogo, el = CF.$('topo-info'); el.innerHTML = '';
    if (!J) return;
    var tempo = CF.h('b', '', CF.tempoTxt()); tempo.id = 'tempo';
    el.appendChild(CF.h('span', 'topo-titulo', J.def.titulo));
    el.appendChild(CF.h('span', 'topo-prog', 'Exercício ' + Math.min(feitos + 1, J.total) + ' de ' + J.total));
    el.appendChild(CF.h('span', 'topo-tempo', ['Tempo ', tempo]));
    CF.$('barra-v').style.width = Math.round(Math.min(feitos, J.total) / J.total * 100) + '%';
  };

  /* ---------- foco e navegação pelos botões direcionais ---------- */
  CF.focaveis = function () {
    var raiz = CF.$('tela-' + CF.tela), l = raiz.querySelectorAll('.foc'), r = [];
    for (var i = 0; i < l.length; i++) {
      var e = l[i];
      if (!e.disabled && !e.classList.contains('errado') && e.offsetParent !== null) r.push(e);
    }
    return r;
  };
  CF.focar = function (el) {
    if (CF.foco) CF.foco.classList.remove('sel');
    CF.foco = el || null;
    if (el) el.classList.add('sel');
  };
  CF.navegar = function (dir) {                         // navegação linear e circular: anterior / próximo
    var l = CF.focaveis(); if (!l.length) return;
    var i = l.indexOf(CF.foco);
    if (i < 0) { CF.focar(l[0]); return; }
    CF.focar(l[(i + (dir === 'ant' ? l.length - 1 : 1)) % l.length]);
  };
  CF.ativar = function () { if (CF.foco && document.body.contains(CF.foco)) CF.foco.click(); };

  /* ---------- entrada: teclas 0-5 e toque nos botões da tela ---------- */
  CF.piscar = function (a) {
    var b = document.querySelector('#botoes [data-acao="' + a + '"]');
    if (b) { b.classList.add('press'); setTimeout(function () { b.classList.remove('press'); }, 170); }
  };
  CF.acao = function (a) {
    CF.ultimo = Date.now(); CF.piscar(a);
    if (CF.aoAcao && CF.aoAcao(a) === true) return;
    if (a === 'voltar') { CF.irMenu(); return; }
    if (a === 'ok') CF.ativar(); else CF.navegar(a);
  };
  document.addEventListener('keydown', function (e) {
    if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
    var a = CF.ACOES[e.key] || CF.ACOES[(e.code || '').replace(/^(Digit|Numpad)/, '')];
    if (!a) return;
    e.preventDefault(); CF.acao(a);
  });
  document.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  document.addEventListener('pointerdown', function () { CF.ultimo = Date.now(); }, true);
  document.addEventListener('click', function (e) {          // toque numa opção também move o destaque
    var el = e.target; while (el && el !== document.body) { if (el.classList && el.classList.contains('foc')) { CF.focar(el); break; } el = el.parentNode; }
  }, true);

  /* ---------- sons e voz ---------- */
  var ac = null;
  CF.tom = function (tipo) {
    if (!CF.cfg.som) return;
    try {
      var C = window.AudioContext || window.webkitAudioContext; if (!C) return;
      ac = ac || new C(); if (ac.state === 'suspended') ac.resume();
      var notas = tipo === 'ok' ? [[659, 0], [880, 0.12]] : tipo === 'fim' ? [[523, 0], [659, 0.14], [784, 0.28]] : [[330, 0]];
      notas.forEach(function (n) {
        var o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + n[1];
        o.type = 'sine'; o.frequency.value = n[0];
        g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.16, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.28);
        o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + 0.3);
      });
    } catch (e) {}
  };
  CF.falar = function (t) {
    if (!CF.cfg.voz || !window.speechSynthesis || !t) return;
    try { speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance(t); u.lang = 'pt-BR'; u.rate = 0.9; speechSynthesis.speak(u); } catch (e) {}
  };

  /* ---------- tela cheia e tela sempre acesa (quiosque) ---------- */
  CF.telaCheia = function () {
    var el = document.documentElement, rf = el.requestFullscreen || el.webkitRequestFullscreen;
    if (rf && !(document.fullscreenElement || document.webkitFullscreenElement)) { try { var p = rf.call(el); if (p && p.catch) p.catch(function () {}); } catch (e) {} }
  };
  CF.manterTela = function () {
    try { if (navigator.wakeLock) navigator.wakeLock.request('screen').catch(function () {}); } catch (e) {}
  };
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') CF.manterTela(); });
  var primeiro = function () {
    if (CF.cfg.telaCheia) CF.telaCheia();
    CF.manterTela();
    ['pointerdown', 'keydown'].forEach(function (ev) { document.removeEventListener(ev, primeiro, true); });
  };
  ['pointerdown', 'keydown'].forEach(function (ev) { document.addEventListener(ev, primeiro, true); });

  /* ---------- ciclo de vida do jogo ---------- */
  CF.registrar = function (def) { CF.jogos.push(def); CF.porId[def.id] = def; };

  CF.abrirJogo = function (id, direto) {
    var def = CF.porId[id]; if (!def) return;
    CF.cancelar(); CF.pararTimer(); CF.ultimoJogo = id;
    CF.jogo = { def: def, i: 0, total: def.rodadas || CF.cfg.rodadas, nivel: 0, streak: 0, falhas: 0,
                ini: null, fimT: null, tent: 0, ativo: false };
    CF.aoAcao = null; CF.mostrar('jogo'); CF.msg('');
    var p = CF.limparPalco();
    CF.hud(0); CF.instr(def.intro);
    p.appendChild(CF.tile(def.id, 'tile-g'));
    p.appendChild(CF.h('div', 'intro-nome', def.titulo));
    var b = CF.h('button', 'op foc grande', 'Começar', function () { CF.comecar(); });
    p.appendChild(b); CF.focar(b);
    if (direto) CF.comecar();
  };
  CF.comecar = function () {
    var J = CF.jogo; if (!J || J.ativo) return;
    J.ativo = true; J.ini = Date.now(); CF.iniciarTimer(); J.def.iniciar();
  };

  /* Laço de exercícios comum a todos os jogos. cfg.preparar(i, nivel, palco) monta a tela e, quando o
     exercício termina, chama CF.jogo.concluir(acertouDePrimeira, tentativas, esperaMs).
     Dificuldade gradual: sobe 1 nível após CF.SOBE acertos de primeira seguidos (níveis 0 a 9)
     e desce após CF.DESCE dificuldades seguidas. */
  CF.rodadas = function (cfg) {
    var J = CF.jogo, maxN = cfg.maxNivel === undefined ? 9 : cfg.maxNivel, sobe = cfg.sobe || CF.SOBE;
    J.proxima = function () {
      if (J.i >= J.total) { CF.fimJogo(); return; }
      CF.hud(J.i); CF.msg(''); var p = CF.limparPalco(); J.tent = 0;
      cfg.preparar(J.i, J.nivel, p);
    };
    J.concluir = function (ok1, tent, espera) {
      if (!cfg.semAjuste) {
        if (ok1) { J.streak++; J.falhas = 0; if (J.streak >= sobe && J.nivel < maxN) { J.nivel++; J.streak = 0; } }
        else { J.streak = 0; J.falhas++; if (J.falhas >= CF.DESCE && J.nivel > 0) { J.nivel--; J.falhas = 0; } }
      }
      J.i++; CF.hud(J.i);
      CF.agendar(J.proxima, espera || 1400);
    };
    J.proxima();
  };

  CF.fimJogo = function () {
    var J = CF.jogo; if (!J) return;
    CF.cancelar(); J.fimT = Date.now(); CF.pararTimer(); J.ativo = false;
    var t = CF.$('tela-fim'); t.innerHTML = '';
    t.appendChild(CF.h('div', 'fim-icone', '\uD83C\uDF1F'));
    t.appendChild(CF.h('h1', 'fim-titulo', 'Muito bem!'));
    t.appendChild(CF.h('p', 'fim-sub', 'Você completou os ' + J.total + ' exercícios em ' + CF.tempoTxt() + '.'));
    var bs = CF.h('div', 'fim-botoes');
    var b1 = CF.h('button', 'op foc', 'Jogar de novo', function () { CF.abrirJogo(J.def.id, true); });
    var b2 = CF.h('button', 'op foc', 'Escolher outro jogo', function () { CF.irMenu(); });
    bs.appendChild(b1); bs.appendChild(b2); t.appendChild(bs);
    CF.aoAcao = null; CF.mostrar('fim'); CF.focar(b1); CF.tom('fim'); CF.falar('Muito bem!');
  };

  /* Volta ao início de qualquer lugar (botão Início / tecla 0). */
  CF.irMenu = function () {
    CF.cancelar(); CF.pararTimer(); CF.jogo = null;
    CF.mostrar('menu'); CF.menuIniciar();
  };

  CF.irInicio = function () {
    CF.cancelar(); CF.pararTimer(); CF.jogo = null;
    CF.mostrar('inicio'); CF.inicioIniciar();
  };

  /* Quiosque: parado por 3 min no jogo volta ao menu; parado por 5 min no menu volta à tela inicial. */
  setInterval(function () {
    var ocioso = Date.now() - CF.ultimo;
    if ((CF.tela === 'jogo' || CF.tela === 'fim') && ocioso > 3 * 60 * 1000) CF.irMenu();
    else if (CF.tela === 'menu' && ocioso > 5 * 60 * 1000) CF.irInicio();
  }, 15000);
})();
