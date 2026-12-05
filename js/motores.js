/* CogniFlux — motores de jogo reutilizáveis
   1) CF.motorEscolha: pergunta + opções (a maioria dos jogos)
   2) CF.motorSequencia: mostra uma ordem e o paciente a repete (animais, cores, palavras)
   Princípios: sem pontos nem cronômetro na tela, erro sem punição, ajuda após 2 erros, dificuldade adaptativa. */
(function () {
  'use strict';
  var h = CF.h;

  /* ---------- 1) múltipla escolha ---------- */
  CF.motorEscolha = function (cfg) {
    CF.rodadas({ maxNivel: cfg.maxNivel, preparar: function (i, nivel, palco) {
      var J = CF.jogo, q = cfg.gerar(i, nivel), travado = false, btns = [];
      CF.instr(q.instrucao);
      if (q.destaque) palco.appendChild(q.destaque.nodeType ? q.destaque : CF.dest(null, q.destaque));
      var n = q.opcoes.length, maxLen = 0;
      q.opcoes.forEach(function (o) { if (o.texto.length > maxLen) maxLen = o.texto.length; });
      var cols = q.colunas || (n <= 2 ? n : n === 4 ? 2 : n === 3 ? (maxLen > 16 ? 1 : 3) : 3);
      var grade = h('div', 'opcoes c' + cols); palco.appendChild(grade);
      q.opcoes.forEach(function (o) {
        var b = h('button', 'op foc', o.nodo || o.texto, function () { escolher(o, b); });
        if (o.ok) b.setAttribute('data-ok', '1');
        btns.push(b); grade.appendChild(b);
      });
      CF.focar(btns[0]);

      function escolher(o, b) {
        if (travado || b.classList.contains('errado')) return;
        if (o.ok) {
          travado = true; b.classList.add('certo'); CF.tom('ok'); CF.msg(CF.um(CF.ELOGIOS), 'ok');
          J.concluir(J.tent === 0, J.tent + 1, 1500); return;
        }
        J.tent++; b.classList.add('errado'); b.classList.remove('foc'); CF.tom('erro');
        if (J.tent >= 2) {                       // ajuda: mostra a resposta e segue (erro sem punição)
          travado = true; var certo = '';
          q.opcoes.forEach(function (x, k) { if (x.ok) { btns[k].classList.add('certo'); certo = x.texto; } });
          CF.msg('A resposta certa é: ' + certo, 'atencao'); J.concluir(false, J.tent, 3000); return;
        }
        CF.msg('Quase! Tente outra opção.', 'atencao');
        var ini = btns.indexOf(b), prox = null;
        for (var k = 1; k <= btns.length; k++) { var c = btns[(ini + k) % btns.length]; if (!c.classList.contains('errado')) { prox = c; break; } }
        CF.focar(prox);
      }
    } });
  };

  /* ---------- 2) memória de sequência ---------- */
  function itemGrande(it) {
    var d = h('div', 'item-g');
    if (it.emoji) d.appendChild(h('div', 'em-g', it.emoji));
    if (it.cor) { var c = h('div', 'cor-g'); c.style.background = it.cor; d.appendChild(c); }
    d.appendChild(h('div', it.palavra ? 'palavra-g' : 'rot-g', it.rot));
    return d;
  }
  function itemMini(it) {
    var d = h('span', 'mini');
    if (it.emoji) d.appendChild(h('span', 'em-m', it.emoji));
    if (it.cor) { var c = h('span', 'cor-m'); c.style.background = it.cor; d.appendChild(c); }
    d.appendChild(h('span', 'rot-m', it.rot));
    return d;
  }
  function slotConteudo(it) {
    if (it.emoji) return h('span', 'em-m', it.emoji);
    if (it.cor) { var c = h('span', 'cor-m'); c.style.background = it.cor; return c; }
    return h('span', '', it.rot);
  }

  /* cfg: inicio, max, tempoItem, nova(L) -> itens {id,rot,emoji|cor|palavra}, opcoes(seq) -> itens */
  CF.motorSequencia = function (cfg) {
    var J = CF.jogo, L = cfg.inicio, seguidos = 0;
    CF.rodadas({ semAjuste: true, preparar: function (i, nivel, palco) {
      var seq = cfg.nova(L), tent = 0, pos = 0, travado = false;
      J.nivel = L - cfg.inicio; J.seq = seq.map(function (s) { return s.id; });
      mostrar();

      function mostrar() {
        palco.innerHTML = ''; CF.foco = null; CF.msg('');
        CF.instr('Observe a ordem com atenção.');
        var area = h('div', 'mostra'), cont = h('div', 'contagem'); palco.appendChild(area); palco.appendChild(cont);
        var k = 0;
        (function passo() {
          if (k >= seq.length) { CF.agendar(responder, 600); return; }
          area.innerHTML = ''; area.appendChild(itemGrande(seq[k])); cont.textContent = (k + 1) + ' de ' + seq.length; k++;
          CF.agendar(function () { area.innerHTML = ''; CF.agendar(passo, 350); }, cfg.tempoItem || 2000);
        })();
      }

      function responder() {
        palco.innerHTML = ''; pos = 0; travado = false; CF.msg('');
        if (tent === 0) J.t0 = Date.now();
        CF.instr('Agora escolha na mesma ordem.');
        var slots = h('div', 'slots'), sl = [];
        seq.forEach(function () { var s = h('div', 'slot', '?'); sl.push(s); slots.appendChild(s); });
        palco.appendChild(slots);
        var ops = cfg.opcoes(seq), grade = h('div', 'opcoes c' + (ops.length <= 3 ? ops.length : ops.length === 4 ? 2 : ops.length >= 7 ? 4 : 3)), btns = [];
        ops.forEach(function (it) {
          var b = h('button', 'op foc', itemMini(it), function () { tocar(it); });
          b.setAttribute('data-id', it.id); btns.push(b); grade.appendChild(b);
        });
        palco.appendChild(grade); CF.focar(btns[0]);

        function tocar(it) {
          if (travado) return;
          if (it.id === seq[pos].id) {
            sl[pos].innerHTML = ''; sl[pos].appendChild(slotConteudo(it)); sl[pos].classList.add('cheio'); pos++;
            if (pos === seq.length) {
              travado = true; CF.tom('ok'); CF.msg(CF.um(CF.ELOGIOS), 'ok');
              seguidos++; if (seguidos >= 2 && L < cfg.max) { L++; seguidos = 0; }
              J.concluir(tent === 0, tent + 1, 1700);
            }
            return;
          }
          travado = true; tent++; CF.tom('erro');
          if (tent >= 2) {                         // ajuda: mostra a ordem certa e diminui a dificuldade
            seq.forEach(function (s, k) { sl[k].innerHTML = ''; sl[k].appendChild(slotConteudo(s)); sl[k].className = 'slot revelado'; });
            CF.msg('Esta era a ordem. Vamos continuar!', 'atencao');
            seguidos = 0; L = Math.max(cfg.inicio, L - 1);
            J.concluir(false, tent, 3200);
          } else {
            CF.msg('Quase! Vamos ver a ordem de novo.', 'atencao');
            CF.agendar(mostrar, 1500);
          }
        }
      }
    } });
  };
})();
